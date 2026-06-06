import { getModel } from "@/lib/gemini"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { position, company, location } = await req.json()
    if (!position) return NextResponse.json({ error: "position required" }, { status: 400 })

    const model = getModel()
    const prompt = `Generate exactly 4 powerful, ATS-optimized resume bullet points for someone working as a ${position}${company ? ` at ${company}` : ""}${location ? ` in ${location}` : ""}.

Rules:
- Start each bullet with a strong action verb (Engineered, Led, Optimized, Built, Reduced, Increased, etc.)
- Include quantified results where realistic (%, $, x, time saved)
- Keep each bullet under 120 characters
- Make them specific and impactful, not generic
- Output ONLY the 4 bullet points, one per line, no numbering, no dashes`

    const result = await model.generateContent(prompt)
    const text = result.response.text().trim()
    return NextResponse.json({ result: text })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "AI request failed" }, { status: 500 })
  }
}
