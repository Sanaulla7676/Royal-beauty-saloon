"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { assetPath } from "@/lib/asset-path"

export function BeauticianFeatureSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-11%", "11%"])
  const tutorY = useTransform(scrollYProgress, [0, 1], ["9%", "-9%"])
  const mobilePhotoY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"])

  return (
    <motion.section
      ref={sectionRef}
      id="beautician-course"
      initial={reduceMotion ? false : { opacity: 1, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="rb-beautician-feature relative isolate min-h-[496px] overflow-visible rounded-[28px] bg-[#F8F6F1] sm:min-h-[560px] lg:min-h-[608px]"
    >
      {/* Mobile editorial layout: the desktop composition below remains unchanged. */}
      <div className="rb-beautician-mobile hidden">
        <motion.div
          className="rb-beautician-mobile-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="rb-beautician-mobile-eyebrow">Royal Beauty Academy</p>
          <h2>Turn your passion for beauty into a profession.</h2>
          <p className="rb-beautician-mobile-description">
            Build practical beauty skills through structured learning at the academy.
          </p>
        </motion.div>

        <motion.div
          className="rb-beautician-mobile-photo"
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="absolute inset-[-4%]" style={reduceMotion ? undefined : { y: mobilePhotoY }}>
            <Image
              src={assetPath("/beautician-students.png")}
              alt="Students attending a practical Royal Beauty Academy classroom session"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="rb-beautician-mobile-facts"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: reduceMotion ? 0 : 0.32, delay: 0.04 }}
        >
          <div className="rb-beautician-mobile-fee">
            <span>Advertised course fee</span>
            <strong>&#8377;29,999</strong>
          </div>
          <div className="rb-beautician-mobile-options">
            <strong>3 batch options</strong>
            <span>PG option available</span>
          </div>
        </motion.div>

        <Link href="/beautician-course/" className="rb-beautician-mobile-cta">
          Explore the course <span aria-hidden="true">&#8599;</span>
        </Link>
      </div>

      {/* Desktop composition intentionally retained. */}
      <div className="rb-beautician-desktop block">
        <div className="absolute inset-0 -z-20 overflow-hidden rounded-[28px]">
          <motion.div
            initial={false}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={reduceMotion ? undefined : { y: backgroundY }}
            className="absolute inset-[-12%] scale-[1.04]"
          >
            <Image
              src={assetPath("/beautician-students.png")}
              alt="Adult students attending a professional beauty academy class"
              fill
              sizes="100vw"
              className="object-cover opacity-[.48]"
            />
          </motion.div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-r from-black/80 via-black/35 to-transparent"
        />
        <div className="rb-beautician-feature-inner relative mx-auto min-h-[496px] max-w-[1600px] px-5 py-20 sm:min-h-[560px] sm:px-10 lg:min-h-[608px] lg:px-16">
          <h2 className="rb-beautician-feature-title absolute left-0 right-0 top-[18.75%] z-30 w-full whitespace-nowrap text-center font-sans text-[clamp(3rem,13vw,12rem)] font-black uppercase leading-[.95] tracking-[-.075em] text-white [text-shadow:0_4px_12px_rgba(0,0,0,.4)]">
            BEAUTICIAN
          </h2>
          <div className="rb-beautician-feature-copy absolute bottom-[10%] left-5 z-30 max-w-[58%] text-left sm:bottom-[11.25%] sm:left-10 sm:max-w-[380px] lg:left-16">
            <p className="max-w-md text-sm leading-relaxed text-white sm:text-base">
              Build practical beauty skills through professional training at Royal Beauty Academy.
            </p>
            <div className="rb-beautician-mobile-course-meta" aria-label="Course fee and batch details">
              <strong>&#8377;29,999</strong>
              <span>Course fee</span>
              <span>3 batch options | PG available</span>
            </div>
            <Link
              href="/beautician-course/"
              className="mt-7 inline-flex items-center border-b border-white/80 pb-2 text-xs font-semibold uppercase tracking-[.16em] text-white"
            >
              Explore the course <span className="ml-3 text-base" aria-hidden="true">&#8599;</span>
            </Link>
          </div>
          <div className="rb-beautician-feature-tutor pointer-events-none absolute bottom-0 right-[-8%] z-20 h-[97.5%] w-[72%] sm:right-[-3%] sm:h-[110%] sm:w-[58%] lg:right-[3%] lg:h-[120%] lg:w-[42%]">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: reduceMotion ? 0 : 0.34, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={reduceMotion ? undefined : { y: tutorY }}
              className="absolute inset-0"
            >
              <Image
                src={assetPath("/beautician-tutor.png")}
                alt="Professional Indian beauty tutor shown from behind"
                fill
                sizes="(max-width:640px) 72vw,(max-width:1024px) 58vw,42vw"
                className="object-contain object-bottom"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
