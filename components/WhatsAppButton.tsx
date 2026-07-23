"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"
import { useLocale } from "next-intl"
import { useWhatsApp } from "@/hooks/useWhatsApp"

const tooltipText: Record<string, string> = {
  pt: "Precisa de um transfer? Fale conosco! 👋",
  en: "Need a transfer? Talk to us! 👋",
  es: "¿Necesita un transfer? ¡Hablemos! 👋",
}

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltipOpen, setTooltipOpen] = useState(false)
  const locale = useLocale()
  const { getUrl } = useWhatsApp()

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => setTooltipOpen(true), 3000)
    return () => clearTimeout(timer)
  }, [visible])

  return (
    <div
      className={`
        fixed bottom-6 right-6 z-50
        flex flex-col items-end gap-3
        transition-all duration-500
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      {tooltipOpen && (
        <div
          className="
          relative bg-white text-gray-800 text-sm font-medium
          px-4 py-3 rounded-2xl shadow-lg max-w-[200px] text-center leading-snug
        "
        >
          <button
            onClick={() => setTooltipOpen(false)}
            className="absolute -top-2 -right-2 bg-gray-200 rounded-full p-0.5 hover:bg-gray-300 transition"
            aria-label="Fechar"
          >
            <X size={12} />
          </button>
          {tooltipText[locale] ?? tooltipText.pt}
          <span
            className="
            absolute -bottom-2 right-6
            border-l-8 border-r-8 border-t-8
            border-l-transparent border-r-transparent border-t-white
          "
          />
        </div>
      )}

      <a
        href={getUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        onClick={() => setTooltipOpen(false)}
        className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#25d366] shadow-lg hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-40 animate-ping" />
        <MessageCircle size={28} fill="white" className="text-white relative z-10" />
      </a>
    </div>
  )
}
