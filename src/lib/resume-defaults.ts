import type { Resume } from "@/types/resume"

export const defaultResume: Resume = {
  id: "default",
  templateId: "modern",
  personalInfo: {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    website: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
}
