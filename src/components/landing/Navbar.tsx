"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Zap } from "lucide-react"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
          <Zap className="w-5 h-5 text-blue-600" />
          ResumeForge
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <Link href="/templates" className="hover:text-slate-900 transition-colors">Templates</Link>
          <Link href="/cover-letter" className="hover:text-slate-900 transition-colors">Cover Letter</Link>
          <Link href="/builder" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Build Resume
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-4 text-sm">
          <Link href="/templates" className="text-slate-600" onClick={() => setOpen(false)}>Templates</Link>
          <Link href="/cover-letter" className="text-slate-600" onClick={() => setOpen(false)}>Cover Letter</Link>
          <Link href="/builder" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center font-medium" onClick={() => setOpen(false)}>
            Build Resume
          </Link>
        </div>
      )}
    </nav>
  )
}
