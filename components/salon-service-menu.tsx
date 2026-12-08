"use client"

import Link from "next/link"

const currency = String.fromCharCode(0x20b9)

const serviceGroups = [
  {
    title: "Face and skin",
    services: [
      { name: "Eyebrows", price: "50" },
      { name: "Upper Lips", price: "20" },
      { name: "D-Tan", price: "400" },
      { name: "Face D-Tan", price: "400" },
      { name: "D-Tan Facial", price: "1,500" },
      { name: "Gold Facial", price: "2,000" },
      { name: "Clean-Up", price: "600" },
      { name: "Fruit Clean-Up", price: "600" },
      { name: "Wine Clean-Up", price: "600" },
    ],
  },
  {
    title: "Waxing and body care",
    services: [
      { name: "Waxing", price: "400" },
      { name: "Full Wax (Rica)", price: "400" },
      { name: "Rica Waxing", price: "500" },
      { name: "Full Arms", price: "250" },
      { name: "Honey Full Arms", price: "250" },
      { name: "Rica Full Arms", price: "450–500" },
      { name: "Half Legs", price: "250" },
      { name: "Full Legs", price: "600–750" },
      { name: "Under Arms", price: "100–150" },
    ],
  },
  {
    title: "Hair styling and makeup",
    services: [
      { name: "Hair Styling", price: null },
      { name: "Makeup Services", price: null },
      { name: "Bridal Makeup", price: null },
    ],
  },
  {
    title: "Hair, massage and pedicure",
    services: [
      { name: "Matrix Hair Spa", price: "1,700" },
      { name: "Hair Wash", price: "350" },
      { name: "Mix-Oil Massage", price: "500" },
      { name: "Head Massage", price: "400" },
      { name: "Pedicure D-Tan", price: "600" },
    ],
  },
]

const packages = [
  {
    title: "Waxing and D-Tan",
    price: "899",
    items: ["Eyebrows", "Upper Lips", "Waxing", "D-Tan", "Under Arms"],
  },
  {
    title: "D-Tan Facial and Waxing",
    price: "1,599",
    items: ["D-Tan Facial", "Full Arms", "Half Legs", "Eyebrows", "Upper Lips"],
  },
  {
    title: "Clean-Up and Rica Wax",
    price: "999",
    items: ["Eyebrows", "Upper Lips", "Clean-Up", "Full Wax (Rica)", "Under Arms"],
  },
  {
    title: "Massage and Hair Care",
    price: "1,200",
    items: ["Eyebrows", "Upper Lips", "Mix-Oil Massage", "Hair Wash", "Rica Waxing"],
  },
  {
    title: "Arms, Legs and Clean-Up",
    price: "1,699",
    items: ["Eyebrows", "Upper Lips", "Clean-Up", "Rica Full Arms", "Under Arms", "Full Legs"],
  },
  {
    title: "Pedicure and D-Tan Care",
    price: "1,399",
    items: ["Eyebrows", "Upper Lips", "Pedicure D-Tan", "D-Tan", "Wine Clean-Up"],
  },
  {
    title: "Gold Facial and Massage",
    price: "2,500",
    items: ["Gold Facial", "Honey Full Arms", "Under Arms", "Head Massage", "Hair Wash"],
  },
  {
    title: "Fruit Clean-Up and Body Care",
    price: "1,499",
    items: ["Honey Full Arms", "Under Arms", "Full Legs", "Fruit Clean-Up", "D-Tan"],
  },
  {
    title: "Matrix Hair Spa Care",
    price: "2,500",
    items: ["Matrix Hair Spa", "Face D-Tan", "Clean-Up", "Rica Full Arms", "Under Arms"],
  },
]

export function SalonServiceMenu() {
  return (
    <section id="service-menu" className="scroll-mt-24 bg-secondary/45 px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <p className="text-xs text-primary-contrast">Royal Beauty Salon</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Complete service menu
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the salon services and package offers shown on the salon price board.
            Rates may change, so please confirm the current price and availability before booking.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {serviceGroups.map((group) => (
            <div key={group.title} className="border border-border bg-background p-6 sm:p-7">
              <h3 className="mb-5 font-serif text-xl text-foreground sm:text-2xl">{group.title}</h3>
              <div>
                {group.services.map((service) => (
                  <div key={service.name} className="flex items-start justify-between gap-4 border-t border-border py-3">
                    <span className="text-sm leading-relaxed text-foreground/85">{service.name}</span>
                    <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">
                      {service.price ? `${currency}${service.price}` : "Please enquire"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 lg:mt-24">
          <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs text-primary-contrast">Special combinations</p>
              <h3 className="mt-2 font-serif text-3xl text-foreground sm:text-4xl">Salon packages</h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              These are the advertised combination prices. Confirm the latest inclusions and availability before booking.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {packages.map((item) => (
              <article key={item.title} className="flex flex-col border border-border bg-background p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="max-w-[14rem] font-serif text-xl text-foreground">{item.title}</h4>
                  <div className="shrink-0 text-right">
                    <span className="block text-[11px] text-muted-foreground">Offer price</span>
                    <span className="font-serif text-2xl text-primary-contrast">
                      {currency}{item.price}
                    </span>
                  </div>
                </div>
                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {item.items.map((name) => (
                    <li key={name} className="text-sm leading-relaxed text-muted-foreground">{name}</li>
                  ))}
                </ul>
                <Link
                  href={`https://wa.me/916362253633?text=${encodeURIComponent(`Hello Royal Beauty, please share details about the ${item.title} package advertised at ${currency}${item.price}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center border-b border-foreground pb-1 text-xs text-foreground transition-colors hover:text-primary-contrast"
                >
                  Ask about this package
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
