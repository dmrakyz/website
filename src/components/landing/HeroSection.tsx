import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"

const bullets = ["No signup required", "AI-powered suggestions", "Instant PDF download"]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.08),_transparent_60%)]" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-blue-100">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Free AI Resume Builder
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Build a Job-Winning<br />
          <span className="text-blue-600">Resume in Minutes</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          AI writes your bullet points and summary. Beautiful ATS-friendly templates. Download as PDF instantly.
          No account needed — completely free, forever.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/builder"
            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5"
          >
            Build My Resume <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/templates" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
            Browse templates →
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          {bullets.map(b => (
            <span key={b} className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-green-500" /> {b}
            </span>
          ))}
        </div>

        <div className="mt-16 relative">
          <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden mx-auto max-w-4xl">
            <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-slate-400">resumeforge.app/builder</span>
            </div>
            <div className="grid grid-cols-2 h-64 sm:h-80">
              <div className="bg-slate-50 border-r border-slate-100 p-6 space-y-3">
                <div className="h-3 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="h-3 bg-slate-100 rounded w-full mt-4" />
                <div className="h-3 bg-slate-100 rounded w-5/6" />
                <div className="h-3 bg-slate-100 rounded w-4/6" />
                <div className="h-8 bg-blue-100 rounded-lg mt-4 flex items-center px-3">
                  <div className="w-4 h-4 rounded-full bg-blue-400 mr-2" />
                  <div className="h-2 bg-blue-200 rounded w-24" />
                </div>
              </div>
              <div className="p-6 space-y-2">
                <div className="h-4 bg-slate-800 rounded w-1/2 mx-auto mb-4" />
                <div className="h-2 bg-slate-200 rounded w-full" />
                <div className="h-2 bg-slate-200 rounded w-5/6" />
                <div className="h-2 bg-slate-200 rounded w-full mt-3" />
                <div className="h-2 bg-slate-200 rounded w-4/5" />
                <div className="h-2 bg-slate-100 rounded w-full mt-3" />
                <div className="h-2 bg-slate-100 rounded w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
