import Link from "next/link"

const templates = [
  {
    id: "modern",
    name: "Modern",
    desc: "Clean and minimalist. Perfect for tech, startups, and creative roles.",
    accent: "bg-blue-600",
    badge: "Most Popular",
  },
  {
    id: "classic",
    name: "Classic",
    desc: "Traditional and professional. Great for corporate, finance, and law.",
    accent: "bg-slate-800",
    badge: null,
  },
  {
    id: "minimal",
    name: "Minimal",
    desc: "Simple and elegant. Lets your experience speak for itself.",
    accent: "bg-teal-600",
    badge: null,
  },
]

function TemplateMockup({ accent }: { accent: string }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 aspect-[3/4] flex flex-col gap-2 shadow-sm">
      <div className={`${accent} rounded h-8 w-full mb-2`} />
      <div className="h-2 bg-slate-200 rounded w-3/4" />
      <div className="h-2 bg-slate-100 rounded w-full" />
      <div className="h-2 bg-slate-100 rounded w-5/6" />
      <div className="h-px bg-slate-100 my-2" />
      <div className="h-2 bg-slate-200 rounded w-1/2 mb-1" />
      <div className="h-2 bg-slate-100 rounded w-full" />
      <div className="h-2 bg-slate-100 rounded w-4/5" />
      <div className="h-2 bg-slate-100 rounded w-full" />
      <div className="h-px bg-slate-100 my-2" />
      <div className="h-2 bg-slate-200 rounded w-1/2 mb-1" />
      <div className="h-2 bg-slate-100 rounded w-full" />
      <div className="h-2 bg-slate-100 rounded w-3/4" />
    </div>
  )
}

export function TemplateShowcase() {
  return (
    <section className="py-20 bg-white" id="templates">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Professional templates
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            All templates pass ATS screening. Switch between them instantly — your data is preserved.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {templates.map(t => (
            <Link key={t.id} href="/builder" className="group">
              <div className="relative mb-4">
                {t.badge && (
                  <div className="absolute -top-2 -right-2 z-10 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {t.badge}
                  </div>
                )}
                <div className="group-hover:-translate-y-1 transition-transform duration-200">
                  <TemplateMockup accent={t.accent} />
                </div>
              </div>
              <h3 className="font-semibold text-slate-900">{t.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/builder" className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
            Use a template for free →
          </Link>
        </div>
      </div>
    </section>
  )
}
