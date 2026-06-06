"use client"

import { useState } from "react"
import { Sparkles, Loader2 } from "lucide-react"

interface Props {
  onSuggest: (text: string) => void
  payload: Record<string, string>
  endpoint: string
  label?: string
}

export function AiSuggestButton({ onSuggest, payload, endpoint, label = "AI Suggest" }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handle = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("AI request failed")
      const data = await res.json()
      onSuggest(data.result)
    } catch {
      setError("Failed to get suggestion. Try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        onClick={handle}
        disabled={loading}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60"
      >
        {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
        {loading ? "Generating..." : label}
      </button>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}
