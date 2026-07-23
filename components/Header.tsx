"use client"

import { useState } from "react"
import { useTranslations, useLocale } from "next-intl"
import { usePathname } from "next/navigation"

export default function Header() {
  const [open, setOpen] = useState(false)

  const t = useTranslations("header")
  const locale = useLocale()
  const pathname = usePathname()

  const links = [
    { name: t("home"), href: "#inicio" },
    { name: t("about"), href: "#quem-somos" },
    { name: t("services"), href: "#servicos" },
    { name: t("quote"), href: "#orcamento" },
    { name: t("contact"), href: "#contato" },
  ]

  const changeLanguage = (newLocale: string) => {
    if (newLocale === locale) return
    const pathWithoutLocale = pathname.replace(/^\/(pt|en|es)/, "")
    window.location.href = `/${newLocale}${pathWithoutLocale}`
  }

  const languages = [
    { code: "pt", label: "🇧🇷" },
    { code: "en", label: "🇺🇸" },
    { code: "es", label: "🇪🇸" },
  ]

  return (
    <header className="absolute top-0 left-0 w-full z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        <h1 className="text-[#dec383] font-semibold text-lg">Classic Executive</h1>

        <nav className="hidden md:flex gap-8 text-white items-center">
          {/*
  {links.map((link) => (
    <a
      key={link.name}
      href={link.href}
      className="hover:text-[#dec383] transition"
    >
      {link.name}
    </a>
  ))}
  */}

          <div className="flex gap-2 ml-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`text-xl transition ${
                  locale === lang.code ? "opacity-100" : "opacity-50"
                } hover:opacity-100`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <div className="flex gap-4 pt-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code)
                setOpen(false)
              }}
              className={`text-2xl ${
                locale === lang.code ? "opacity-100" : "opacity-50"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg px-6 py-6 flex flex-col gap-6 text-white">
          {/*
  {links.map((link) => (
    <a
      key={link.name}
      href={link.href}
      className="hover:text-[#dec383] transition"
    >
      {link.name}
    </a>
  ))}
  */}

          <div className="flex gap-4 pt-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  changeLanguage(lang.code)
                  setOpen(false)
                }}
                className={`text-2xl ${
                  locale === lang.code ? "opacity-100" : "opacity-50"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
