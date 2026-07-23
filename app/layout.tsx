import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Classic Executive Transfer",
  description: "Transfer executivo no Rio de Janeiro",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
