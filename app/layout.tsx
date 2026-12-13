import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { MotionConfig } from "framer-motion"
import { assetPath } from "@/lib/asset-path"
import "./globals.css"
import "./reading.css"
import { JsonLd } from "@/components/json-ld"
import { PageIndex } from "@/components/page-index"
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
const pageDescription = "Compare salon services and occasion makeup prices in Bengaluru, explore beautician training and saree workshops, and contact Royal Beauty for a booking."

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
    icon: [32,192,512].map(size => ({url: assetPath("/royal-"+size+".png"), sizes: size+"x"+size, type:"image/png"})),
    apple: assetPath("/royal-180.png"),
    shortcut: assetPath("/favicon.ico"),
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
        <JsonLd data={{"@context":"https://schema.org","@type":"Organization",name:"Royal Beauty Salon & Academy",telephone:"+916362253633",url:"https://sanaulla7676.github.io/pallkhi/",logo:"https://sanaulla7676.github.io/pallkhi/royal-512.png",sameAs:["https://www.instagram.com/royal_academy_07/"]}} />
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider><PageIndex>{children}</PageIndex></SmoothScrollProvider>
        </MotionConfig>
      </body>
    </html>
  )
}