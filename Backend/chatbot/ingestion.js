const { embedText } = require("./embedding")

function buildChunks(interviewReport) {
    const { resume, technicalQuestions = [], behavioralQuestions = [], skillGaps = [], preparationPlan = [] } = interviewReport
    const chunks = []

    if (resume) {
        chunks.push({ text: resume, type: 'resume' })
    }

    technicalQuestions.forEach((q) => {
        chunks.push({
            text: `Question: ${q.question}\nAnswer: ${q.answer}`,
            type: `technicalQuestion`
        })
    })

    behavioralQuestions.forEach((q) => {
        chunks.push({
            text: `Question: ${q.question}\nAnswer: ${q.answer}`,
            type: `behavioralQuestion`
        })
    })

    skillGaps.forEach((gap) => {
        chunks.push({
            text: `Skill gap: ${gap.skill} (severity: ${gap.severity})`,
            type: `skillGap`
        })
    })

    preparationPlan.forEach((day) => {
        chunks.push({
            text: `Day ${day.day} - ${day.focus}: ${day.tasks.join(', ')}`,
            type: `preparationPlan`
        })
    })

    return chunks
}

async function embedChunks(interviewReport) {
    const chunks = buildChunks(interviewReport)
    const BATCH_SIZE = 5

    for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
        const batch = chunks.slice(i, i + BATCH_SIZE)

        const embeddings = await Promise.all(
            batch.map((chunk) => embedText(chunk.text))
        )

        batch.forEach((chunk, index) => {
            chunk.embedding = embeddings[index]
        })
    }

    return chunks
}

module.exports = { buildChunks, embedChunks }

if (require.main === module) {
    const sampleReport = {
        resume: "Built a MERN app...",
        technicalQuestions: [
            { question: "What is closures?", intention: "Test JS basics", answer: "A closure is..." }
        ],
        behavioralQuestions: [
            { question: "Tell me about a conflict", intention: "Test soft skills", answer: "Once I..." }
        ],
        skillGaps: [
            { skill: "System Design", severity: "high" }
        ],
        preparationPlan: [
            { day: 1, focus: "DSA revision", tasks: [ "Solve 5 array problems", "Revise sorting" ] }
        ]
    }

    embedChunks(sampleReport).then((chunks) => {
        chunks.forEach((c) => console.log(c.type, c.embedding.length))
    })
}
