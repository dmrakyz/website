import type { Resume } from "@/types/resume"

export function MinimalPreview({ resume }: { resume: Resume }) {
  const { personalInfo: pi, experience, education, skills, projects } = resume

  const formatDate = (d: string) => {
    if (!d) return ""
    const [year, month] = d.split("-")
    return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  return (
    <div className="min-h-[297mm] w-full text-slate-900 px-10 py-10" style={{ fontFamily: "'Inter', sans-serif", fontSize: "9.5pt", lineHeight: "1.5" }}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-light tracking-tight text-slate-900">{pi.name || "Your Name"}</h1>
        {pi.title && <p className="text-sm text-teal-600 font-medium mt-1">{pi.title}</p>}
        <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
          {[pi.email, pi.phone, pi.location, pi.linkedin].filter(Boolean).map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {pi.summary && (
          <p className="text-sm text-slate-600 border-l-2 border-teal-500 pl-3 italic">{pi.summary}</p>
        )}

        {experience.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-sm">{exp.position} — {exp.company}</span>
                    <span className="text-xs text-slate-400">
                      {formatDate(exp.startDate)}{exp.startDate && "–"}{exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.location && <p className="text-xs text-slate-400">{exp.location}</p>}
                  {exp.bullets.filter(Boolean).length > 0 && (
                    <ul className="mt-1 space-y-0.5">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-xs text-slate-600 flex gap-2">
                          <span className="text-teal-500 flex-shrink-0 mt-0.5">›</span>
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

        {education.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 mb-3">Education</h2>
            <div className="space-y-2">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-sm">{edu.institution}</div>
                    <div className="text-xs text-slate-500">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</div>
                  </div>
                  <span className="text-xs text-slate-400">{formatDate(edu.graduationDate)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 mb-3">Skills</h2>
            <div className="space-y-1">
              {skills.map(group => (
                <div key={group.id} className="text-xs text-slate-600">
                  {group.category && <span className="font-medium text-slate-700">{group.category}: </span>}
                  {group.items.join(", ")}
                </div>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 mb-3">Projects</h2>
            <div className="space-y-2">
              {projects.map(p => (
                <div key={p.id}>
                  <div className="font-semibold text-sm">{p.name}</div>
                  {p.description && <p className="text-xs text-slate-500 mt-0.5">{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <p className="text-xs text-teal-600 mt-0.5">{p.technologies.join(" · ")}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
