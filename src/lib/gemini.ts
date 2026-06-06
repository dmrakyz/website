import { GoogleGenerativeAI } from "@google/generative-ai"

let client: GoogleGenerativeAI | null = null

export function getGemini() {
  if (!client) {
    const key = process.env.GEMINI_API_KEY
    if (!key) throw new Error("GEMINI_API_KEY is not set")
    client = new GoogleGenerativeAI(key)
  }
  return client
}

export function getModel(modelName = "gemini-2.0-flash") {
  return getGemini().getGenerativeModel({ model: modelName })
}
