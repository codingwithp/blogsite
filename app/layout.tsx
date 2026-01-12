import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "700"],
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
})

export const metadata: Metadata = {
  title: "Echoes & Light — A Visual Journal",
  description:
    "A personal aesthetic photo-blog exploring emotions, memories, and moments through images and reflective writing.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${sourceSans.variable} font-mono antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
