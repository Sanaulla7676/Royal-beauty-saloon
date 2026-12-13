"use client"

import { RoyalMark } from "./royal-mark"
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, MessageCircle, Phone } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const phone = "916362253633"
const appointmentUrl =
  "https://wa.me/" +
  phone +
  "?text=" +
  encodeURIComponent("Hello Royal Beauty Salon & Academy, I would like to book a salon appointment.")

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#service-menu", label: "Salon Services" },
  { href: "/beautician-course/", label: "Beautician Course" },
  { href: "/saree-draping-workshop/", label: "Saree Draping" },
  { href: "/#special-packages", label: "Packages" },
  { href: "/#about", label: "About" },
]

export function Navigation() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    let previous = Math.max(0, window.scrollY)
    setHidden(false)
    const update = () => {
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
      setScrolled(y > 40)
      if (y <= 12) setHidden(false)
      else if (Math.abs(y - previous) < 5) return
      else setHidden(y > previous)
      previous = y
    }
    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => window.removeEventListener("scroll", update)
  }, [pathname, open])

  useEffect(() => setOpen(false), [pathname])

  const transparent = pathname === "/" && !scrolled
  return (
    <>
      <motion.header
        initial={false}
        data-nav-hidden={hidden && !open}
        onFocusCapture={() => setHidden(false)}
        animate={{ y: hidden && !open ? "-105%" : "0%" }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className={
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 " +
          (transparent
            ? "border-transparent bg-transparent"
            : "border-black/5 bg-white/90 shadow-sm backdrop-blur-xl")
        }
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="rb-navigation-inner flex h-[72px] items-center justify-between gap-3 sm:gap-5">
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="royal-beauty-mobile-menu"
              className={
                "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors lg:hidden " +
                (transparent ? "text-white hover:bg-white/10" : "text-[#1d1d1f] hover:bg-black/5")
              }
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              href="/"
              aria-label="Royal Beauty home"
              className={
                "rb-wordmark flex min-w-0 items-center " +
                (transparent ? "text-white" : "text-[#1d1d1f]")
              }
            >
              <RoyalMark /><span className="rb-name"><span className="font-serif text-lg uppercase tracking-[.13em] sm:text-xl sm:tracking-[.15em]">
                Royal Beauty
              </span>
              <span className="text-[7px] uppercase tracking-[.24em] sm:text-[8px] sm:tracking-[.28em]">
                Salon &amp; Academy
              </span></span>
            </Link>

            <div className="hidden items-center gap-5 lg:flex xl:gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    "whitespace-nowrap text-[11px] font-medium uppercase tracking-[.13em] transition-colors xl:text-xs " +
                    (transparent
                      ? "text-white/90 hover:text-white"
                      : "text-[#515155] hover:text-black")
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href={appointmentUrl}
              target="_blank"
              rel="noreferrer"
              className={
                "inline-flex min-h-10 shrink-0 items-center justify-center rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[.08em] transition sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[.12em] " +
                (transparent ? "bg-white text-[#1d1d1f]" : "bg-[#1d1d1f] text-white")
              }
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Appointment</span>
            </a>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
            <motion.aside
              id="royal-beauty-mobile-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-[min(88vw,360px)] overflow-y-auto bg-white px-6 pb-10 pt-24 shadow-2xl lg:hidden"
            >
              <p className="mb-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#8a6228]">
                Explore Royal Beauty
              </p>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-black/5 py-3 text-sm font-medium uppercase tracking-[.1em] text-[#1d1d1f]"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={appointmentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d1d1f] px-5 py-4 text-center text-xs font-semibold uppercase tracking-[.12em] text-white"
                >
                  Book Appointment
                </a>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {!open && (
        <div className="rb-mobile-contact-float md:hidden" aria-label="Quick contact">
          <a
            href={appointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rb-mobile-contact-whatsapp"
            aria-label="Chat with Royal Beauty on WhatsApp"
            title="WhatsApp"
          >
            <MessageCircle className="h-[22px] w-[22px]" aria-hidden="true" />
          </a>
          <a
            href="tel:+916362253633"
            className="rb-mobile-contact-call"
            aria-label="Call Royal Beauty"
            title="Call"
          >
            <Phone className="h-[21px] w-[21px]" aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  )
}
