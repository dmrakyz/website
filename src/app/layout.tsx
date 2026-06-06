import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "ResumeForge — Free AI Resume Builder",
  description: "Build a job-winning resume in minutes with AI-powered suggestions, ATS-friendly templates, and instant PDF download. Free, forever.",
  keywords: ["resume builder", "AI resume", "free resume builder", "ATS resume", "CV builder"],
  openGraph: {
    title: "ResumeForge — Free AI Resume Builder",
    description: "Build a job-winning resume in minutes. Free, forever.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
