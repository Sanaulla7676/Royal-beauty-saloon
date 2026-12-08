"use client"

import { assetPath } from "@/lib/asset-path"
import ScrollExpand from "@/components/ScrollExpand"

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[680px] w-full">
      <ScrollExpand
        src={assetPath("/royal-beauty-hero.png")}
        alt="Close-up beauty portrait highlighting professional makeup and skincare"
        title="Beauty That Begins With You."
        autoplayDuration={2400}
        startWidth={42}
        startHeight={58}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.35}
        overlayScrim={0.48}
        className="h-full"
      >
        <div className="relative h-full w-full text-white">
          <h1 className="absolute bottom-[12%] left-[6%] max-w-[min(780px,84vw)] text-left font-serif text-4xl leading-[1.08] tracking-[-0.025em] [text-shadow:0_3px_14px_rgba(0,0,0,0.58)] sm:text-5xl lg:text-7xl">
            Beauty That Begins With You.
          </h1>

          <div className="absolute left-1/2 top-1/2 flex w-[min(680px,88%)] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
            <p className="max-w-xl text-sm leading-relaxed tracking-wide text-white/90 sm:text-base lg:text-lg">
              Discover personalised salon services, expert beauty care and a moment made entirely for you.
            </p>
          </div>
        </div>
      </ScrollExpand>
    </section>
  )
}

