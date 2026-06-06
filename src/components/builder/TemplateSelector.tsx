"use client"

import { useResume } from "@/context/ResumeContext"
import type { TemplateId } from "@/types/resume"

const templates: { id: TemplateId; name: string; accent: string }[] = [
  { id: "modern", name: "Modern", accent: "bg-blue-600" },
  { id: "classic", name: "Classic", accent: "bg-slate-800" },
  { id: "minimal", name: "Minimal", accent: "bg-teal-600" },
]

export function TemplateSelector() {
  const { resume, setTemplate } = useResume()

  return (
    <div className="flex gap-2">
      {templates.map(t => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          className={`flex-1 py-2 text-xs font-medium rounded-lg border-2 transition-all ${
            resume.templateId === t.id
              ? "border-blue-500 bg-blue-50 text-blue-700"
              : "border-slate-200 text-slate-500 hover:border-slate-300"
          }`}
        >
          <div className={`w-6 h-1 ${t.accent} rounded mx-auto mb-1`} />
          {t.name}
        </button>
      ))}
    </div>
  )
}
