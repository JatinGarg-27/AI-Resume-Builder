const pdfParse = require("pdf-parse")
const { generateInterviewReport, generateResumePdf, generateChatReply } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")
const { embedChunks } = require("../../chatbot/ingestion")
const { retrieveRelevantChunks } = require("../../chatbot/retrieval")
const { extractPdfMeta } = require("../services/resumeLinks.service")

const CHAT_TOP_K = 4
const CHAT_HISTORY_WINDOW = 6




/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {

    const { selfDescription, jobDescription } = req.body

    if (!jobDescription) {
        return res.status(400).json({
            message: "Job description is required."
        })
    }

    if (!req.file && !selfDescription) {
        return res.status(400).json({
            message: "Please provide either a resume or a self description."
        })
    }

    let resumeContent = ""
    let resumeLinks = []
    let resumePageCount

    if (req.file) {
        // getText() drops the hidden link targets, so the link annotations are read separately.
        const parser = new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))
        try {
            resumeContent = (await parser.getText()).text
            const meta = await extractPdfMeta(parser)
            resumeLinks = meta.links
            resumePageCount = meta.pageCount
        } finally {
            await parser.destroy().catch(() => { })
        }
    }

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent,
        resumeLinks,
        resumePageCount,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    const chunks = await embedChunks(interviewReport)
    interviewReport.chunks = chunks
    await interviewReport.save()

    const responseReport = interviewReport.toObject()
    delete responseReport.chunks

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport: responseReport
    })

}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id }).select("-chunks")

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/**
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan -chunks")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewReportId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription, resumeLinks, resumePageCount, skillGaps } = interviewReport

    try {
        const pdfBuffer = await generateResumePdf({
            resume,
            jobDescription,
            selfDescription,
            // Old reports have no saved links or page count; they still work.
            resumeLinks: (resumeLinks || []).map((l) => ({ text: l.text, url: l.url })),
            resumePageCount,
            skillGaps: (skillGaps || []).map((g) => ({ skill: g.skill, severity: g.severity }))
        })

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
        })

        return res.send(pdfBuffer)
    } catch (err) {
        console.error("generateResumePdfController failed:", err)

        // Always answer with JSON so the client can show a clear message.
        return res.status(err.status || 500).json({
            message: err.status
                ? err.message
                : "Could not generate your resume. Please try again."
        })
    }
}

/**
 * @description Controller to send a chat message to the AI interview coach, grounded on the interview report via RAG.
 */
async function sendChatMessageController(req, res) {
    const { interviewId } = req.params
    const { message } = req.body

    if (!message) {
        return res.status(400).json({
            message: "message is required."
        })
    }

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const topChunks = await retrieveRelevantChunks(message, interviewReport.chunks, CHAT_TOP_K)

    const historyText = interviewReport.chatHistory
        .slice(-CHAT_HISTORY_WINDOW)
        .map((m) => `${m.role}: ${m.message}`)
        .join("\n")

    const contextText = topChunks.map((c) => `- ${c.text}`).join("\n")

    const prompt = `You are an interview coach helping a candidate prepare for interview questions based on their own resume and generated interview report.
Use the candidate's background and generated questions below as grounding context. Do not invent experience that isn't in the context.

Context:
${contextText || "(no relevant context found)"}

Conversation so far:
${historyText || "(no prior messages)"}

Candidate: ${message}

Respond helpfully and specifically, grounded in the context above.`

    const reply = await generateChatReply(prompt)

    interviewReport.chatHistory.push({ role: "user", message })
    interviewReport.chatHistory.push({ role: "model", message: reply })
    await interviewReport.save()

    res.status(200).json({ reply })
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController, sendChatMessageController }
