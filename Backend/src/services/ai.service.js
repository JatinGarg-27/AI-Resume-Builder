const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")
const { PDFParse } = require("pdf-parse")
const { stripUnknownHrefs } = require("./resumeLinks.service")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})


const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
    title: z.string().describe("The title of the job for which the interview report is generated"),
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {


    const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume || "(none provided)"}
                        Self Description: ${selfDescription || "(none provided)"}
                        Job Description: ${jobDescription}

                        Rules for the analysis (follow them strictly):
                        1. Base every statement about the candidate only on the resume and self description above. Do not assume skills, tools, projects or experience that they do not show.
                        2. Requirements written as alternatives ("A, B or C", "A / B", "any of ...", "experience with one of ...") are met when the candidate shows ANY ONE of the options. Never list the other options as skill gaps and do not lower the match score because the other options are missing.
                        3. skillGaps: list only skills, tools or qualifications that the job description explicitly asks for AND that the resume and self description do not show. Do not list something the resume already shows (including under a different name), anything the job description does not ask for, or general career advice. If there are no real gaps, return an empty array. The severity must reflect how central the requirement is in the job description.
                        4. Interview questions (technical and behavioral) must not assume experience the candidate does not have. Do not word a question as if the candidate already did something the resume does not show (for example, do not ask "how did you scale the production system you built" when no such system is listed). For topics from the job description that the candidate has not done, ask a hypothetical or approach question ("how would you approach ...") instead.
                        5. In each model answer, use only experience that is in the resume or self description. Where the candidate lacks experience, advise how to answer honestly (what they have done that is closest, and how they would learn the rest) instead of claiming experience.
`

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        }
    })

    return JSON.parse(response.text)


}



async function generateChatReply(prompt) {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
    })

    return response.text
}


class ResumeGenerationError extends Error {
    constructor(message, status, cause) {
        super(message)
        this.name = "ResumeGenerationError"
        this.status = status
        this.cause = cause
    }
}

// Page layouts to try, widest first. The first one is the original layout. The later ones only
// tighten margins (and, last, scale slightly) so that no content has to be removed to fit.
const PAGE_FIT_STEPS = [
    { margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" }, scale: 1 },
    { margin: { top: "16mm", bottom: "16mm", left: "13mm", right: "13mm" }, scale: 1 },
    { margin: { top: "12mm", bottom: "12mm", left: "11mm", right: "11mm" }, scale: 0.95 },
    { margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" }, scale: 0.9 },
    { margin: { top: "8mm", bottom: "8mm", left: "8mm", right: "8mm" }, scale: 0.85 },
]

async function countPdfPages(pdfBuffer) {
    const parser = new PDFParse(Uint8Array.from(pdfBuffer))
    try {
        const info = await parser.getInfo()
        return info.total
    } finally {
        await parser.destroy().catch(() => { })
    }
}

/**
 * Renders the HTML to an A4 PDF. When `targetPages` is given, the layout is tightened step by step
 * until the PDF has at most that many pages. The browser is always closed, even when rendering fails.
 */
async function generatePdfFromHtml(htmlContent, { targetPages } = {}) {
    const browser = await puppeteer.launch()

    try {
        const page = await browser.newPage();

        await page.setRequestInterception(true)
        page.on("request", (request) => {
            if (request.isNavigationRequest() && request.frame() === page.mainFrame()) {
                return request.continue()
            }
            request.abort()
        })

        await page.setContent(htmlContent, { waitUntil: "domcontentloaded" })

        const steps = targetPages ? PAGE_FIT_STEPS : PAGE_FIT_STEPS.slice(0, 1)
        let result = null

        for (const step of steps) {
            const pdfBuffer = Buffer.from(await page.pdf({ format: "A4", margin: step.margin, scale: step.scale }))
            const pageCount = targetPages ? await countPdfPages(pdfBuffer) : undefined
            result = { pdfBuffer, pageCount }

            if (!targetPages || pageCount <= targetPages) break
        }

        if (targetPages && result.pageCount > targetPages) {
            console.warn(`Resume PDF has ${result.pageCount} pages after tightening margins; target was ${targetPages}.`)
        }

        return result
    } finally {
        await browser.close().catch(() => { })
    }
}

async function generateResumePdf({ resume, selfDescription, jobDescription, skillGaps = [], resumeLinks = [], resumePageCount }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const targetPages = resumePageCount || 2

    const linksText = resumeLinks.length
        ? resumeLinks.map((l) => `- label: "${l.text || "(no label)"}" -> url: ${l.url}`).join("\n")
        : "(no links were found in the uploaded resume)"

    const gapsText = skillGaps.length
        ? skillGaps.map((g) => `- ${g.skill}`).join("\n")
        : "(none)"

    const prompt = `Rewrite the candidate's resume so that it is tailored to the job description below.

                        === SOURCES OF FACTS ===
                        The ONLY sources of facts are the RESUME and the SELF DESCRIPTION. The JOB DESCRIPTION is NOT a source of facts: use it only to decide the order and emphasis of content that already exists in the resume or self description.

                        RESUME:
                        ${resume || "(none provided)"}

                        SELF DESCRIPTION:
                        ${selfDescription || "(none provided)"}

                        JOB DESCRIPTION (order and emphasis only, never a source of facts):
                        ${jobDescription}

                        === FACT RULES (strict) ===
                        1. Keep job titles, employer names, dates, project names, document names and every number exactly as written in the resume. Keep qualifiers such as "synthetic", "Learning", "Intern", "Academic" or "Personal project" attached to the thing they describe.
                        2. Never move a result, number or outcome from one project or role to another.
                        3. Never upgrade the candidate's role or verbs. "Assisted" must not become "led", "contributed" must not become "owned", "used" must not become "built". Keep the same strength of verb as the original.
                        4. Do not add skills, tools, technologies, certifications, results, metrics, skill levels (such as "advanced", "expert", "proficient") or a location that are not in the resume or self description. Do not add a skill because the job description mentions it.
                        5. If the candidate is currently a student (degree in progress, expected graduation date), never call them a graduate or alumnus. Keep expected dates as they are.
                        6. Skills the job asks for that the resume does not show (skill gaps):
${gapsText}
                           A skill from this list may appear in the new resume ONLY exactly as the resume itself states it (same wording and same level, for example "learning" stays "learning"). If the resume does not mention it, leave it out.
                        7. Do not remove any achievement, project, role, education entry or number. Tailoring means reordering and choosing what to emphasise, not deleting.

                        === LINKS ===
                        These are the only URLs that exist for this candidate (taken from the link annotations of the uploaded PDF):
${linksText}
                        - Use these URLs exactly as written, character for character, as the href of the text they belong to (for example the text "GitHub" links to the GitHub url above).
                        - Never build, guess, shorten or complete a URL. Never turn a username, handle or email into a URL.
                        - A link that is not in this list must appear as plain text without any href.

                        === LAYOUT ===
                        - The original resume has ${targetPages} page(s). The new resume must fit in at most ${targetPages} A4 page(s). To save space, tighten spacing and shorten wording (merge sentences, remove filler words) but keep every achievement and every number.
                        - Page margins are applied by the PDF renderer. Do NOT put margin or padding on html, body or one outer wrapper, do not set a fixed page height, and do not force page breaks.
                        - Use compact styling: body text about 10pt, line-height about 1.25, small gaps between sections. Single column, simple professional design, system fonts only, no images, icons, scripts or external resources (all external requests are blocked).
                        - ATS friendly: real text, semantic headings and lists, nothing important inside images.
                        - The wording should read like a human-written resume, not like it was generated by AI.

                        The response must be a JSON object with a single field "html" that contains the complete HTML document of the resume.
                    `

    let html
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: zodToJsonSchema(resumePdfSchema),
            }
        })

        const jsonContent = JSON.parse(response.text)
        if (typeof jsonContent.html !== "string" || !jsonContent.html.trim()) {
            throw new Error("The model returned no HTML.")
        }
        html = jsonContent.html
    } catch (err) {
        console.error("Resume generation (Gemini) failed:", err)
        throw new ResumeGenerationError("The AI service could not generate your resume right now. Please try again.", 502, err)
    }

    // Never trust a URL that is not in the list extracted from the uploaded PDF.
    const { html: safeHtml, removed } = stripUnknownHrefs(html, resumeLinks.map((l) => l.url))
    if (removed.length) {
        console.warn(`Removed ${removed.length} link(s) from the generated resume that were not in the original PDF.`)
    }

    try {
        const { pdfBuffer } = await generatePdfFromHtml(safeHtml, { targetPages })
        return pdfBuffer
    } catch (err) {
        console.error("Resume generation (PDF render) failed:", err)
        throw new ResumeGenerationError("Your resume was generated but could not be converted to a PDF. Please try again.", 500, err)
    }

}

module.exports = { generateInterviewReport, generateResumePdf, generateChatReply }