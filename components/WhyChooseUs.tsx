"use client"

import { useTranslations } from "next-intl"

const icons = ["⭐", "🛡️", "⏱️", "🚘", "🌎", "💺"]

export default function WhyChooseUs() {
  const t = useTranslations("whyChooseUs")

  const items = t.raw("items") as { title: string; description: string }[]
  const services = t.raw("services") as string[]

  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#dec383] mb-16">
          {t("title")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="
                bg-neutral-900 rounded-xl p-8 shadow-lg shadow-black/40
                flex flex-col items-center text-center
                transition duration-300 hover:-translate-y-2 hover:shadow-xl
              "
            >
              <div className="w-14 h-14 rounded-full bg-[#dec383] flex items-center justify-center text-black text-2xl mb-4">
                {icons[i]}
              </div>
              <p className="text-white font-medium text-lg">{item.title}</p>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed max-w-[220px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8 mt-16 text-[#dec383] text-sm md:text-base">
          {services.map((service) => (
            <span key={service}>• {service}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
