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

  // Keep the layout at full width to prevent text reflow. Only the visual
  // surface expands from 10% to full width as it enters the viewport.
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1])
  const radius = useTransform(scrollYProgress, [0, 1], [30, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.72, 0.96, 1])
  const y = useTransform(scrollYProgress, [0, 1], [26, 0])

  return (
    <motion.div
      ref={sectionRef}
      className={"relative mx-auto w-full overflow-hidden " + className}
      style={reduceMotion ? undefined : { scaleX, borderRadius: radius, transformOrigin: "center" }}
    >
      <motion.div style={reduceMotion ? undefined : { opacity, y }}>
        {children}
      </motion.div>
    </motion.div>
  )
}
