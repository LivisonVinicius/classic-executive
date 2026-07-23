"use client"

import {
  CreditCard,
  Smartphone,
  Banknote,
  Globe,
  MessageCircle,
  FileText,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { useWhatsApp } from "@/hooks/useWhatsApp"

const icons = [CreditCard, Smartphone, Banknote, Globe]

export default function PaymentAndCTA() {
  const t = useTranslations("payment")
  const tc = useTranslations("cta")
  const { getUrl } = useWhatsApp()

  const methods = t.raw("methods") as string[]

  return (
    <>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold text-[#2e6b73] mb-4">{t("title")}</h2>
          <p className="text-gray-500 mb-16">{t("subtitle")}</p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {methods.map((method, i) => {
              const Icon = icons[i]
              return (
                <div
                  key={i}
                  className="bg-[#f8f9fa] rounded-2xl p-10 flex flex-col items-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-16 h-16 bg-[#2e6b73] rounded-full flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-sm font-medium text-[#2e6b73] max-w-[150px] leading-snug">
                    {method}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#2e6b73]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 leading-tight">
            {tc("title")}
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bd5a] text-white font-bold py-4 px-8 rounded-full transition-all uppercase text-sm tracking-wide"
            >
              <MessageCircle size={20} fill="currentColor" />
              {tc("whatsapp")}
            </a>

            <a
              href={getUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#2e6b73] font-bold py-4 px-8 rounded-full transition-all uppercase text-sm tracking-wide"
            >
              <FileText size={20} />
              {tc("quote")}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
