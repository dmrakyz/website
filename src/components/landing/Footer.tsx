import Link from "next/link"
import { Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Zap className="w-4 h-4 text-blue-400" /> ResumeForge
            </Link>
            <p className="text-sm max-w-xs leading-relaxed">
              Free AI-powered resume builder. Build a job-winning resume in minutes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <div className="text-slate-200 font-medium mb-3">Product</div>
              <div className="space-y-2">
                <div><Link href="/builder" className="hover:text-white transition-colors">Resume Builder</Link></div>
                <div><Link href="/cover-letter" className="hover:text-white transition-colors">Cover Letter</Link></div>
                <div><Link href="/templates" className="hover:text-white transition-colors">Templates</Link></div>
              </div>
            </div>
            <div>
              <div className="text-slate-200 font-medium mb-3">Resources</div>
              <div className="space-y-2">
                <div>
                  <a
                    href="https://www.topresume.com/?utm_source=resumeforge&utm_medium=affiliate"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="hover:text-white transition-colors"
                  >
                    Expert Review
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} ResumeForge. Free, forever.</p>
          <p>Some links are affiliate links. We may earn a commission at no extra cost to you.</p>
        </div>
      </div>
    </footer>
  )
}
