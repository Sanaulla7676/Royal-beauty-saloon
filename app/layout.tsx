import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { MotionConfig } from "framer-motion"
import { assetPath } from "@/lib/asset-path"
import "./globals.css"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const pageTitle = "Royal Beauty Salon & Academy | Salon Services and Beauty Courses"
const pageDescription =
  "Royal Beauty salon services, a ₹29,999 Professional Beautician Course and a ₹499 online Saree Pre-Pleating Master Class. Enquire on WhatsApp."

export const metadata: Metadata = {
  metadataBase: new URL("https://sanaulla7676.github.io"),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/pallkhi/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sanaulla7676.github.io/pallkhi/",
    siteName: "Royal Beauty Salon & Academy",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/pallkhi/royal-beauty-hero.png",
        width: 1672,
        height: 941,
        alt: "Royal Beauty Salon and Academy beauty campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/pallkhi/royal-beauty-hero.png"],
  },
  icons: {
    icon: [
      {
        url: assetPath("/icon-light-32x32.png"),
        media: "(prefers-color-scheme: light)",
      },
      {
        url: assetPath("/icon-dark-32x32.png"),
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: assetPath("/icon.svg"),
        type: "image/svg+xml",
      },
    ],
    apple: assetPath("/apple-icon.png"),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable + " " + playfair.variable}>
      <body className="font-sans antialiased">
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MotionConfig>
      </body>
    </html>
  )
}