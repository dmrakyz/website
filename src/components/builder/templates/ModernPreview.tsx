import type { Resume } from "@/types/resume"
import { Mail, Phone, MapPin, Globe } from "lucide-react"

export function ModernPreview({ resume }: { resume: Resume }) {
  const { personalInfo: pi, experience, education, skills, projects } = resume

  const formatDate = (d: string) => {
    if (!d) return ""
    const [year, month] = d.split("-")
    return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  return (
    <div className="min-h-[297mm] w-full text-slate-900" style={{ fontFamily: "Arial, sans-serif", fontSize: "10pt", lineHeight: "1.4" }}>
      {/* Header */}
      <div className="bg-blue-600 text-white px-8 py-6">
        <h1 className="text-2xl font-bold tracking-tight">{pi.name || "Your Name"}</h1>
        {pi.title && <p className="text-blue-100 mt-1 text-sm">{pi.title}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-blue-100">
          {pi.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{pi.email}</span>}
          {pi.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{pi.phone}</span>}
          {pi.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{pi.location}</span>}
          {pi.linkedin && <span>{pi.linkedin}</span>}
          {pi.github && <span>{pi.github}</span>}
          {pi.website && <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{pi.website}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-5">
        {/* Summary */}
        {pi.summary && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b border-blue-200 pb-1 mb-2">Summary</h2>
            <p className="text-slate-700 text-sm leading-relaxed">{pi.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b border-blue-200 pb-1 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-sm text-slate-900">{exp.position}</div>
                      <div className="text-sm text-slate-600">{exp.company}{exp.location ? ` — ${exp.location}` : ""}</div>
                    </div>
                    <div className="text-xs text-slate-500 text-right flex-shrink-0 ml-4">
                      {formatDate(exp.startDate)}{exp.startDate && "–"}{exp.current ? "Present" : formatDate(exp.endDate)}
                    </div>
                  </div>
                  {exp.bullets.filter(Boolean).length > 0 && (
                    <ul className="mt-1.5 space-y-0.5 ml-3">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-xs text-slate-700 flex gap-1.5">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b border-blue-200 pb-1 mb-3">Education</h2>
            <div className="space-y-2">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-sm">{edu.institution}</div>
                    <div className="text-xs text-slate-600">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` — GPA: ${edu.gpa}` : ""}</div>
                  </div>
                  <div className="text-xs text-slate-500 flex-shrink-0 ml-4">{formatDate(edu.graduationDate)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b border-blue-200 pb-1 mb-3">Skills</h2>
            <div className="space-y-1">
              {skills.map(group => (
                <div key={group.id} className="flex gap-2 text-xs">
                  {group.category && <span className="font-semibold text-slate-700 flex-shrink-0">{group.category}:</span>}
                  <span className="text-slate-600">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 border-b border-blue-200 pb-1 mb-3">Projects</h2>
            <div className="space-y-2">
              {projects.map(p => (
                <div key={p.id}>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{p.name}</span>
                    {p.technologies.length > 0 && (
                      <span className="text-xs text-slate-500">({p.technologies.join(", ")})</span>
                    )}
                  </div>
                  {p.description && <p className="text-xs text-slate-600 mt-0.5">{p.description}</p>}
                  {p.url && <p className="text-xs text-blue-600 mt-0.5">{p.url}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
