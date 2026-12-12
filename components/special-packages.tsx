"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { assetPath } from "@/lib/asset-path"

const packageCards = [
  {
    title: "Light Makeup",
    slug: "light-makeup",
    startingPrice: "₹2,500",
    image: "/figma-packages/light-makeup.png",
    alt: "Soft, natural makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(249.74deg, rgba(126,177,166,0.10) 5.18%, rgba(53,75,70,0.96) 74.13%)",
    button:
      "linear-gradient(90deg, #94b9b4 0%, #425351 100%)",
  },
  {
    title: "Party Makeup",
    slug: "party-makeup",
    startingPrice: "₹3,500",
    image: "/figma-packages/party-makeup.png",
    alt: "Glamorous party makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(238.67deg, rgba(195,45,45,0.10) 2.46%, rgba(93,21,21,0.97) 97.54%)",
    button:
      "linear-gradient(142deg, #e45347 0%, #7e2e27 100%)",
  },
  {
    title: "Bridal Makeup",
    slug: "bridal-makeup",
    startingPrice: "₹15,000",
    image: "/figma-packages/bridal-makeup.png",
    alt: "Traditional red bridal makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(238.67deg, rgba(195,45,45,0.10) 2.46%, rgba(93,21,21,0.97) 97.54%)",
    button:
      "linear-gradient(142deg, #e45347 0%, #7e2e27 100%)",
  },
  {
    title: "Baby Shower Makeup",
    slug: "baby-shower-makeup",
    startingPrice: "₹5,000",
    image: "/figma-packages/baby-shower-makeup.png",
    alt: "Elegant baby shower occasion makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(209deg, rgba(236,157,72,0.10) 12.96%, rgba(134,89,41,0.97) 69.24%)",
    button:
      "linear-gradient(72deg, #98642c 0%, #32210e 100%)",
  },
  {
    title: "Engagement Makeup",
    slug: "engagement-makeup",
    startingPrice: "₹7,000",
    image: "/figma-packages/engagement-makeup.png",
    alt: "Elegant engagement makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(238.67deg, rgba(195,45,45,0.10) 2.46%, rgba(93,21,21,0.97) 97.54%)",
    button:
      "linear-gradient(142deg, #e45347 0%, #7e2e27 100%)",
  },
]

export function SpecialPackages() {
  return (
    <section
      id="special-packages"
      aria-labelledby="special-packages-heading"
      className="rb-special-packages-section w-full scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <h2 id="special-packages-heading" className="sr-only">
        Special Packages
      </h2>

      <div className="rb-mobile-section-heading mb-5 md:hidden">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6228]">
          Looks for every celebration
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
          Special Packages
        </h2>
        <p className="rb-package-mobile-description">Find a look for your next special occasion.</p>
      </div>

      <div className="mx-auto w-full max-w-[1680px]">
        <div className="rb-package-rail flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 xl:grid-cols-5 xl:gap-6">
          {packageCards.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.32,
                delay: index * 0.025,
                ease: "easeOut",
              }}
              className="w-[74vw] min-w-[220px] max-w-[320px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none"
            >
              <Link
                href={"/packages/" + item.slug + "/"}
                aria-label={
                  "Book " + item.title + " package, starting from " + item.startingPrice
                }
                className="rb-package-card group relative block aspect-[462/820] w-full overflow-hidden bg-[#29221f] text-white shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d1d1f] focus-visible:ring-offset-4"
                style={{ borderRadius: "37% / 21%", containerType: "inline-size" }}
              >
                <Image
                  src={assetPath(item.image)}
                  alt={item.alt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 639px) 74vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[41%]"
                  style={{
                    background: item.overlay,
                    borderRadius: "22% 22% 0 0 / 30% 30% 0 0",
                  }}
                />

                <h3
                  className="absolute left-[8.4%] top-[63%] z-10 max-w-[83%] font-sans font-bold leading-[1.04] tracking-[-0.045em] text-white"
                  style={{ fontSize: "clamp(21px, 10.4cqw, 48px)" }}
                >
                  {item.title}
                </h3>

                <div className="rb-package-price absolute right-[5%] top-[74%] z-10 flex flex-col items-end text-right text-white">
                  <span
                    className="rb-package-price-label font-sans font-bold leading-none tracking-[-0.035em]"
                    style={{ fontSize: "clamp(11px, 5.2cqw, 24px)" }}
                  >
                    starting from
                  </span>
                  <span
                    className="rb-package-price-amount mt-[0.08em] font-sans font-bold leading-[0.95] tracking-[-0.055em] tabular-nums"
                    style={{ fontSize: "clamp(28px, 13.85cqw, 64px)" }}
                  >
                    {item.startingPrice.replace("₹", "")}
                  </span>
                </div>

                <span
                  className="rb-package-book absolute bottom-[6%] left-[13.6%] z-10 inline-flex h-[5.75%] w-[36.4%] items-center justify-center rounded-full px-2 text-center font-sans font-black leading-none text-white shadow-sm transition-[filter,transform] duration-300 group-hover:brightness-110 group-hover:scale-[1.035]"
                  style={{
                    background: item.button,
                    fontSize: "clamp(11px, 5.2cqw, 24px)",
                  }}
                >
                  Book now
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="rb-package-swipe-hint md:hidden">Swipe for more packages</p>
      </div>
    </section>
  )
}
