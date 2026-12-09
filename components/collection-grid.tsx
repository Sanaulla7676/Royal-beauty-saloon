"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import InfiniteMenu, { type InfiniteMenuItem } from "./InfiniteMenu"
import { assetPath } from "@/lib/asset-path"

const services = [
  { id: "hair-styling", name: "Hair Styling", image: "/salon-services/hair-styling.jpg", imageAlt: "Long layered hair styling", category: "Salon services", description: "Everyday styling, polished finishes and hair looks tailored to you." },
  { id: "makeup", name: "Makeup Services", image: "/salon-services/makeup.jpg", imageAlt: "Professional makeup look", category: "Beauty services", description: "Professional makeup for celebrations, events and special moments." },
  { id: "skin-care", name: "Skin & Facial Care", image: "/salon-services/skin-facial-care.jpg", imageAlt: "Skincare and facial care", category: "Skin care", description: "Facial and skin care services selected around your needs." },
  { id: "bridal-occasion", name: "Bridal Makeup", image: "/salon-services/bridal-occasion.jpg", imageAlt: "Bridal styling and occasion makeup", category: "Special occasions", description: "Bridal and occasion-ready beauty for your important day." },
  { id: "personal-grooming", name: "Matrix Hair Spa", image: "/salon-services/hair-spa-treatment.jpg", imageAlt: "Client receiving a hair spa treatment", category: "Hair care", description: "A nourishing hair spa experience with Matrix care." },
  { id: "beauty-consultation", name: "D-Tan Facial", image: "/salon-services/beauty-consultation.jpg", imageAlt: "Beauty consultation portrait", category: "Personalised care", description: "D-Tan facial care to refresh and brighten your look." },
]

export function CollectionGrid() {
  const menuItems = useMemo<InfiniteMenuItem[]>(
    () =>
      services.map((service) => ({
        image: assetPath(service.image),
        title: service.name,
        description: service.description,
        link: `https://wa.me/916362253633?text=${encodeURIComponent(
          `Hello Royal Beauty Salon & Academy, I would like to enquire about ${service.name}.`,
        )}`,
      })),
    [],
  )

  return (
    <section id="salon-services" className="apple-typography scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-primary-contrast">Discover your look</p>
          <h2 className="mb-3 font-serif text-3xl tracking-tight sm:text-4xl lg:text-5xl">Salon Services</h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore our services in an interactive 360° collection. Drag to turn the menu and bring each service into focus.
          </p>
        </motion.div>

        <div className="mx-auto h-[460px] w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-border/70 bg-[#171411] shadow-[0_24px_70px_rgba(34,25,15,0.12)] sm:h-[540px] lg:h-[620px]">
          <InfiniteMenu
            items={menuItems}
            count={96}
            tileSize={0.72}
            roundness={0.16}
            zoom={1.72}
            pullBack={0.9}
            stretch={0.48}
            inertia={0.68}
            autoplay={4.5}
            grayscale={false}
            dim={0.16}
            intro
            showInfo
            theme="dark"
            accentColor="#E9A413"
            backgroundColor="#171411"
            className="h-full w-full"
          />
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-2 text-center sm:mt-6">
          <p className="text-xs font-medium tracking-wide text-foreground/75">Drag or swipe to explore</p>
          <p className="text-xs text-muted-foreground">Select a service, then use the arrow to enquire on WhatsApp.</p>
        </div>
      </div>
    </section>
  )
}
