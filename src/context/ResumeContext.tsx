"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import type { Resume, Experience, Education, SkillGroup, Project, PersonalInfo, TemplateId } from "@/types/resume"
import { defaultResume } from "@/lib/resume-defaults"
import { v4 as uuidv4 } from "uuid"

const STORAGE_KEY = "resumeforge_v1"

interface ResumeContextValue {
  resume: Resume
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void
  addExperience: () => void
  updateExperience: (id: string, updates: Partial<Experience>) => void
  removeExperience: (id: string) => void
  addEducation: () => void
  updateEducation: (id: string, updates: Partial<Education>) => void
  removeEducation: (id: string) => void
  addSkillGroup: () => void
  updateSkillGroup: (id: string, updates: Partial<SkillGroup>) => void
  removeSkillGroup: (id: string) => void
  addProject: () => void
  updateProject: (id: string, updates: Partial<Project>) => void
  removeProject: (id: string) => void
  setTemplate: (id: TemplateId) => void
  clearResume: () => void
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<Resume>(defaultResume)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setResume(JSON.parse(saved))
    } catch {}
    setLoaded(true)
  }, [])

  const save = useCallback((updated: Resume) => {
    setResume(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {}
  }, [])

  const updatePersonalInfo = useCallback((info: Partial<PersonalInfo>) => {
    setResume(r => {
      const updated = { ...r, personalInfo: { ...r.personalInfo, ...info } }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const addExperience = useCallback(() => {
    setResume(r => {
      const entry: Experience = {
        id: uuidv4(), company: "", position: "", location: "",
        startDate: "", endDate: "", current: false, bullets: [""],
      }
      const updated = { ...r, experience: [...r.experience, entry] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const updateExperience = useCallback((id: string, updates: Partial<Experience>) => {
    setResume(r => {
      const updated = { ...r, experience: r.experience.map(e => e.id === id ? { ...e, ...updates } : e) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeExperience = useCallback((id: string) => {
    setResume(r => {
      const updated = { ...r, experience: r.experience.filter(e => e.id !== id) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const addEducation = useCallback(() => {
    setResume(r => {
      const entry: Education = { id: uuidv4(), institution: "", degree: "", field: "", graduationDate: "" }
      const updated = { ...r, education: [...r.education, entry] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const updateEducation = useCallback((id: string, updates: Partial<Education>) => {
    setResume(r => {
      const updated = { ...r, education: r.education.map(e => e.id === id ? { ...e, ...updates } : e) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeEducation = useCallback((id: string) => {
    setResume(r => {
      const updated = { ...r, education: r.education.filter(e => e.id !== id) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const addSkillGroup = useCallback(() => {
    setResume(r => {
      const entry: SkillGroup = { id: uuidv4(), category: "", items: [] }
      const updated = { ...r, skills: [...r.skills, entry] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const updateSkillGroup = useCallback((id: string, updates: Partial<SkillGroup>) => {
    setResume(r => {
      const updated = { ...r, skills: r.skills.map(s => s.id === id ? { ...s, ...updates } : s) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeSkillGroup = useCallback((id: string) => {
    setResume(r => {
      const updated = { ...r, skills: r.skills.filter(s => s.id !== id) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const addProject = useCallback(() => {
    setResume(r => {
      const entry: Project = { id: uuidv4(), name: "", description: "", technologies: [], url: "" }
      const updated = { ...r, projects: [...r.projects, entry] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    setResume(r => {
      const updated = { ...r, projects: r.projects.map(p => p.id === id ? { ...p, ...updates } : p) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeProject = useCallback((id: string) => {
    setResume(r => {
      const updated = { ...r, projects: r.projects.filter(p => p.id !== id) }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const setTemplate = useCallback((id: TemplateId) => {
    setResume(r => {
      const updated = { ...r, templateId: id }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const clearResume = useCallback(() => {
    save({ ...defaultResume, id: uuidv4() })
  }, [save])

  if (!loaded) return null

  return (
    <ResumeContext.Provider value={{
      resume, updatePersonalInfo,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addSkillGroup, updateSkillGroup, removeSkillGroup,
      addProject, updateProject, removeProject,
      setTemplate, clearResume,
    }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error("useResume must be used within ResumeProvider")
  return ctx
}
