import type { Metadata } from "next"
import { CoverLetterClient } from "@/components/builder/CoverLetterClient"
import { Zap } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cover Letter Generator — ResumeForge",
  description: "Generate a tailored, professional cover letter from your resume and a job description using AI.",
}

export default function CoverLetterPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 gap-4 flex-shrink-0">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-slate-900">
          <Zap className="w-4 h-4 text-blue-600" />
          ResumeForge
        </Link>
        <span className="text-slate-300">|</span>
        <span className="text-sm text-slate-500">Cover Letter Generator</span>
        <div className="ml-auto">
          <Link href="/builder" className="text-xs text-blue-600 hover:text-blue-700">← Back to Builder</Link>
        </div>
      </header>
      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-3">Cover Letter Generator</h1>
            <p className="text-slate-500">Paste the job description and AI generates a tailored cover letter in seconds.</p>
          </div>
          <CoverLetterClient />
        </div>
      </main>
    </div>
  )
}
