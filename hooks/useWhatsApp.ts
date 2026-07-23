"use client"

import { useLocale } from "next-intl"

const WHATSAPP_NUMBER = "5521982314473"

const languageNames: Record<string, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
}

export function useWhatsApp() {
  const locale = useLocale()
  const lang = languageNames[locale] ?? locale

  const getUrl = (subject?: string) => {
    const message = subject
      ? `Gostaria de pedir um orçamento para: ${subject}. Minha língua é: ${lang}`
      : `Gostaria de pedir um orçamento. Minha língua é: ${lang}`

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }

  return { getUrl }
}
