"use client"

import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import { motion } from "framer-motion"
import Link from "next/link"

interface ProductCardProps {
  id: string
  name: string
  image: string
  imageAlt: string
  category: string
  index: number
}

export function ProductCard({ name, image, imageAlt, category, index }: ProductCardProps) {
  const enquiryUrl = `https://wa.me/916362253633?text=${encodeURIComponent(
    `Hello Royal Beauty Salon & Academy, I would like to enquire about ${name}.`,
  )}`

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}>
      <Link href={enquiryUrl} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted mb-4">
          <Image
            src={assetPath(image || "/placeholder.svg")}
            alt={imageAlt || name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs tracking-[0.08em] text-muted-foreground">{category}</p>
          <h3 className="font-serif text-lg">{name}</h3>
        </div>
      </Link>
    </motion.div>
  )
}
