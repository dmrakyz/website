"use client"

import { useState } from "react"
import { useResume } from "@/context/ResumeContext"
import { Plus, Trash2, X } from "lucide-react"
import type { SkillGroup } from "@/types/resume"

function SkillGroupCard({ group, onUpdate, onRemove }: {
  group: SkillGroup
  onUpdate: (u: Partial<SkillGroup>) => void
  onRemove: () => void
}) {
  const [newSkill, setNewSkill] = useState("")

  const addSkill = () => {
    const skill = newSkill.trim()
    if (!skill) return
    onUpdate({ items: [...group.items, skill] })
    setNewSkill("")
  }

  const removeSkill = (i: number) => onUpdate({ items: group.items.filter((_, idx) => idx !== i) })

  return (
    <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
      <div className="flex justify-between items-start">
        <input
          value={group.category}
          onChange={e => onUpdate({ category: e.target.value })}
          placeholder="e.g. Programming Languages"
          className="font-medium text-sm text-slate-700 bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-slate-300 w-full"
        />
        <button onClick={onRemove} className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {group.items.map((skill, i) => (
          <span key={i} className="flex items-center gap-1 bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full">
            {skill}
            <button onClick={() => removeSkill(i)} className="text-slate-400 hover:text-slate-600">
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={newSkill}
          onChange={e => setNewSkill(e.target.value)}
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSkill())}
          placeholder="Add a skill and press Enter..."
          className="flex-1 px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-300"
        />
        <button
          onClick={addSkill}
          className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-lg hover:bg-blue-100 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export function SkillsSection() {
  const { resume, addSkillGroup, updateSkillGroup, removeSkillGroup } = useResume()

  return (
    <div className="space-y-4">
      {resume.skills.map(group => (
        <SkillGroupCard
          key={group.id}
          group={group}
          onUpdate={u => updateSkillGroup(group.id, u)}
          onRemove={() => removeSkillGroup(group.id)}
        />
      ))}
      <button
        onClick={addSkillGroup}
        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Skill Category
      </button>
    </div>
  )
}
