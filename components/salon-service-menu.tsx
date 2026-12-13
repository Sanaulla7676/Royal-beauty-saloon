"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import "./category-gallery.css"
import { assetPath } from "@/lib/asset-path"

const serviceCategories = [
  {
    title: "FACIAL AND SKIN",
    slug: "facial-and-skin",
    image: "/salon-services/facial-skin.jpg",
    alt: "Facial and skin treatment at a beauty salon",
  },
  {
    title: "HAIR STYLING AND MAKEUP",
    slug: "hair-styling-and-makeup",
    image: "/salon-services/hair-styling-makeup.jpg",
    alt: "Professional hair styling and makeup",
  },
  {
    title: "WAXING AND BODY CARE",
    slug: "waxing-and-body-care",
    image: "/salon-services/waxing-body-care.jpg",
    alt: "Professional waxing and body care treatment",
  },
  {
    title: "PEDICURE AND MASSAGE",
    slug: "pedicure-and-massage",
    image: "/salon-services/pedicure-massage.jpg",
    alt: "Pedicure and massage treatment",
  },
]

export function SalonServiceMenu() {
  const grid = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = grid.current!
    const cards = Array.from(root.children) as HTMLElement[]
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let pitch = 0, columns = 4, width = 0, height = 0
    let current = 0, target = 0, frame = 0, last = 0
    let drag: { id: number; x: number; y: number; origin: number } | null = null
    let moved = false
    let timeout: ReturnType<typeof setTimeout>
    // React Bits Circular Gallery arc, applied to live links instead of canvas textures.
    function draw() {
      const half = Math.max(width, height * 1.9) / 2
      const depth = Math.min(height * .11, width * .055)
      const radius = (half * half + depth * depth) / (2 * depth)
      const bend = reduced.matches ? 0 : Math.abs(Math.sin(Math.PI * current))
      cards.forEach((card, i) => {
        const copy = Math.floor(i / 4) - 1
        const row = Math.floor((i % 4) / columns)
        const shift = (row ? -1 : 1) * (current - columns * Math.round(current / columns))
        const offset = (copy * columns + shift) * pitch
        const center = offset + ((i % 4) % columns) * pitch
        const shown = center >= -pitch / 2 && center < columns * pitch - pitch / 2
        card.setAttribute("aria-hidden", String(!shown))
        ;(card.firstElementChild as HTMLAnchorElement).tabIndex = shown ? 0 : -1
        const x = offset + ((i % 4) % columns - (columns - 1) / 2) * pitch
        const reach = Math.min(Math.abs(x), half)
        const arc = radius - Math.sqrt(radius * radius - reach * reach)
        const angle = Math.sign(x) * Math.asin(reach / radius)
        card.style.transform = 'translate3d(' + offset + 'px,' + (arc * bend) + 'px,0) rotate(' + (angle * bend) + 'rad)'
      })
    }
    function measure() {
      width = root.clientWidth
      height = cards[0].offsetHeight
      pitch = cards[1].offsetLeft - cards[0].offsetLeft
      columns = cards[2].offsetTop === cards[0].offsetTop ? 4 : 2
      if (pitch && height) draw()
    }
    let visible = false
    function tick(now: number) {
      const elapsed = last ? Math.min(64, now - last) : 16
      last = now
      const auto = visible && !drag && !reduced.matches && !root.matches(":focus-visible, :has(:focus-visible)")
      if (auto) target -= elapsed / 4800
      current += (target - current) * (reduced.matches ? 1 : 1 - Math.exp(-elapsed / (drag ? 38 : 135)))
      if (!auto && Math.abs(target - current) < .001) {
        current = target
        frame = last = 0
      } else frame = requestAnimationFrame(tick)
      draw()
    }
    function move(value: number) {
      target = value
      if (!frame) frame = requestAnimationFrame(tick)
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return
      clearTimeout(timeout)
      moved = false
      drag = {id: e.pointerId, x: e.clientX, y: e.clientY, origin: current}
    }
    function pan(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId || !pitch) return
      const dx = e.clientX - drag.x
      if (!moved && Math.abs(dx) < 6) return
      if (!moved && Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; move(target); return }
      if (!moved) root.setPointerCapture(e.pointerId)
      moved = true
      const row = columns === 2 && drag.y > root.getBoundingClientRect().top + root.clientHeight / 2
      move(drag.origin + dx / pitch * (row ? -1 : 1))
    }
    function finish(e: PointerEvent) {
      if (drag?.id !== e.pointerId) return
      drag = null
      move(Math.round(target))
    }
    function click(e: MouseEvent) {
      if (moved && e.detail) { e.preventDefault(); e.stopPropagation() }
    }
    function wheel(e: WheelEvent) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !pitch || e.ctrlKey) return
      e.preventDefault()
      move(target - e.deltaX / pitch)
      clearTimeout(timeout)
      timeout = setTimeout(() => move(Math.round(target)), 110)
    }
    function keys(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault()
        move(Math.round(target) + (e.key === "ArrowLeft" ? 1 : -1))
      }
    }
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    measure()
    const resume = () => move(target)
    const intro = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) resume()
    })
    reduced.addEventListener("change", resume)
    root.addEventListener("focusout", resume)
    intro.observe(root)
    root.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", pan)
    window.addEventListener("pointerup", finish)
    window.addEventListener("pointercancel", finish)
    root.addEventListener("click", click, true)
    root.addEventListener("wheel", wheel, {passive:false})
    root.addEventListener("keydown", keys)
    return () => {
      observer.disconnect()
      intro.disconnect()
      reduced.removeEventListener("change", resume)
      root.removeEventListener("focusout", resume)
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
      root.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", pan)
      window.removeEventListener("pointerup", finish)
      window.removeEventListener("pointercancel", finish)
      root.removeEventListener("click", click, true)
      root.removeEventListener("wheel", wheel)
      root.removeEventListener("keydown", keys)
    }
  }, [])
  return (
    <section id="service-menu" aria-labelledby="category-title"
      className="rb-salon-category-section scroll-mt-24 w-full overflow-hidden bg-white px-5 py-10 sm:px-8 sm:py-14 lg:px-9 lg:py-16">
      <h2 id="category-title" className="mb-6 text-center text-[clamp(1.55rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.045em] text-[#1d1d1f] md:mb-10">
        Explore the Categories
      </h2>
      <div ref={grid} className="rb-gallery-category-grid relative mx-auto grid w-full max-w-[1920px] grid-cols-4 gap-7 lg:grid-cols-4 lg:gap-[clamp(1.5rem,4.8vw,6rem)]">
        {[-1,0,1].map(copy => serviceCategories.map((category,index) => (
          <div key={copy + category.slug} aria-hidden={copy !== 0 || undefined} className={"category-slot slot-" + index}>            <Link draggable={false} tabIndex={copy === 0 ? undefined : -1}
              href={"/services/" + category.slug + "/"}
              aria-label={"Explore " + category.title.toLowerCase()}
              className="rb-gallery-category-card group relative block aspect-[2/3] min-w-0 overflow-hidden rounded-[2.6rem] bg-[#E9E1E5] shadow-[0_12px_35px_rgba(48,30,43,0.08)] sm:rounded-[3rem] lg:rounded-[3.4rem]"
            >
              <Image
                src={assetPath(category.image)}
                alt={category.alt}
                fill
                draggable={false} priority={copy === 0 && index < 2}
                sizes="(max-width: 640px) 50vw,(max-width: 1024px) 50vw,25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div className="absolute inset-x-0 top-0 flex min-h-[30%] items-start rounded-b-[2.7rem] bg-[#895A7E]/85 px-6 pb-7 pt-8 text-white sm:rounded-b-[3rem] sm:px-6 sm:pt-9 lg:px-7 lg:pt-10">
                <h3 className="max-w-[19rem] text-[clamp(1.15rem,1.65vw,2rem)] font-extrabold leading-[1.22] tracking-[-0.035em]">
                  {category.title}
                </h3>
                              </div>
              <span aria-hidden="true" className="category-explore">Explore <ArrowUpRight size={15}/></span>
            </Link>
          </div>
        )))}
      </div>
    </section>
  )
}