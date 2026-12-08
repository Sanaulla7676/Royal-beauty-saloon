"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"

const services = [
  { id: "hair-styling", name: "Hair Styling", image: "/salon-services/hair-styling.jpg", imageAlt: "Long layered hair styling", category: "Salon services" },
  { id: "makeup", name: "Makeup Services", image: "/salon-services/makeup.jpg", imageAlt: "Professional makeup look", category: "Beauty services" },
  { id: "skin-care", name: "Skin and Facial Care", image: "/salon-services/skin-facial-care.jpg", imageAlt: "Skincare and facial care", category: "Skin care" },
  { id: "bridal-occasion", name: "Bridal and Occasion Makeup", image: "/salon-services/bridal-occasion.jpg", imageAlt: "Bridal styling and occasion makeup", category: "Special occasions" },
  { id: "personal-grooming", name: "Hair Spa and Treatment", image: "/salon-services/hair-spa-treatment.jpg", imageAlt: "Client receiving a hair spa treatment", category: "Hair care" },
  { id: "beauty-consultation", name: "General Beauty Consultation", image: "/salon-services/beauty-consultation.jpg", imageAlt: "Beauty consultation portrait", category: "Personalised enquiry" },
]

export function CollectionGrid() {
  return (
    <section id="salon-services" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16 lg:mb-24">
          <h2 className="font-serif text-3xl lg:text-5xl mb-4">Salon Services</h2>
          <p className="text-muted-foreground tracking-wide max-w-md mx-auto">
            A considered selection of salon services, from everyday care to special occasions.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:pt-12"><ProductCard {...services[0]} index={0} /></div>
          <div><ProductCard {...services[1]} index={1} /></div>
          <div className="lg:pt-24"><ProductCard {...services[2]} index={2} /></div>
          <div><ProductCard {...services[3]} index={3} /></div>
          <div className="lg:pt-16"><ProductCard {...services[4]} index={4} /></div>
          <div className="lg:-mt-8"><ProductCard {...services[5]} index={5} /></div>
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-center mt-16 lg:mt-24">
          <Link href="/#contact" className="inline-flex items-center text-sm tracking-wide border-b border-foreground pb-1 hover:border-transparent transition-colors duration-300">
            Enquire about salon services
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
