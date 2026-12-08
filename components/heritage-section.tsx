"use client"

import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function HeritageSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section id="about" ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Royal Beauty about-section background; existing parallax effect preserved */}
      <motion.div style={{ y }} className="absolute inset-0 -top-20 -bottom-20">
        <Image
          src={assetPath("/salon-services/hair-spa-treatment.jpg")}
          alt="Illustrative photograph of a client receiving a relaxing hair spa treatment"
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm tracking-[0.12em] text-background/80 mb-6 block">About Royal Beauty</span>
            <h2 className="font-serif text-4xl lg:text-6xl text-background mb-8 leading-[1.15] text-balance">
              Beauty care and
              <br />
              professional learning
            </h2>
            <p className="text-background/80 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
              A considered space for personal beauty services and skill-building. Explore the salon services or learn more about the academy programmes.
            </p>

            <a href="#salon-services" className="inline-flex items-center justify-center border-b border-background/70 pb-2 text-sm tracking-wide text-background hover:border-primary hover:text-primary transition-colors">Explore Royal Beauty <span aria-hidden="true" className="ml-2">↗</span></a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
