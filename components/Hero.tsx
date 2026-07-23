import Image from "next/image"
import Header from "./Header"
import { Playfair_Display } from "next/font/google"
import { useTranslations } from "next-intl"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
})

export default function Hero() {
  const t = useTranslations("hero")
  return (
    <section id="inicio" className="relative min-h-screen">
      <Image src="/hero.png" alt="Luxury Transfer Rio" fill className="object-cover" />

      <div className="absolute inset-0 bg-black/60"></div>

      <Header />

      <div className="relative z-10 max-w-7xl mx-auto min-h-screen flex items-center px-6 md:px-10">
        <div className="max-w-lg md:max-w-xl text-left">
          <h1
            className={`${playfair.className} text-3xl sm:text-4xl md:text-5xl leading-[1.25] text-[#dec383]`}
          >
            {t("title")}
          </h1>

          <p className="mt-6 text-lg text-gray-200 cursor-pointer">{t("subtitle")}</p>

          <button className="mt-8 bg-[#dec383] text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
            {t("cta")}
          </button>
        </div>
      </div>
    </section>
  )
}
