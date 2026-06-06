import { NextResponse } from "next/server"
import { renderToBuffer } from "@react-pdf/renderer"
import { createElement } from "react"
import type { DocumentProps } from "@react-pdf/renderer"
import { PdfDocument } from "./PdfDocument"
import type { Resume } from "@/types/resume"

export async function POST(req: Request) {
  try {
    const { resume } = await req.json() as { resume: Resume }
    const element = createElement(PdfDocument, { resume }) as React.ReactElement<DocumentProps>
    const buffer = await renderToBuffer(element)
    const name = (resume.personalInfo.name || "Resume").replace(/\s+/g, "_")
    return new Response(buffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${name}_Resume.pdf"`,
      },
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "PDF generation failed" }, { status: 500 })
  }
}
