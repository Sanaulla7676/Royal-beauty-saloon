"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const contactNumber = "916362253633"
const appointmentUrl = `https://wa.me/${contactNumber}?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20book%20a%20salon%20appointment.`

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#salon-services", label: "Salon Services" },
  { href: "/#academy", label: "Academy" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const isTransparentHeader = pathname === "/" && !isScrolled
  const navItemColor = isTransparentHeader ? "text-white" : "text-black"
  const navItemHoverColor = isTransparentHeader ? "text-white/80 hover:text-white" : "text-black/65 hover:text-black"
  const iconColor = isTransparentHeader ? "text-white" : "text-black"
  const appointmentButtonColor = isTransparentHeader
    ? "bg-white text-black hover:bg-white/90"
    : "bg-black text-white hover:bg-black/90"

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-700 ease-in-out ${
          isTransparentHeader ? "bg-transparent border-transparent shadow-none" : "bg-white/95 backdrop-blur-xl border-black/10 shadow-sm"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-5">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 -ml-2 transition-colors duration-700 ease-in-out ${iconColor}`}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
            </button>

            <div className="hidden lg:order-2 lg:flex lg:flex-1 items-center justify-center gap-5 xl:gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs xl:text-sm tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-700 ease-in-out ${
                    pathname === "/" && link.href === "/" ? navItemColor : navItemHoverColor
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href="/"
              aria-label="Royal Beauty Salon and Academy home"
              className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center ${isTransparentHeader ? "text-white" : "text-black"} transition-colors duration-700 ease-in-out lg:order-1 lg:static lg:left-auto lg:translate-x-0 lg:shrink-0 lg:items-start`}
            >
              <span className="font-serif text-lg sm:text-xl lg:text-2xl tracking-[0.16em] uppercase whitespace-nowrap">
                Royal Beauty
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.28em] uppercase whitespace-nowrap">
                Salon &amp; Academy
              </span>
            </Link>

            <div className="flex items-center lg:order-3 lg:shrink-0">
              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 lg:px-6 py-3 text-[10px] lg:text-xs tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-500 hover:shadow-md ${appointmentButtonColor}`}
              >
                Book Appointment
              </a>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, x: "-100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 w-[280px] z-50 bg-background border-r border-border lg:hidden"
            >
              <div className="flex items-center justify-between h-16 px-6 border-b border-border">
                <span className="font-serif text-lg tracking-[0.16em] uppercase">Royal Beauty</span>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 -mr-2" aria-label="Close menu">
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="px-6 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-base tracking-[0.13em] uppercase transition-colors ${
                      pathname === "/" && link.href === "/" ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="border-t border-border pt-6 mt-2">
                  <a
                    href={appointmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-foreground text-background px-5 py-4 text-xs tracking-[0.16em] uppercase"
                  >
                    Book Appointment
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
