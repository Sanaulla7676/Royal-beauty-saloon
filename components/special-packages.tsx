"use client"

import Image from "next/image"
import Link from "next/link"
import CircularCarousel from "./CircularCarousel"
import { useState, useEffect, useRef } from "react"
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react"
import { assetPath } from "@/lib/asset-path"

const packageCards = [
  {
    title: "Light Makeup",
    slug: "light-makeup",
    startingPrice: "₹2,499",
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
    startingPrice: "₹3,499",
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
    startingPrice: "₹14,999",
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
    startingPrice: "₹4,999",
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
    startingPrice: "₹6,999",
    image: "/figma-packages/engagement-makeup.png",
    alt: "Elegant engagement makeup look from the Royal Beauty package design",
    overlay:
      "linear-gradient(238.67deg, rgba(195,45,45,0.10) 2.46%, rgba(93,21,21,0.97) 97.54%)",
    button:
      "linear-gradient(142deg, #e45347 0%, #7e2e27 100%)",
  },
]

const slides = packageCards.map(({ image, alt, title }) => ({ src: assetPath(image), alt, title }))
// Repeat the sequence to keep the cylinder wide enough for the side cards.
const ring = Array.from({length: 5}, () => slides).flat()

export function SpecialPackages() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [width, setWidth] = useState(280)
  const [gap, setGap] = useState(16)
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width
      const spacing = w >= 1280 ? 24 : w >= 768 ? 20 : 15
      const columns = w >= 1280 ? 5 : w >= 768 ? 3 : 2
      const inset = w >= 1024 ? 80 : 64
      setGap(spacing)
      setWidth(w < 768 ? Math.min(205, w * 0.49) :
        (Math.min(1680, w - inset) - spacing * (columns - 1)) / columns)
    })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])
  
  const move = (key: string) => {
    stage.current?.querySelector('[aria-roledescription="carousel"]')?.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
    )
  }
  const control = "grid size-11 place-items-center rounded-full border border-black/15 hover:bg-black/5"
  return (
    <section id="special-packages" aria-labelledby="special-packages-heading"
      className="scroll-mt-24 overflow-hidden bg-white py-12 text-[#1d1d1f] md:py-20">
      <h2 id="special-packages-heading" className="text-center text-3xl font-semibold tracking-tight md:text-5xl">Special Packages</h2>
      <div ref={stage} className="w-full" style={{height: width * 820 / 462 + 48}}>
        <CircularCarousel items={ring} uniqueCount={slides.length} preset="cylinder"
          intro="none" autoplay={paused ? "off" : "drift"} speed={4.5}
          cardWidth={width} aspectRatio={462/820} gap={gap} tilt={0} curve={0}
          perspective={6000} stretch={0} parallax={0} snap={false} draggable
          pauseOnHover={false} focusOnClick={false}
          onChange={setActive}
          renderCard={(index) => {
            const item = packageCards[index % slides.length]
            return (               <Link tabIndex={index === active ? 0 : -1} draggable={false}
                href={"/packages/" + item.slug + "/"}
                aria-label={
                  "Book " + item.title + " package, starting from " + item.startingPrice
                }
                className="rb-gallery-package-card group relative block aspect-[462/820] w-full overflow-hidden bg-[#29221f] text-white shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-transform duration-500  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d1d1f] focus-visible:ring-offset-4"
                style={{ borderRadius: "37% / 21%", containerType: "inline-size" }}
              >
                <Image
                  src={assetPath(item.image)}
                  alt={item.alt}
                  fill
                  draggable={false} loading="eager"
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
                  style={{ fontSize: item.title.length > 15 ? "8.8cqw" : "10.4cqw" }}
                >
                  {item.title}
                </h3>

                <div className="rb-gallery-package-price absolute right-[5%] top-[74%] z-10 flex flex-col items-end text-right text-white">
                  <span
                    className="rb-gallery-package-price-label font-sans font-bold leading-none tracking-[-0.035em]"
                    style={{ fontSize: "clamp(10px, 5.2cqw, 24px)" }}
                  >
                    starting from
                  </span>
                  <span
                    className="rb-gallery-package-price-amount mt-[0.08em] font-sans font-bold leading-[0.95] tracking-[-0.055em] tabular-nums"
                    style={{ fontSize: "clamp(28px, 13.85cqw, 64px)" }}
                  >
                    {item.startingPrice}
                  </span>
                </div>

                <span
                  className="rb-gallery-package-book absolute bottom-[6%] left-[13.6%] z-10 inline-flex h-[5.75%] w-[36.4%] items-center justify-center rounded-full px-[1%] text-center font-sans font-black leading-none text-white shadow-sm transition-[filter,transform] duration-300 group-hover:brightness-110 group-hover:scale-[1.035]"
                  style={{
                    background: item.button,
                    fontSize: "clamp(10px, 5.2cqw, 24px)",
                  }}
                >
                  Book now
                </span>
              </Link>
            )
          }} />
      </div>
      <div className="mx-auto flex flex-col items-center gap-3 px-4 text-center">
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous package" className={control} onClick={() => move("ArrowLeft")}><ChevronLeft size={20}/></button>
          <span className="text-sm tabular-nums">{active % slides.length + 1} / {packageCards.length}</span>
          <button type="button" aria-label="Next package" className={control} onClick={() => move("ArrowRight")}><ChevronRight size={20}/></button>
          <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"} className={control} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16}/> : <Pause size={16}/>}
          </button>
        </div>
      </div>
    </section>
  )
}