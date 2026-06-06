import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: "Resume Templates — ResumeForge",
  description: "Browse ATS-friendly resume templates. Modern, Classic, and Minimal — all free.",
}

const templates = [
  {
    id: "modern",
    name: "Modern",
    desc: "Clean, minimalist design with a blue accent header. Best for tech, startups, and creative roles.",
    tags: ["Tech", "Startup", "Design"],
    accent: "from-blue-600 to-blue-700",
    badge: "Most Popular",
  },
  {
    id: "classic",
    name: "Classic",
    desc: "Traditional serif format trusted by corporate, finance, and legal hiring managers for decades.",
    tags: ["Corporate", "Finance", "Legal"],
    accent: "from-slate-700 to-slate-800",
    badge: null,
  },
  {
    id: "minimal",
    name: "Minimal",
    desc: "Light, elegant layout with teal accents. Lets your experience stand out without distraction.",
    tags: ["Consulting", "Research", "Any role"],
    accent: "from-teal-500 to-teal-600",
    badge: null,
  },
]

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-slate-900">
          <Zap className="w-4 h-4 text-blue-600" />
          ResumeForge
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Resume Templates</h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            All templates are ATS-optimized and free. Choose one and customize it with your information in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {templates.map(t => (
            <div key={t.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className={`bg-gradient-to-br ${t.accent} h-40 flex items-end p-4 relative`}>
                {t.badge && (
                  <span className="absolute top-3 right-3 bg-white text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    {t.badge}
                  </span>
                )}
                <div className="bg-white/20 rounded-lg p-3 w-full space-y-1.5">
                  <div className="h-2 bg-white/60 rounded w-2/3" />
                  <div className="h-1.5 bg-white/40 rounded w-full" />
                  <div className="h-1.5 bg-white/40 rounded w-4/5" />
                </div>
              </div>
              <div className="p-5">
                <h2 className="font-bold text-slate-900 mb-1">{t.name}</h2>
                <p className="text-sm text-slate-500 mb-3">{t.desc}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {t.tags.map(tag => (
                    <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <Link
                  href="/builder"
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Use This Template <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-slate-500">
          All templates pass ATS screening. Switch between templates anytime — your resume data is preserved.
        </div>
      </main>
    </div>
  )
}
