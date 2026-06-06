const testimonials = [
  {
    quote: "I built my resume in 20 minutes and got an interview invite the next day. The AI bullet points were better than anything I would have written myself.",
    name: "Sarah K.",
    role: "Software Engineer",
    avatar: "SK",
  },
  {
    quote: "Finally a resume builder that doesn't charge you just to download your own resume. The templates are clean and actually pass ATS.",
    name: "Marcus J.",
    role: "Product Manager",
    avatar: "MJ",
  },
  {
    quote: "I've tried Zety, Resume.io, and Kickresume. This is the best free option — the AI summary generator alone is worth it.",
    name: "Priya R.",
    role: "Data Analyst",
    avatar: "PR",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Loved by job seekers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
