"use client"

import { useState } from "react"
import { useResume } from "@/context/ResumeContext"
import { Plus, Trash2, X } from "lucide-react"
import type { Project } from "@/types/resume"

function ProjectCard({ project, onUpdate, onRemove }: {
  project: Project
  onUpdate: (u: Partial<Project>) => void
  onRemove: () => void
}) {
  const [newTech, setNewTech] = useState("")

  const addTech = () => {
    const tech = newTech.trim()
    if (!tech) return
    onUpdate({ technologies: [...project.technologies, tech] })
    setNewTech("")
  }

  const removeTech = (i: number) => onUpdate({ technologies: project.technologies.filter((_, idx) => idx !== i) })

  return (
    <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
      <div className="flex justify-between items-start">
        <div className="font-medium text-sm text-slate-700">{project.name || "New Project"}</div>
        <button onClick={onRemove} className="text-slate-300 hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">Project Name</label>
        <input
          value={project.name}
          onChange={e => onUpdate({ name: e.target.value })}
          placeholder="AI Resume Builder"
          className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-300"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">Description</label>
        <textarea
          value={project.description}
          onChange={e => onUpdate({ description: e.target.value })}
          placeholder="Built a full-stack application that..."
          rows={2}
          className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-slate-300"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">URL (optional)</label>
        <input
          value={project.url ?? ""}
          onChange={e => onUpdate({ url: e.target.value })}
          placeholder="https://github.com/you/project"
          className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-300"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-2">Technologies</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {project.technologies.map((t, i) => (
            <span key={i} className="flex items-center gap-1 bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full">
              {t}
              <button onClick={() => removeTech(i)} className="text-slate-400 hover:text-slate-600">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={newTech}
            onChange={e => setNewTech(e.target.value)}
            onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addTech())}
            placeholder="React, Node.js..."
            className="flex-1 px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-300"
          />
          <button onClick={addTech} className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-lg hover:bg-blue-100 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const { resume, addProject, updateProject, removeProject } = useResume()

  return (
    <div className="space-y-4">
      {resume.projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          onUpdate={u => updateProject(project.id, u)}
          onRemove={() => removeProject(project.id)}
        />
      ))}
      <button
        onClick={addProject}
        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Add Project
      </button>
    </div>
  )
}
