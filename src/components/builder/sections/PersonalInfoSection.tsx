"use client"

import { useResume } from "@/context/ResumeContext"

export function PersonalInfoSection() {
  const { resume, updatePersonalInfo } = useResume()
  const { personalInfo: pi } = resume

  const field = (
    label: string,
    key: keyof typeof pi,
    placeholder: string,
    type = "text"
  ) => (
    <div>
      <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
      <input
        type={type}
        value={(pi[key] as string) ?? ""}
        onChange={e => updatePersonalInfo({ [key]: e.target.value })}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-300"
      />
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field("Full Name", "name", "Jane Smith")}
        {field("Job Title", "title", "Software Engineer")}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field("Email", "email", "jane@example.com", "email")}
        {field("Phone", "phone", "+1 (555) 000-0000", "tel")}
      </div>
      {field("Location", "location", "San Francisco, CA")}
      <div className="grid grid-cols-2 gap-4">
        {field("LinkedIn", "linkedin", "linkedin.com/in/jane")}
        {field("GitHub", "github", "github.com/jane")}
      </div>
      {field("Website", "website", "jane.dev")}
    </div>
  )
}
