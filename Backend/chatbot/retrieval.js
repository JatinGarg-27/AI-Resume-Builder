const { embedText } = require("./embedding")

function cosineSimilarity(vectorA, vectorB) {
    let dotProduct = 0
    let magnitudeA = 0
    let magnitudeB = 0

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i]
        magnitudeA += vectorA[i] * vectorA[i]
        magnitudeB += vectorB[i] * vectorB[i]
    }

    magnitudeA = Math.sqrt(magnitudeA)
    magnitudeB = Math.sqrt(magnitudeB)

    if (magnitudeA === 0 || magnitudeB === 0) {
        return 0
    }

    return dotProduct / (magnitudeA * magnitudeB)
}

async function retrieveRelevantChunks(query, chunks, topK = 4) {
    const queryEmbedding = await embedText(query)

    const scoredChunks = chunks.map((chunk) => ({
        chunk,
        score: cosineSimilarity(queryEmbedding, chunk.embedding)
    }))

    scoredChunks.sort((a, b) => b.score - a.score)

    return scoredChunks.slice(0, topK).map((entry) => entry.chunk)
}

module.exports = { cosineSimilarity, retrieveRelevantChunks }
