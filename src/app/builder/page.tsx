import type { Metadata } from "next"
import { Zap } from "lucide-react"
import Link from "next/link"
import { ResumeBuilder } from "@/components/builder/ResumeBuilder"

export const metadata: Metadata = {
  title: "Resume Builder — ResumeForge",
  description: "Build your ATS-friendly resume with AI-powered suggestions. Free PDF download.",
}

export default function BuilderPage() {
  return (
    <div className="flex flex-col h-screen">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 gap-4 flex-shrink-0">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-slate-900">
          <Zap className="w-4 h-4 text-blue-600" />
          ResumeForge
        </Link>
        <span className="text-slate-300">|</span>
        <span className="text-sm text-slate-500">Resume Builder</span>
        <div className="ml-auto flex items-center gap-3 text-xs text-slate-500">
          <Link href="/cover-letter" className="hover:text-slate-700">Cover Letter →</Link>
        </div>
      </header>
      <ResumeBuilder />
    </div>
  )
}
