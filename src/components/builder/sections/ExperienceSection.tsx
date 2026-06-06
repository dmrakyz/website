"use client"

import { useResume } from "@/context/ResumeContext"
import { AiSuggestButton } from "@/components/builder/AiSuggestButton"
import { Plus, Trash2, ChevronUp, ChevronDown } from "lucide-react"
import type { Experience } from "@/types/resume"

function ExperienceCard({ exp, onUpdate, onRemove }: {
  exp: Experience
  onUpdate: (u: Partial<Experience>) => void
  onRemove: () => void
}) {
  const updateBullet = (i: number, val: string) => {
    const bullets = [...exp.bullets]
    bullets[i] = val
    onUpdate({ bullets })
  }

  const addBullet = () => onUpdate({ bullets: [...exp.bullets, ""] })
  const removeBullet = (i: number) => onUpdate({ bullets: exp.bullets.filter((_, idx) => idx !== i) })

  const handleAiSuggest = (text: string) => {
    const newBullets = text.split("\n").map(l => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean)
    onUpdate({ bullets: newBullets.length > 0 ? newBullets : exp.bullets })
  }

  const input = (label: string, key: keyof Experience, placeholder: string, type = "text") => (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1">{label}</label>
      <input
        type={type}
        value={(exp[key] as string) ?? ""}
        onChange={e => onUpdate({ [key]: e.target.value })}
        placeholder={placeholder}
        className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-300"
      />
    </div>
  )

  return (
    <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
      <div className="flex justify-between items-start">
        <div className="font-medium text-sm text-slate-700">
          {exp.position || exp.company ? `${exp.position}${exp.company ? ` @ ${exp.company}` : ""}` : "New Experience"}
        </div>
        <button onClick={onRemove} className="text-slate-300 hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {input("Job Title", "position", "Software Engineer")}
        {input("Company", "company", "Acme Corp")}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {input("Location", "location", "Remote")}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Start Date</label>
          <input
            type="month"
            value={exp.startDate}
            onChange={e => onUpdate({ startDate: e.target.value })}
            className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-400 mb-1">End Date</label>
          <input
            type="month"
            value={exp.current ? "" : exp.endDate}
            disabled={exp.current}
            onChange={e => onUpdate({ endDate: e.target.value })}
            className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer mt-4">
          <input
            type="checkbox"
            checked={exp.current}
            onChange={e => onUpdate({ current: e.target.checked })}
            className="rounded"
          />
          Present
        </label>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400">Bullet Points</label>
          <AiSuggestButton
            endpoint="/api/ai/suggest"
            payload={{ position: exp.position, company: exp.company, location: exp.location }}
            onSuggest={handleAiSuggest}
            label="AI Suggest Bullets"
          />
        </div>
        {exp.bullets.map((b, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-slate-300 mt-2 flex-shrink-0">•</span>
            <textarea
              value={b}
              onChange={e => updateBullet(i, e.target.value)}
              placeholder="Reduced API latency by 40% by implementing Redis caching layer..."
              rows={2}
              className="flex-1 px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-300"
            />
            {exp.bullets.length > 1 && (
              <button onClick={() => removeBullet(i)} className="text-slate-300 hover:text-red-400 flex-shrink-0">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
        <button onClick={addBullet} className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1">
          <Plus className="w-3 h-3" /> Add bullet point
        </button>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  const { resume, addExperience, updateExperience, removeExperience } = useResume()

  return (
    <div className="space-y-4">
      {resume.experience.map(exp => (
        <ExperienceCard
          key={exp.id}
          exp={exp}
          onUpdate={u => updateExperience(exp.id, u)}
          onRemove={() => removeExperience(exp.id)}
        />
      ))}
      <button
        onClick={addExperience}
        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Work Experience
      </button>
    </div>
  )
}
