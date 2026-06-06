import type { Resume } from "@/types/resume"

export function ClassicPreview({ resume }: { resume: Resume }) {
  const { personalInfo: pi, experience, education, skills, projects } = resume

  const formatDate = (d: string) => {
    if (!d) return ""
    const [year, month] = d.split("-")
    return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  const contact = [pi.email, pi.phone, pi.location, pi.linkedin].filter(Boolean).join("  |  ")

  return (
    <div className="min-h-[297mm] w-full text-slate-900 px-8 py-8" style={{ fontFamily: "Georgia, serif", fontSize: "10pt", lineHeight: "1.5" }}>
      {/* Header */}
      <div className="text-center border-b-2 border-slate-900 pb-4 mb-5">
        <h1 className="text-2xl font-bold tracking-wide uppercase">{pi.name || "Your Name"}</h1>
        {pi.title && <p className="text-sm text-slate-600 mt-0.5">{pi.title}</p>}
        {contact && <p className="text-xs text-slate-600 mt-2">{contact}</p>}
      </div>

      <div className="space-y-5">
        {/* Summary */}
        {pi.summary && (
          <div>
            <h2 className="font-bold uppercase text-xs tracking-widest border-b border-slate-300 pb-1 mb-2">Professional Summary</h2>
            <p className="text-sm text-slate-700">{pi.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div>
            <h2 className="font-bold uppercase text-xs tracking-widest border-b border-slate-300 pb-1 mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-sm">{exp.position}</span>
                    <span className="text-xs text-slate-500">
                      {formatDate(exp.startDate)}{exp.startDate && " – "}{exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-sm italic text-slate-600">{exp.company}{exp.location ? `, ${exp.location}` : ""}</div>
                  {exp.bullets.filter(Boolean).length > 0 && (
                    <ul className="mt-1.5 list-disc list-inside space-y-0.5">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-xs text-slate-700">{b}</li>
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
            <h2 className="font-bold uppercase text-xs tracking-widest border-b border-slate-300 pb-1 mb-3">Education</h2>
            <div className="space-y-2">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-sm">{edu.institution}</div>
                    <div className="text-xs italic text-slate-600">
                      {edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">{formatDate(edu.graduationDate)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 className="font-bold uppercase text-xs tracking-widest border-b border-slate-300 pb-1 mb-2">Skills</h2>
            <div className="space-y-1">
              {skills.map(group => (
                <div key={group.id} className="text-xs flex gap-2">
                  {group.category && <span className="font-bold">{group.category}:</span>}
                  <span className="text-slate-700">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 className="font-bold uppercase text-xs tracking-widest border-b border-slate-300 pb-1 mb-3">Projects</h2>
            <div className="space-y-2">
              {projects.map(p => (
                <div key={p.id}>
                  <span className="font-bold text-sm">{p.name}</span>
                  {p.technologies.length > 0 && (
                    <span className="text-xs text-slate-500 ml-2">({p.technologies.join(", ")})</span>
                  )}
                  {p.description && <p className="text-xs text-slate-700 mt-0.5">{p.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
