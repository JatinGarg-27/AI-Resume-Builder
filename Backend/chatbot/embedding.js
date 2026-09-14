require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") })
const { GoogleGenAI } = require("@google/genai")
const ai = new GoogleGenAI({ apiKey: process.env.EMBEDDING_API_KEY })

async function embedText(text){
    const response = await ai.models.embedContent({
        model :'gemini-embedding-001',
        contents: text
    })
    return response.embeddings[0].values
}

module.exports = { embedText }

if (require.main === module) {
    embedText("Hello world").then((vector) => {
        console.log(vector.length, vector.slice(0, 5))
    })
}
