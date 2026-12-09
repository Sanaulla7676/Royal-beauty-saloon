"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { assetPath } from "@/lib/asset-path"

export function BeauticianFeatureSection() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      id="beautician-course"
      initial={reduceMotion ? false : { opacity: 1, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate min-h-[620px] overflow-hidden bg-[#F8F6F1] sm:min-h-[700px] lg:min-h-[760px]"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 1, y: 32 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-20 scale-[1.04]"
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

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 1, y: 32 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 0.12 }}
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#F8F6F1]/80 via-[#F8F6F1]/38 to-[#F8F6F1]/[0.08]"
      />

      <div className="relative mx-auto flex min-h-[620px] max-w-[1600px] items-center px-5 py-20 sm:min-h-[700px] sm:px-10 lg:min-h-[760px] lg:px-16">
        <div className="relative z-30 w-full pb-36 text-center sm:pb-44 lg:pb-0">
          <motion.h2
            aria-label="Beautician"
            initial={reduceMotion ? false : { opacity: 1, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="block w-full max-w-full whitespace-nowrap pb-[0.12em] font-sans text-[clamp(3rem,13vw,12rem)] text-center font-black uppercase leading-[0.95] tracking-[-0.075em] text-[#B87542] [text-shadow:0_5px_18px_rgba(54,34,20,0.32)]"
          >
            BEAUTICIAN
          </motion.h2>

          <motion.div
            initial={reduceMotion ? false : { opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.42 }}
          >
            <p className="mx-auto mt-7 max-w-md text-center text-sm leading-relaxed text-[#51483F] sm:text-base">
              Build practical beauty skills through professional training at Royal Beauty Academy.
            </p>
            <a
              href="https://wa.me/916362253633?text=Hello%20Royal%20Beauty%20Academy%2C%20I%20would%20like%20details%20about%20the%20Professional%20Beautician%20Course."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center border-b border-[#8C5B39] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E472D] transition-colors hover:text-[#B87542]"
            >
              Enquire about the course <span aria-hidden="true" className="ml-3 text-base">↗</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 1, x: 28, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 right-[-8%] z-40 h-[78%] w-[72%] sm:right-[-3%] sm:h-[88%] sm:w-[58%] lg:right-[3%] lg:h-[96%] lg:w-[42%]"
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
    </motion.section>
  )
}
