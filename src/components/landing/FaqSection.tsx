const faqs = [
  {
    q: "Is ResumeForge really free?",
    a: "Yes. Building your resume, using AI suggestions, and downloading your PDF are all completely free. We earn revenue through non-intrusive ads and optional affiliate recommendations.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. Your resume data is saved in your browser's localStorage automatically. You can pick up right where you left off without any signup.",
  },
  {
    q: "Are the templates ATS-friendly?",
    a: "Yes. All three templates use clean, machine-readable formatting that passes major Applicant Tracking Systems including Greenhouse, Lever, and Workday.",
  },
  {
    q: "How does the AI work?",
    a: "We use Google Gemini's API to generate professional bullet points and summaries based on your job title, company, and role description. The AI understands what recruiters look for.",
  },
  {
    q: "Can I use this for multiple resumes?",
    a: "Currently, the builder stores one resume at a time. You can download your PDF and start fresh for a different role. Multi-resume support is coming soon.",
  },
  {
    q: "Is my data private?",
    a: "Your resume data stays in your browser. We only send text to Google's Gemini API when you explicitly click 'AI Suggest'. We don't store your personal information on our servers.",
  },
]

export function FaqSection() {
  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Frequently asked questions
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {faqs.map(f => (
            <div key={f.q} className="py-6">
              <h3 className="font-semibold text-slate-900 mb-2">{f.q}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
