import { getModel } from "@/lib/gemini"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { title, name, experience } = await req.json()
    if (!title) return NextResponse.json({ error: "title required" }, { status: 400 })

    const model = getModel()
    const prompt = `Write a concise, compelling professional summary for a resume.

Role: ${title}
${name ? `Name: ${name}` : ""}
${experience ? `Experience includes: ${experience}` : ""}

Requirements:
- 2-3 sentences maximum
- Start with the job title and years of experience (estimate if not given)
- Highlight key strengths relevant to this role
- End with what value they bring to employers
- Do NOT use first-person ("I", "me", "my")
- Output ONLY the summary paragraph, nothing else`

    const result = await model.generateContent(prompt)
    const text = result.response.text().trim()
    return NextResponse.json({ result: text })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "AI request failed" }, { status: 500 })
  }
}
