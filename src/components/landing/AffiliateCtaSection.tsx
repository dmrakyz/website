import { ExternalLink, Star, CheckCircle } from "lucide-react"

export function AffiliateCtaSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Want a professional to review your resume?
        </h2>
        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
          Our AI helps you build it — but an expert human reviewer can give you personalized feedback
          that gets you noticed by top employers.
        </p>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 max-w-md mx-auto mb-8">
          <div className="flex items-center gap-1 justify-center mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-300 fill-yellow-300" />)}
            <span className="text-white text-sm ml-1">4.9 / 5</span>
          </div>
          <div className="space-y-2 text-left">
            {["Get honest, expert feedback in 48 hours", "Personalized recommendations for your industry", "Resume rewrite option available"].map(b => (
              <div key={b} className="flex items-center gap-2 text-white text-sm">
                <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0" /> {b}
              </div>
            ))}
          </div>
        </div>

        <a
          href="https://www.topresume.com/?utm_source=resumeforge&utm_medium=affiliate"
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
        >
          Get My Free Resume Review <ExternalLink className="w-4 h-4" />
        </a>
        <p className="text-blue-200 text-xs mt-3">Free resume review by certified experts at TopResume</p>
      </div>
    </section>
  )
}
