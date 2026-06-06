"use client"

import { useRef } from "react"
import { BuilderSidebar } from "@/components/builder/BuilderSidebar"
import { ResumePreview } from "@/components/builder/ResumePreview"
import { ResumeProvider } from "@/context/ResumeContext"

export function ResumeBuilder() {
  const printRef = useRef<HTMLDivElement>(null)

  return (
    <ResumeProvider>
      <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
        {/* Left: Editor */}
        <div className="w-96 flex-shrink-0 border-r border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
          <BuilderSidebar />
        </div>

        {/* Right: Preview */}
        <div className="flex-1 bg-slate-200 overflow-auto p-6 flex items-start justify-center">
          <div className="w-[210mm] min-h-[297mm] shadow-2xl">
            <ResumePreview printRef={printRef} />
          </div>
        </div>
      </div>
    </ResumeProvider>
  )
}
