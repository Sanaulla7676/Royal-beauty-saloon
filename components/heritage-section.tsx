"use client"

import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function HeritageSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative isolate flex min-h-[680px] w-full items-center overflow-hidden sm:min-h-[760px] lg:min-h-screen"
    >
      <motion.div style={{ y }} className="absolute inset-0 -top-[8%] -bottom-[8%]">
        <Image
          src={assetPath("/salon-services/hair-spa-treatment.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full px-6 py-24 text-center sm:px-10 lg:px-16 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-3xl"
        >
          <span className="mb-6 block text-xs font-medium uppercase tracking-[0.2em] text-white/80 sm:text-sm">About Royal Beauty</span>
          <h2 className="mb-7 font-serif text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Beauty care and
            <br />
            professional learning
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
            A considered space for personal beauty services and skill-building. Explore the salon services or learn more about the academy programmes.
          </p>
          <a
            href="#salon-services"
            className="inline-flex items-center gap-2 border-b border-white/75 pb-2 text-sm font-medium tracking-wide text-white transition-colors hover:border-white hover:text-white/80"
          >
            Explore Royal Beauty
            <span aria-hidden="true" className="text-lg leading-none">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
