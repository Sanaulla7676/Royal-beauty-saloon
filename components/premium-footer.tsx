"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Instagram } from "lucide-react"

const whatsappUrl = "https://wa.me/916362253633?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20enquire."
const appointmentUrl = "https://wa.me/916362253633?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20to%20book%20a%20salon%20appointment."
const courseEnquiryUrl = "https://wa.me/916362253633?text=Hello%20Royal%20Beauty%20Salon%20%26%20Academy%2C%20I%20would%20like%20details%20about%20the%20Professional%20Beautician%20Course."

export function PremiumFooter() {
  const footerLinks = {
    salon: [
      { label: "Salon Services", href: "/#salon-services" },
      { label: "Book Appointment", href: appointmentUrl },
      { label: "Beauty Enquiries", href: whatsappUrl },
    ],
    academy: [
      { label: "Professional Beautician Course", href: "/#academy" },
      { label: "Saree Pre-Pleating Master Class", href: "/#academy" },
      { label: "Complimentary Saree Draping Course", href: "/#academy" },
      { label: "Sunday Workshops", href: "/#workshops" },
    ],
    contact: [
      { label: "WhatsApp: 6362253633", href: whatsappUrl },
      { label: "Call: 6362253633", href: "tel:+916362253633" },
      { label: "Course Enquiry", href: courseEnquiryUrl },
      { label: "Contact Us", href: "/#contact" },
    ],
  }

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Contact call-to-action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h3 className="font-serif text-xl mb-4">Contact Royal Beauty</h3>
            <p className="text-background/60 text-sm mb-6 leading-relaxed">
              For salon appointments, course admissions and workshop availability, contact our team directly.
            </p>
            <div className="relative">
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-transparent border-0 border-b border-background/30 py-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                WhatsApp: 6362253633
              </Link>
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-xs tracking-[0.15em] uppercase hover:opacity-60 transition-opacity"
              >
                Message Us
              </Link>
            </div>
          </motion.div>

          {/* Salon links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6 text-background/60">Salon Services</h4>
            <ul className="space-y-3">
              {footerLinks.salon.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/80 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Academy links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6 text-background/60">Academy</h4>
            <ul className="space-y-3">
              {footerLinks.academy.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/80 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6 text-background/60">Contact</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/80 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-serif text-lg tracking-[0.3em] uppercase">
              Royal Beauty
            </Link>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/royal_academy_07/" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity" aria-label="Royal Beauty Academy on Instagram">
                <Instagram className="h-4 w-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-background/50">
            <Link href="/privacy" className="hover:text-background/80 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background/80 transition-colors">
              Terms of Service
            </Link>
            <span>© 2026 Royal Beauty Salon & Academy. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
