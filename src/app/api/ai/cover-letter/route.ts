import { getModel } from "@/lib/gemini"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { jobDescription, resumeSummary, name, title } = await req.json()
    if (!jobDescription) return NextResponse.json({ error: "jobDescription required" }, { status: 400 })

    const model = getModel()
    const prompt = `Write a professional cover letter based on the following information.

Applicant: ${name || "the applicant"}
Current/Target Role: ${title || "the target role"}
${resumeSummary ? `Professional Background: ${resumeSummary}` : ""}

Job Description:
${jobDescription}

Requirements:
- 3 paragraphs: opening hook, why you're the right fit (reference specific requirements from the JD), closing call to action
- Professional but warm tone
- Do NOT use generic phrases like "I am writing to express my interest"
- Reference 2-3 specific things from the job description
- Keep it under 300 words
- Output ONLY the cover letter body (no date, no address headers), starting with "Dear Hiring Manager,"`

    const result = await model.generateContent(prompt)
    const text = result.response.text().trim()
    return NextResponse.json({ result: text })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "AI request failed" }, { status: 500 })
  }
}
