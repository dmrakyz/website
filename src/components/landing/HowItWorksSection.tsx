import Link from "next/link"
import { ArrowRight } from "lucide-react"

const steps = [
  {
    n: "01",
    title: "Fill in your details",
    desc: "Add your work experience, education, and skills using our guided form. Takes about 5 minutes.",
  },
  {
    n: "02",
    title: "Let AI enhance it",
    desc: "Click the AI button next to any section. Gemini instantly writes impactful bullet points and a compelling summary.",
  },
  {
    n: "03",
    title: "Download your PDF",
    desc: "Pick a template, preview your resume, and download a perfect PDF — ready to send to employers.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
          <p className="text-lg text-slate-500">From blank page to professional resume in 3 steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-slate-200 -translate-x-1/2 z-0" />
              )}
              <div className="relative z-10 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="text-4xl font-black text-slate-100 mb-3">{s.n}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Start Building Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
