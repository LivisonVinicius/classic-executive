"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { useWhatsApp } from "@/hooks/useWhatsApp"

const images = [
  "/routes/buzios.jpg",
  "/routes/arraial.jpg",
  "/routes/angra.jpg",
  "/routes/city.jpg",
]

export default function PopularRoutes() {
  const t = useTranslations("routes")
  const { getUrl } = useWhatsApp()

  const items = t.raw("items") as string[]

  return (
    <section className="py-24 bg-neutral-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-semibold text-[#2e6b73] mb-16">
          {t("title")}
        </h2>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((title, i) => (
            <div
              key={title}
              className="relative h-[360px] rounded-2xl overflow-hidden shadow-xl group"
            >
              <Image
                src={images[i]}
                alt={title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-semibold text-lg leading-snug mb-4">
                  📍 {title}
                </p>
                <a
                  href={getUrl(title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#dec383] text-black px-6 py-3 rounded-full font-medium hover:brightness-110 transition"
                >
                  {t("cta")}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <a
            href={getUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2e6b73] text-white px-10 py-4 rounded-full font-medium hover:opacity-90 transition"
          >
            {t("viewAll")}
          </a>
        </div>
      </div>
    </section>
  )
}
