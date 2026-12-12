"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { assetPath } from "@/lib/asset-path"

const serviceCategories = [
  {
    title: "FACIAL AND SKIN",
    slug: "facial-and-skin",
    image: "/salon-services/facial-skin.jpg",
    alt: "Facial and skin treatment at a beauty salon",
  },
  {
    title: "HAIR STYLING AND MAKEUP",
    slug: "hair-styling-and-makeup",
    image: "/salon-services/hair-styling-makeup.jpg",
    alt: "Professional hair styling and makeup",
  },
  {
    title: "WAXING AND BODY CARE",
    slug: "waxing-and-body-care",
    image: "/salon-services/waxing-body-care.jpg",
    alt: "Professional waxing and body care treatment",
  },
  {
    title: "PEDICURE AND MASSAGE",
    slug: "pedicure-and-massage",
    image: "/salon-services/pedicure-massage.jpg",
    alt: "Pedicure and massage treatment",
  },
]

export function SalonServiceMenu() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <section
      id="service-menu"
      aria-label="Complete salon service categories"
      className="rb-salon-category-section scroll-mt-24 w-full overflow-hidden bg-white px-5 py-10 sm:px-8 sm:py-14 lg:px-9 lg:py-16"
    >
      <div className="rb-mobile-section-heading mb-5 md:hidden">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6228]">
          Explore the salon
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
          Services for every occasion
        </h2>
      </div>

      <div className="rb-salon-category-grid mx-auto grid w-full max-w-[1920px] grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-[clamp(1.5rem,4.8vw,6rem)]">
        {serviceCategories.map((category, index) => (
          <motion.div
            key={category.slug}
            initial={isMobile ? { opacity: 0, y: 30, scale: 0.94 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: isMobile ? 0.14 : 0.15, margin: isMobile ? "0px 0px -8% 0px" : "0px" }}
            transition={{ duration: isMobile ? 0.52 : 0.32, delay: index * (isMobile ? 0.075 : 0.035), ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={"/services/" + category.slug + "/"}
              aria-label={"Explore " + category.title.toLowerCase()}
              className="rb-salon-category-card group relative block aspect-[2/3] min-w-0 overflow-hidden rounded-[2.6rem] bg-[#E9E1E5] shadow-[0_12px_35px_rgba(48,30,43,0.08)] sm:rounded-[3rem] lg:rounded-[3.4rem]"
            >
              <Image
                src={assetPath(category.image)}
                alt={category.alt}
                fill
                priority={index < 2}
                sizes="(max-width: 640px) 50vw,(max-width: 1024px) 50vw,25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div className="absolute inset-x-0 top-0 flex min-h-[30%] items-start rounded-b-[2.7rem] bg-[#895A7E]/85 px-6 pb-7 pt-8 text-white sm:rounded-b-[3rem] sm:px-6 sm:pt-9 lg:px-7 lg:pt-10">
                <h3 className="max-w-[19rem] text-[clamp(1.15rem,1.65vw,2rem)] font-extrabold leading-[1.22] tracking-[-0.035em]">
                  {category.title}
                </h3>
                <span className="absolute bottom-5 right-6 text-sm" aria-hidden="true">
                  Explore ↗
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
