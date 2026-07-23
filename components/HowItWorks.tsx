"use client"

import { FileText, CheckCircle, Car } from "lucide-react"
import { useTranslations } from "next-intl"

const icons = [FileText, CheckCircle, Car]

export default function HowItWorks() {
  const t = useTranslations("howItWorks")
  const steps = t.raw("steps") as { title: string; description: string }[]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-semibold text-[#2e6b73] mb-20">
          {t("title")}
        </h2>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <div
                key={i}
                className="relative bg-[#f5f5f5] rounded-2xl p-10 text-center shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#dec383] rounded-full flex items-center justify-center font-bold text-[#2e6b73]">
                  {i + 1}
                </div>

                <div className="w-16 h-16 bg-[#2e6b73] rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <Icon className="text-white" size={28} />
                </div>

                <h3 className="text-lg font-semibold text-[#2e6b73] mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
