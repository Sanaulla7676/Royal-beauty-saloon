"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import type { ReactNode } from "react"

interface ScrollExpandProps {
  src: string
  alt?: string
  title?: string
  children?: ReactNode
  className?: string
  autoplayDuration?: number
  startWidth?: number
  startHeight?: number
  startRadius?: number
  endRadius?: number
  mediaZoom?: number
  overlayScrim?: number
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}

export default function ScrollExpand({
  src,
  alt = "",
  title = "",
  children,
  className = "",
  autoplayDuration = 2400,
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  overlayScrim = 0.48,
}: ScrollExpandProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const image = imageRef.current
    const titleElement = titleRef.current
    const content = contentRef.current
    const scrim = scrimRef.current
    if (!frame || !image || !titleElement || !content || !scrim) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isMobile = window.matchMedia("(max-width: 767px)").matches
    const duration = Math.max(600, autoplayDuration)
    let raf = 0
    let cleanupTimer: number | undefined

    const render = (progress: number) => {
      const eased = smooth(progress)
      const width = startWidth + (100 - startWidth) * eased
      const height = startHeight + (100 - startHeight) * eased
      const insetX = (100 - width) / 2
      const insetY = (100 - height) / 2
      const radius = startRadius + (endRadius - startRadius) * eased
      frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`
      image.style.transform = `scale(${mediaZoom + (1 - mediaZoom) * eased})`
      scrim.style.opacity = String(overlayScrim * eased)

      const titleOut = smooth((progress - 0.38) / 0.42)
      titleElement.style.opacity = String(1 - titleOut)
      titleElement.style.transform = `translate3d(0, ${-24 * titleOut}px, 0)`

      const contentIn = smooth((progress - 0.62) / 0.38)
      content.style.opacity = String(contentIn)
      content.style.transform = `translate3d(0, ${18 * (1 - contentIn)}px, 0)`
    }

    if (reducedMotion) {
      render(1)
      return
    }

    if (isMobile) {
      // Animate the small hero frame with transforms on mobile. Animating
      // clip-path every frame is repaint-heavy on mid-range phones.
      frame.style.clipPath = "none"
      frame.style.inset = "50% auto auto 50%"
      frame.style.width = `${startWidth}%`
      frame.style.height = `${startHeight}%`
      frame.style.transformOrigin = "center center"
      frame.style.transform = "translate3d(-50%, -50%, 0) scale(1, 1)"
      frame.style.borderRadius = `${startRadius}px`
      frame.style.willChange = "transform, border-radius"
      frame.style.transition = `transform ${duration}ms cubic-bezier(.22,1,.36,1), border-radius ${duration}ms cubic-bezier(.22,1,.36,1)`

      image.style.transform = `scale(${mediaZoom})`
      image.style.willChange = "transform"
      image.style.transition = `transform ${duration}ms cubic-bezier(.22,1,.36,1)`
      scrim.style.opacity = "0"
      scrim.style.transition = `opacity ${duration}ms ease-out`
      titleElement.style.opacity = "1"
      titleElement.style.transform = "translate3d(0,0,0)"
      titleElement.style.transition = `opacity ${duration * 0.42}ms ease ${duration * 0.38}ms, transform ${duration * 0.42}ms ease ${duration * 0.38}ms`
      // Counter-scale content so the mobile photo grows but text stays at normal size.
      const contentScaleX = startWidth / 100
      const contentScaleY = startHeight / 100
      content.style.inset = "0 auto auto 0"
      content.style.width = (10000 / startWidth) + "%"
      content.style.height = (10000 / startHeight) + "%"
      content.style.transformOrigin = "top left"
      content.style.opacity = "0"
      content.style.transform = "scale(" + contentScaleX + ", " + contentScaleY + ") translate3d(0,18px,0)"
      content.style.transition = `opacity ${duration * 0.38}ms ease ${duration * 0.62}ms, transform ${duration * 0.38}ms ease ${duration * 0.62}ms`

      raf = window.requestAnimationFrame(() => {
        frame.style.transform = `translate3d(-50%, -50%, 0) scale(${100 / startWidth}, ${100 / startHeight})`
        frame.style.borderRadius = `${endRadius}px`
        image.style.transform = "scale(1)"
        scrim.style.opacity = String(overlayScrim)
        titleElement.style.opacity = "0"
        titleElement.style.transform = "translate3d(0,-24px,0)"
        content.style.opacity = "1"
        content.style.transform = "scale(" + contentScaleX + ", " + contentScaleY + ")"
      })

      cleanupTimer = window.setTimeout(() => {
        frame.style.willChange = "auto"
        image.style.willChange = "auto"
      }, duration + 80)

      return () => {
        window.cancelAnimationFrame(raf)
        if (cleanupTimer !== undefined) window.clearTimeout(cleanupTimer)
      }
    }

    // Keep the existing desktop animation path unchanged.
    render(0)
    let startedAt = 0
    const animate = (now: number) => {
      if (!startedAt) startedAt = now
      const progress = clamp01((now - startedAt) / duration)
      render(progress)
      if (progress < 1) raf = window.requestAnimationFrame(animate)
    }
    raf = window.requestAnimationFrame(animate)

    return () => window.cancelAnimationFrame(raf)
  }, [autoplayDuration, endRadius, mediaZoom, overlayScrim, startHeight, startRadius, startWidth])

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <div
        ref={frameRef}
        className="absolute inset-0 overflow-hidden [clip-path:inset(21%_29%_21%_29%_round_24px)]"
        style={{ willChange: "clip-path" }}
      >
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          priority
          quality={82}
          sizes="100vw"
          draggable={false}
          className="absolute inset-0 h-full w-full origin-center object-cover"
          style={{ transform: `scale(${mediaZoom})`, willChange: "transform" }}
        />
        <div
          ref={scrimRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14100E]/80 via-[#14100E]/55 to-[#14100E]/10"
          style={{ opacity: 0 }}
        />
        <div
          ref={contentRef}
          className="absolute inset-0 flex flex-col items-center justify-center p-[6%] text-center opacity-0"
          style={{ willChange: "opacity, transform" }}
        >
          {children}
        </div>
      </div>
      {title && (
        <div
          ref={titleRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-[6%] text-center font-serif text-4xl leading-tight tracking-[-0.03em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-7xl"
          style={{ willChange: "opacity, transform" }}
        >
          {title}
        </div>
      )}
    </div>
  )
}