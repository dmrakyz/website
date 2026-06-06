"use client"

import { useResume } from "@/context/ResumeContext"
import { AiSuggestButton } from "@/components/builder/AiSuggestButton"

export function SummarySection() {
  const { resume, updatePersonalInfo } = useResume()
  const { personalInfo: pi } = resume

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-500">Professional Summary</label>
        <AiSuggestButton
          endpoint="/api/ai/summary"
          payload={{ title: pi.title, name: pi.name, experience: resume.experience.map(e => `${e.position} at ${e.company}`).join(", ") }}
          onSuggest={text => updatePersonalInfo({ summary: text })}
          label="AI Write Summary"
        />
      </div>
      <textarea
        value={pi.summary}
        onChange={e => updatePersonalInfo({ summary: e.target.value })}
        placeholder="A results-driven software engineer with 5+ years of experience building scalable web applications..."
        rows={4}
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-300"
      />
      <p className="text-xs text-slate-400">{pi.summary.length} / 400 characters</p>
    </div>
  )
}
