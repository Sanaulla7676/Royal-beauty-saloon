"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { assetPath } from "@/lib/asset-path"

export function BeauticianFeatureSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-11%", "11%"])
  const tutorY = useTransform(scrollYProgress, [0, 1], ["9%", "-9%"])

  return (
    <motion.section
      id="beautician-course"
      initial={reduceMotion ? false : { opacity: 1, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate min-h-[496px] overflow-visible rounded-[28px] bg-[#F8F6F1] sm:min-h-[560px] lg:min-h-[608px]"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden rounded-[28px]">
        <motion.div
          initial={false}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={reduceMotion ? undefined : { y: backgroundY }}
          className="absolute inset-[-12%] scale-[1.04]"
        >
          <Image
            src={assetPath("/beautician-students.png")}
            alt="Adult students attending a professional beauty academy class"
            fill
            priority={false}
            sizes="100vw"
            className="object-cover object-center opacity-[0.48]"
          />
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={false}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 0.12 }}
        className="pointer-events-none absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-r from-black/80 via-black/35 to-black/0"
      />

      <div className="relative mx-auto min-h-[496px] max-w-[1600px] px-5 py-20 sm:min-h-[560px] sm:px-10 lg:min-h-[608px] lg:px-16">
        <motion.h2
          aria-label="Beautician"
          initial={reduceMotion ? false : { opacity: 1, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-[18.75%] z-30 block w-full max-w-full whitespace-nowrap pb-[0.12em] text-center font-sans text-[clamp(3rem,13vw,12rem)] font-black uppercase leading-[0.95] tracking-[-0.075em] [text-shadow:0_2px_0_#C6A24B,0_4px_0_#A98235,0_7px_12px_rgba(0,0,0,0.42),0_14px_22px_rgba(0,0,0,0.26)]"
          style={{
            color: '#FFFFFF',
            WebkitTextFillColor: '#FFFFFF',
          }}
        >
          BEAUTICIAN
        </motion.h2>

        <motion.div
          initial={reduceMotion ? false : { opacity: 1, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.42 }}
          className="absolute bottom-[10%] left-5 z-30 max-w-[58%] text-left sm:bottom-[11.25%] sm:left-10 sm:max-w-[380px] lg:left-16"
        >
          <p className="max-w-md text-left text-sm leading-relaxed text-white sm:text-base">
            Build practical beauty skills through professional training at Royal Beauty Academy.
          </p>
          <a
            href="https://wa.me/916362253633?text=Hello%20Royal%20Beauty%20Academy%2C%20I%20would%20like%20details%20about%20the%20Professional%20Beautician%20Course."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center border-b border-white/80 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-white/75"
          >
            Enquire about the course <span aria-hidden="true" className="ml-3 text-base">?</span>
          </a>
        </motion.div>

        <div className="pointer-events-none absolute bottom-0 right-[-8%] z-40 h-[97.5%] w-[72%] sm:right-[-3%] sm:h-[110%] sm:w-[58%] lg:right-[3%] lg:h-[120%] lg:w-[42%]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 1, x: 28, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={reduceMotion ? undefined : { y: tutorY }}
            className="absolute inset-0"
          >
            <Image
              src={assetPath("/beautician-tutor.png")}
              alt="Professional Indian beauty tutor shown from behind"
              fill
              sizes="(max-width: 640px) 72vw, (max-width: 1024px) 58vw, 42vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
