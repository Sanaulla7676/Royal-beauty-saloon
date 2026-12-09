"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function ScrollSectionReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"],
  })

  const width = useTransform(scrollYProgress, [0, 1], ["92%", "100%"])
  const radius = useTransform(scrollYProgress, [0, 1], [26, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.78, 0.96, 1])
  const y = useTransform(scrollYProgress, [0, 1], [28, 0])

  return (
    <motion.div
      ref={sectionRef}
      className={"relative mx-auto w-full " + className}
      style={reduceMotion ? undefined : { width, borderRadius: radius }}
    >
      <motion.div style={reduceMotion ? undefined : { opacity, y }}>
        {children}
      </motion.div>
    </motion.div>
  )
}