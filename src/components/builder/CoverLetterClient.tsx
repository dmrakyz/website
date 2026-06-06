"use client"

import { useState, useEffect } from "react"
import { Sparkles, Loader2, Copy, Check, ExternalLink } from "lucide-react"
import type { Resume } from "@/types/resume"

const STORAGE_KEY = "resumeforge_v1"

export function CoverLetterClient() {
  const [jobDescription, setJobDescription] = useState("")
  const [coverLetter, setCoverLetter] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)
  const [resume, setResume] = useState<Partial<Resume>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setResume(JSON.parse(saved))
    } catch {}
  }, [])

  const generate = async () => {
    if (!jobDescription.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/ai/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          resumeSummary: resume.personalInfo?.summary,
          name: resume.personalInfo?.name,
          title: resume.personalInfo?.title,
        }),
      })
      if (!res.ok) throw new Error("failed")
      const data = await res.json()
      setCoverLetter(data.result)
    } catch {
      setError("Generation failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(coverLetter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Job Description</label>
          <textarea
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            placeholder="Paste the full job description here..."
            rows={12}
            className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-300"
          />
        </div>
        {resume.personalInfo?.name && (
          <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-600">
            Using your resume data for <strong>{resume.personalInfo.name}</strong> ({resume.personalInfo.title}).{" "}
            <a href="/builder" className="text-blue-600 hover:text-blue-700">Update resume →</a>
          </div>
        )}
        <button
          onClick={generate}
          disabled={loading || !jobDescription.trim()}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {loading ? "Generating..." : "Generate Cover Letter"}
        </button>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>

      {/* Output */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-slate-700">Your Cover Letter</h2>
          {coverLetter && (
            <button
              onClick={copy}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
        {coverLetter ? (
          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap border border-slate-100 rounded-xl p-4 bg-slate-50 min-h-[300px]">
            {coverLetter}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[300px] text-slate-300 text-sm text-center">
            Your generated cover letter will appear here.<br />Paste a job description and click Generate.
          </div>
        )}

        {coverLetter && (
          <div className="mt-4 p-3 bg-blue-50 rounded-xl text-xs text-blue-700">
            Tip: Personalize the company name and add specific examples from your experience before sending.
          </div>
        )}
      </div>

      {/* Affiliate CTA */}
      <div className="md:col-span-2 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 flex items-center justify-between gap-6">
        <div>
          <h3 className="text-white font-semibold mb-1">Want a professional to review your complete application?</h3>
          <p className="text-slate-400 text-sm">Expert reviewers at TopResume provide personalized feedback within 48 hours.</p>
        </div>
        <a
          href="https://www.topresume.com/?utm_source=resumeforge&utm_medium=affiliate"
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="flex-shrink-0 flex items-center gap-2 bg-white text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          Get Expert Review <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
