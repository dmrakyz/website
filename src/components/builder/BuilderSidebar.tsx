"use client"

import { useState } from "react"
import { User, Briefcase, GraduationCap, Code, FolderGit2, FileText, ChevronDown, ChevronRight } from "lucide-react"
import { PersonalInfoSection } from "@/components/builder/sections/PersonalInfoSection"
import { SummarySection } from "@/components/builder/sections/SummarySection"
import { ExperienceSection } from "@/components/builder/sections/ExperienceSection"
import { EducationSection } from "@/components/builder/sections/EducationSection"
import { SkillsSection } from "@/components/builder/sections/SkillsSection"
import { ProjectsSection } from "@/components/builder/sections/ProjectsSection"
import { TemplateSelector } from "@/components/builder/TemplateSelector"
import { DownloadButton } from "@/components/builder/DownloadButton"

const sections = [
  { id: "personal", label: "Personal Info", icon: User, component: PersonalInfoSection },
  { id: "summary", label: "Summary", icon: FileText, component: SummarySection },
  { id: "experience", label: "Experience", icon: Briefcase, component: ExperienceSection },
  { id: "education", label: "Education", icon: GraduationCap, component: EducationSection },
  { id: "skills", label: "Skills", icon: Code, component: SkillsSection },
  { id: "projects", label: "Projects", icon: FolderGit2, component: ProjectsSection },
]

export function BuilderSidebar() {
  const [expanded, setExpanded] = useState<string>("personal")

  const toggle = (id: string) => setExpanded(prev => prev === id ? "" : id)

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-100 space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-2">Template</label>
          <TemplateSelector />
        </div>
        <DownloadButton />
      </div>

      <div className="flex-1 overflow-y-auto">
        {sections.map(s => {
          const isOpen = expanded === s.id
          const Icon = s.icon
          const Content = s.component
          return (
            <div key={s.id} className="border-b border-slate-100">
              <button
                onClick={() => toggle(s.id)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors"
              >
                <Icon className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-700 flex-1">{s.label}</span>
                {isOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
              </button>
              {isOpen && (
                <div className="px-4 pb-4">
                  <Content />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="p-4 border-t border-slate-100 bg-gradient-to-br from-blue-50 to-purple-50">
        <p className="text-xs text-slate-500 mb-2 font-medium">Want expert feedback on your resume?</p>
        <a
          href="https://www.topresume.com/?utm_source=resumeforge&utm_medium=affiliate"
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block text-center text-xs bg-white border border-slate-200 text-slate-700 py-2 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-colors"
        >
          Get Free Expert Review →
        </a>
      </div>
    </div>
  )
}
