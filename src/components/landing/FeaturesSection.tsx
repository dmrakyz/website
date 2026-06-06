import { Sparkles, Shield, Download, UserX, Heart, FileText } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Suggestions",
    desc: "Gemini AI writes powerful bullet points and professional summaries tailored to your role.",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: Shield,
    title: "ATS-Friendly Templates",
    desc: "All templates are tested against Applicant Tracking Systems so your resume actually gets read.",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Download,
    title: "Instant PDF Download",
    desc: "One click to download a pixel-perfect PDF. No watermarks, no subscriptions.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: UserX,
    title: "No Signup Required",
    desc: "Start building immediately. Your data lives in your browser — no account, no email needed.",
    color: "text-orange-600 bg-orange-50",
  },
  {
    icon: Heart,
    title: "Free, Forever",
    desc: "The core builder, all templates, and AI features are free. No hidden fees, no credit card.",
    color: "text-rose-600 bg-rose-50",
  },
  {
    icon: FileText,
    title: "Cover Letter Generator",
    desc: "Paste a job description and AI generates a tailored cover letter that matches your resume.",
    color: "text-teal-600 bg-teal-50",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Everything you need to land the job
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Professional tools that used to cost $20/month — completely free.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
