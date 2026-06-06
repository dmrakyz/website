export type TemplateId = "modern" | "classic" | "minimal"

export interface PersonalInfo {
  name: string
  title: string
  email: string
  phone: string
  location: string
  linkedin?: string
  github?: string
  website?: string
  summary: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  bullets: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  graduationDate: string
  gpa?: string
}

export interface SkillGroup {
  id: string
  category: string
  items: string[]
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  url?: string
}

export interface Resume {
  id: string
  templateId: TemplateId
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  skills: SkillGroup[]
  projects: Project[]
}
