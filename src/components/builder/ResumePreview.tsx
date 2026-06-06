"use client"

import { useResume } from "@/context/ResumeContext"
import { ModernPreview } from "@/components/builder/templates/ModernPreview"
import { ClassicPreview } from "@/components/builder/templates/ClassicPreview"
import { MinimalPreview } from "@/components/builder/templates/MinimalPreview"

export function ResumePreview({ printRef }: { printRef: React.RefObject<HTMLDivElement | null> }) {
  const { resume } = useResume()

  const Preview = {
    modern: ModernPreview,
    classic: ClassicPreview,
    minimal: MinimalPreview,
  }[resume.templateId]

  return (
    <div ref={printRef} className="bg-white w-full" style={{ fontFamily: "Georgia, serif" }}>
      <Preview resume={resume} />
    </div>
  )
}
