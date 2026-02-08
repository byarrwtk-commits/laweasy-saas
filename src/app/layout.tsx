import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Law Easy AI — ИИ Юридический Помощник",
  description: "Создавайте юридические документы мгновенно с помощью ИИ. Договоры, NDA, доверенности и другие документы за секунды.",
  keywords: ["юридические документы", "ИИ", "договор", "NDA", "доверенность", "генерация документов"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-[#0f0f1a] text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
