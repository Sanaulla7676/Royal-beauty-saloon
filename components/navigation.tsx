"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MessageCircle, Phone, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const contactNumber = "916362253633"
const whatsappUrl = `https://wa.me/${contactNumber}?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20enquire.`
const appointmentUrl = `https://wa.me/${contactNumber}?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20book%20a%20salon%20appointment.`
const phoneUrl = "tel:+916362253633"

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
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 -ml-2 transition-colors duration-700 ease-in-out ${iconColor}`}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
            </button>

            {/* Desktop navigation */}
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

            {/* Royal Beauty branding */}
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

            {/* WhatsApp, call and appointment actions */}
            <div className="flex items-center gap-1 sm:gap-2 lg:order-3 lg:shrink-0 lg:gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Royal Beauty at 6362253633"
                title="WhatsApp"
                className={`p-2 transition-colors duration-700 ease-in-out ${iconColor}`}
              >
                <MessageCircle className="h-5 w-5 stroke-[1.5]" />
              </a>

              <a
                href={phoneUrl}
                aria-label="Call Royal Beauty at 6362253633"
                title="Call Royal Beauty"
                className={`p-2 transition-colors duration-700 ease-in-out ${iconColor}`}
              >
                <Phone className="h-5 w-5 stroke-[1.5]" />
              </a>

              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-3 text-[10px] lg:text-xs tracking-[0.15em] uppercase whitespace-nowrap transition-colors duration-700 ease-in-out ${appointmentButtonColor}`}
              >
                Book Appointment
              </a>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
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
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 -mr-2"
                  aria-label="Close menu"
                >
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

                <div className="border-t border-border pt-6 mt-2 flex flex-col gap-5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm tracking-[0.12em] uppercase text-foreground/70 hover:text-foreground"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp: 6362253633
                  </a>
                  <a
                    href={phoneUrl}
                    className="flex items-center gap-3 text-sm tracking-[0.12em] uppercase text-foreground/70 hover:text-foreground"
                  >
                    <Phone className="h-5 w-5" />
                    Call: 6362253633
                  </a>
                  <a
                    href={appointmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-foreground text-background px-5 py-4 text-xs tracking-[0.16em] uppercase"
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




