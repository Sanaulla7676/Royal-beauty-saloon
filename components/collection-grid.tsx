"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import InfiniteMenu, { type InfiniteMenuItem } from "./InfiniteMenu"
import { assetPath } from "@/lib/asset-path"

const services = [
  {
    id: "hair-styling",
    name: "Hair Styling",
    image: "/salon-services/hair-styling.jpg",
    imageAlt: "Long layered hair styling",
    category: "Salon services",
    description: "Everyday styling, polished finishes and hair looks tailored to you.",
    href: "/services/hair-styling-and-makeup/",
  },
  {
    id: "makeup",
    name: "Makeup Services",
    image: "/salon-services/makeup.jpg",
    imageAlt: "Professional makeup look",
    category: "Beauty services",
    description: "Professional makeup for celebrations, events and special moments.",
    href: "/services/hair-styling-and-makeup/",
  },
  {
    id: "skin-care",
    name: "Skin & Facial Care",
    image: "/salon-services/skin-facial-care.jpg",
    imageAlt: "Skincare and facial care",
    category: "Skin care",
    description: "Facial and skin care services selected around your needs.",
    href: "/services/facial-and-skin/",
  },
  {
    id: "bridal-occasion",
    name: "Bridal Makeup",
    image: "/salon-services/bridal-occasion.jpg",
    imageAlt: "Bridal styling and occasion makeup",
    category: "Special occasions",
    description: "Bridal and occasion-ready beauty for your important day.",
    href: "/services/hair-styling-and-makeup/",
  },
  {
    id: "personal-grooming",
    name: "Matrix Hair Spa",
    image: "/salon-services/hair-spa-treatment.jpg",
    imageAlt: "Client receiving a hair spa treatment",
    category: "Hair care",
    description: "A nourishing hair spa experience with Matrix care.",
    href: "/services/hair-styling-and-makeup/",
  },
  {
    id: "beauty-consultation",
    name: "D-Tan Facial",
    image: "/salon-services/beauty-consultation.jpg",
    imageAlt: "Beauty consultation portrait",
    category: "Personalised care",
    description: "D-Tan facial care to refresh and brighten your look.",
    href: "/services/facial-and-skin/",
  },
]

export function CollectionGrid() {
  const [showInteractiveMenu, setShowInteractiveMenu] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const update = () => setShowInteractiveMenu(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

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
    <section id="salon-services" className="rb-service-discovery apple-typography scroll-mt-20 py-16 sm:py-20 lg:py-28">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.32 }}
          className="rb-service-mobile-heading mx-auto mb-8 max-w-2xl px-4 text-center sm:mb-10 sm:px-6 lg:mb-12 lg:px-8"
        >
          <p className="rb-service-eyebrow mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-primary-contrast">
            Discover your look
          </p>
          <h2 className="mb-3 font-serif text-3xl tracking-tight sm:text-4xl lg:text-5xl">
            Salon Services
          </h2>
          <p className="rb-service-description mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the services available at Royal Beauty and choose the category that fits your plans.
          </p>
        </motion.div>

        <div className="rb-service-discovery-desktop hidden h-[460px] w-full max-w-none overflow-hidden rounded-none border-y border-border/70 bg-[#171411] shadow-[0_24px_70px_rgba(34,25,15,0.12)] md:block sm:h-[540px] lg:h-[620px]">
          {showInteractiveMenu ? (
            <InfiniteMenu
              items={menuItems}
              count={96}
              tileSize={0.72}
              roundness={0.42}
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
          ) : (
            <div className="h-full w-full bg-[#171411]" aria-hidden="true" />
          )}
        </div>

        <div className="rb-service-discovery-mobile flex gap-3 px-4 md:hidden" aria-label="Swipe through salon services">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.48, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={service.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#26211d] text-white shadow-[0_8px_24px_rgba(20,15,10,0.10)]"
              >
                <Image
                  src={assetPath(service.image)}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 767px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-active:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65">
                    {service.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-tight tracking-[-0.02em] text-white sm:text-base">
                    {service.name}
                  </h3>
                  <span className="mt-3 inline-flex min-h-8 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                    Explore <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-2 px-4 text-center sm:mt-6">
          <p className="hidden text-xs font-medium tracking-wide text-foreground/75 md:block">
            Drag to explore the interactive collection
          </p>
          <p className="rb-service-swipe-hint text-xs font-medium tracking-wide text-foreground/75 md:hidden">
            Swipe to explore more services
          </p>
          <p className="hidden text-xs text-muted-foreground md:block">
            Select a service, then use the arrow to enquire on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  )
}
