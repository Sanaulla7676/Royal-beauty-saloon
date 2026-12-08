"use client"

import Link from "next/link"
import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex">
      {/* Left content - 20% */}
      <div className="hidden lg:flex bg-foreground items-center justify-center w-[22%]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-background -rotate-90 whitespace-nowrap"
        >
          <span className="text-xs tracking-[0.1em]">Salon Care â€¢ Professional Training</span>
        </motion.div>
      </div>

      {/* Right content - 80% */}
      <div className="flex-1 relative">
        {/* Royal Beauty hero image */}
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={assetPath("/royal-beauty-hero.png")}
              alt="Close-up beauty portrait highlighting professional makeup and skincare"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 78vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14100E]/80 via-[#14100E]/55 to-[#14100E]/10" />
          </motion.div>
        </motion.div>

        {/* Content overlay */}
        <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-16 pb-24 lg:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-background leading-[1.1] mb-6 text-balance">
              Feel your best.
              <br />
              Learn something lasting.
            </h1>
            <p className="text-background/80 text-base lg:text-lg tracking-wide mb-10 max-w-md leading-relaxed">
              Discover personalised salon services, expert beauty care and a moment made entirely for you.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
  <Button
    asChild
    size="lg"
    className="group relative overflow-hidden rounded-full border border-white/65 bg-white/20 text-white backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_8px_30px_rgba(0,0,0,0.16)] hover:bg-white/30 hover:border-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_12px_36px_rgba(0,0,0,0.22)] px-8 py-6 text-xs sm:text-sm tracking-[0.08em] transition-all duration-500 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/25 before:to-transparent before:opacity-80"
  >
    <Link href="/#salon-services" className="group">
      View Salon Services
    </Link>
  </Button>
</motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
  <Button
    asChild
    size="lg"
    variant="outline"
    className="group relative overflow-hidden rounded-full border border-white/45 bg-white/10 text-white backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_30px_rgba(0,0,0,0.14)] hover:bg-white/20 hover:border-white/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_12px_36px_rgba(0,0,0,0.2)] px-8 py-6 text-xs sm:text-sm tracking-[0.08em] transition-all duration-500 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/20 before:to-transparent before:opacity-80"
  >
    <Link href="/#academy" className="group">
      Explore Academy Courses
    </Link>
  </Button>
</motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-background/50"
          />
        </motion.div>
      </div>
    </section>
  )
}



