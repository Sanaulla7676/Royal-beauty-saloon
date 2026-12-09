"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { assetPath } from "@/lib/asset-path"

export function BeauticianFeatureSection() {
  return (
    <section id="beautician-course" className="relative isolate min-h-[620px] overflow-hidden bg-[#F8F6F1] sm:min-h-[700px] lg:min-h-[760px]">
      <div className="absolute inset-0 -z-20">
        <Image
          src={assetPath("/beautician-students.png")}
          alt="Adult students attending a professional beauty academy class"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-center opacity-[0.19]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F1]/95 via-[#F8F6F1]/65 to-[#F8F6F1]/25" />
      </div>

      <div className="relative mx-auto flex min-h-[620px] max-w-[1600px] items-center px-5 py-20 sm:min-h-[700px] sm:px-10 lg:min-h-[760px] lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full pb-36 sm:pb-44 lg:pb-0"
        >
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#98633E] sm:text-xs">Royal Beauty Academy · Professional Training</p>
          <h2 className="max-w-[1100px] font-sans text-[clamp(3.4rem,12.2vw,11.5rem)] font-black uppercase leading-[0.78] tracking-[-0.085em] text-[#B87542]">
            Beautician
          </h2>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-[#51483F] sm:text-base">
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

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-0 right-[-8%] z-20 h-[78%] w-[72%] sm:right-[-3%] sm:h-[88%] sm:w-[58%] lg:right-[3%] lg:h-[96%] lg:w-[42%]"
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
    </section>
  )
}
