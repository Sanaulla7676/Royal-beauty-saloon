"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

type RevealVariant = "rise" | "fade" | "left" | "right" | "scale"

const initialStates: Record<RevealVariant, Record<string, number>> = {
  rise: { opacity: 0, y: 16 },
  fade: { opacity: 0 },
  left: { opacity: 0, x: -18 },
  right: { opacity: 0, x: 18 },
  scale: { opacity: 0, scale: 0.975 },
}

export function ScrollSectionReveal({
  children,
  className = "",
  variant = "rise",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  variant?: RevealVariant
  delay?: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={"rb-scroll-section-reveal relative w-full " + className}
      data-reveal-variant={variant}
      initial={reduceMotion ? false : initialStates[variant]}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -6% 0px" }}
      transition={{
        duration: reduceMotion ? 0 : 0.32,
        delay: Math.min(Math.max(delay, 0), 0.08),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
