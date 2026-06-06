"use client"

import { useResume } from "@/context/ResumeContext"
import { Plus, Trash2 } from "lucide-react"
import type { Education } from "@/types/resume"

function EducationCard({ edu, onUpdate, onRemove }: {
  edu: Education
  onUpdate: (u: Partial<Education>) => void
  onRemove: () => void
}) {
  const input = (label: string, key: keyof Education, placeholder: string, type = "text") => (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1">{label}</label>
      <input
        type={type}
        value={(edu[key] as string) ?? ""}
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
          {edu.institution || "New Education"}
        </div>
        <button onClick={onRemove} className="text-slate-300 hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {input("Institution", "institution", "MIT")}
      <div className="grid grid-cols-2 gap-3">
        {input("Degree", "degree", "Bachelor of Science")}
        {input("Field of Study", "field", "Computer Science")}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Graduation Date</label>
          <input
            type="month"
            value={edu.graduationDate}
            onChange={e => onUpdate({ graduationDate: e.target.value })}
            className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {input("GPA (optional)", "gpa", "3.8")}
      </div>
    </div>
  )
}

export function EducationSection() {
  const { resume, addEducation, updateEducation, removeEducation } = useResume()

  return (
    <div className="space-y-4">
      {resume.education.map(edu => (
        <EducationCard
          key={edu.id}
          edu={edu}
          onUpdate={u => updateEducation(edu.id, u)}
          onRemove={() => removeEducation(edu.id)}
        />
      ))}
      <button
        onClick={addEducation}
        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Education
      </button>
    </div>
  )
}
