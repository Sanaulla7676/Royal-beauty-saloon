"use client"

import Link from "next/link"
import { assetPath } from "@/lib/asset-path"
import { Button } from "@/components/ui/button"
import ScrollExpand from "@/components/ScrollExpand"

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[680px]">
      <ScrollExpand
        src={assetPath("/royal-beauty-hero.png")}
        alt="Close-up beauty portrait highlighting professional makeup and skincare"
        title="Beauty That Begins With You."
        scrollHint="SCROLL TO EXPERIENCE ROYAL BEAUTY"
        useWindowScroll
        startWidth={42}
        startHeight={58}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.35}
        scrollDistance={1.15}
        holdDistance={0.35}
        smoothing={0.09}
        overlayScrim={0.48}
        className="h-full"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-white/75 sm:text-sm">
            Royal Beauty Salon
          </p>
          <h1 className="mb-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Beauty That Begins With You.
          </h1>
          <p className="mb-9 max-w-xl text-sm leading-relaxed tracking-wide text-white/85 sm:text-base lg:text-lg">
            Discover personalised salon services, expert beauty care and a moment made entirely for you.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-full border border-white/65 bg-white/20 px-8 py-6 text-xs tracking-[0.08em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_8px_30px_rgba(0,0,0,0.16)] backdrop-blur-2xl transition-all duration-500 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/25 before:to-transparent before:opacity-80 hover:border-white/80 hover:bg-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_12px_36px_rgba(0,0,0,0.22)] sm:text-sm"
            >
              <Link href="/#salon-services">View Salon Services</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group relative overflow-hidden rounded-full border border-white/45 bg-white/10 px-8 py-6 text-xs tracking-[0.08em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_30px_rgba(0,0,0,0.14)] backdrop-blur-2xl transition-all duration-500 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/20 before:to-transparent before:opacity-80 hover:border-white/70 hover:bg-white/20 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_12px_36px_rgba(0,0,0,0.2)] sm:text-sm"
            >
              <Link href="/#academy">Explore Academy Courses</Link>
            </Button>
          </div>
        </div>
      </ScrollExpand>
    </section>
  )
}
