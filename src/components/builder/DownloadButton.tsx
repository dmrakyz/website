"use client"

import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { useResume } from "@/context/ResumeContext"

export function DownloadButton() {
  const { resume } = useResume()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const download = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume }),
      })
      if (!res.ok) throw new Error("PDF generation failed")
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      const name = resume.personalInfo.name.replace(/\s+/g, "_") || "Resume"
      a.download = `${name}_Resume.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setError("Failed to generate PDF. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        onClick={download}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 px-4 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors disabled:opacity-60 shadow-md shadow-blue-200"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        {loading ? "Generating PDF..." : "Download PDF"}
      </button>
      {error && <p className="text-xs text-red-500 mt-1 text-center">{error}</p>}
    </div>
  )
}
