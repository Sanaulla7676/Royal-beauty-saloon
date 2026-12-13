"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { assetPath } from "@/lib/asset-path"
import ScrollExpand from "@/components/ScrollExpand"
import Beams from "@/components/Beams"

export function HeroSection() {
  const [showCourseSlide, setShowCourseSlide] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // The supplied mobile design keeps the close-up beauty hero; the course-slide transition is desktop-only.
    if (window.matchMedia("(max-width: 767px)").matches) return
    const timer = window.setTimeout(() => setShowCourseSlide(true), 2400 + 1000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia("(max-width: 767px)").matches) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) return

    let frame = 0
    const updateReveal = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight)))
        const eased = progress * progress * (3 - 2 * progress)
        section.style.opacity = String(1 - eased)
        section.style.transform = `translate3d(0, ${-2.5 * eased}vh, 0) scale(${1 - 0.055 * eased})`
        section.style.filter = `blur(${2.5 * eased}px)`
      })
    }

    updateReveal()
    window.addEventListener("scroll", updateReveal, { passive: true })
    window.addEventListener("resize", updateReveal)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updateReveal)
      window.removeEventListener("resize", updateReveal)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="rb-home-hero sticky top-0 z-0 h-screen min-h-[680px] w-full overflow-hidden"
      style={{ willChange: "opacity, transform, filter", transformOrigin: "center center" }}
    >
      <div className="absolute inset-0">
        <ScrollExpand
          src={assetPath("/royal-beauty-hero.png")}
          alt="Close-up beauty portrait highlighting professional makeup and skincare"
          title="Beauty That Begins With You."
          autoplayDuration={2400}
          startWidth={42}
          startHeight={58}
          startRadius={24}
          endRadius={0}
          mediaZoom={1.35}
          overlayScrim={0.48}
          className="h-full"
        >
          <div className="relative h-full w-full text-white">
            <h1 className="rb-primary-hero-title absolute bottom-[12%] left-[6%] max-w-[min(780px,84vw)] text-left font-serif text-4xl leading-[1.08] tracking-[-0.025em] [text-shadow:0_3px_14px_rgba(0,0,0,0.58)] sm:text-5xl lg:text-7xl">
              <span className="sr-only">Royal Beauty Salon and Academy in Bengaluru. </span><span className="rb-hero-title-line">Beauty That</span>
              <span className="rb-hero-title-line">Begins With You.</span>
            </h1>
            <div className="rb-hero-supporting-copy absolute left-1/2 top-1/2 flex w-[min(680px,88%)] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
              <p className="max-w-xl text-sm leading-relaxed tracking-wide text-white/90 sm:text-base lg:text-lg">
                Discover personalised salon services, expert beauty care and a moment made entirely for you.
              </p>
            </div>
            <Link href="#salon-services" className="rb-home-mobile-hero-cta">Explore salon services</Link>
            <span className="rb-home-mobile-hero-rule" aria-hidden="true" />
          </div>
        </ScrollExpand>
      </div>

      {showCourseSlide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0 z-10 overflow-hidden"
        >
          <Image
            src={assetPath("/beauty-course-hero.png")}
            alt="Beauty academy student portrait"
            fill
            sizes="100vw"
            quality={82}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#6d4a32]/10 via-transparent to-[#2b1a13]/10" />
          <Beams
            className="absolute inset-0 hidden md:block"
            color="#fff1dc"
            beamWidth={170}
            rotation={24}
            speed={0.65}
            waveLength={260}
            depth={0.8}
            sharpness={0.72}
            twist={0.18}
            fillLight={0.22}
            glow={0.42}
            brightness={1.15}
            grain={0.16}
            quality={0.65}
            mouseInteraction
            mouseStrength={0.55}
            intro
            opacity={0.62}
          />
          <motion.h2
            initial={{ left: "50%", top: "50%", x: "-50%", y: "-50%", opacity: 0, textAlign: "center" }}
            animate={{ left: "6%", top: "88%", x: "0%", y: "-100%", opacity: 1, textAlign: "left" }}
            transition={{
              left: { duration: 1.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              top: { duration: 1.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              x: { duration: 1.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 1.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.55, delay: 0.15 },
            }}
            className="rb-course-slide-title absolute z-10 w-[min(780px,84vw)] font-serif text-4xl leading-[1.08] tracking-[-0.025em] text-[#342116] [text-shadow:0_2px_12px_rgba(255,245,230,0.72)] sm:text-5xl lg:text-7xl"
          >
            Turn Your Passion for Beauty Into a Profession.
          </motion.h2>
        </motion.div>
      )}
    </section>
  )
}
