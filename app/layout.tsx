import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"

const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const lato = Lato({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Luxe Haven Hotel | Luxury Accommodations",
  description:
    "Experience unparalleled luxury at Luxe Haven Hotel. Book your stay at our elegant boutique hotel featuring world-class amenities and exceptional service.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfairDisplay.variable} ${lato.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
