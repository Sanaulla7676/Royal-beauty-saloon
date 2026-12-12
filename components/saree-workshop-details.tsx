"use client"

import { MapPin, Phone, MessageCircle, CalendarDays, Gift, GraduationCap } from "lucide-react"

const workshopPhone = "918951132528"
const academyWhatsApp = "https://wa.me/" + workshopPhone + "?text=" + encodeURIComponent(
  "Hello Royal Beauty Academy, I would like to enquire about the one-day ₹999 offline Saree Pre-Pleating and Box Folding Class in Kengeri. Please share the next session date and available details."
)

const topics = [
  "Different types of body measurements",
  "Saree pre-pleating techniques",
  "Professional ironing techniques",
  "How to hide pins neatly",
  "Perfect box-folding tricks",
  "Self-draping and client draping",
  "Fluffy pleats and hanger folding",
  "Marketing skills for saree services",
]

export function SareeWorkshopDetails() {
  return (
    <section
      id="saree-workshop-details"
      aria-labelledby="saree-workshop-details-title"
      className="rb-saree-details bg-[#0d0b09] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B66F]">
              In-person professional workshop
            </p>
            <h2
              id="saree-workshop-details-title"
              className="mt-4 max-w-xl font-serif text-3xl leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-5xl"
            >
              One-Day Professional Saree Pre-Pleating &amp; Box Folding Class
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              An offline, look-and-learn session focused on professional pre-pleating, neat box folding, draping and building a saree service.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <span className="text-[11px] uppercase tracking-[0.14em] text-white/55">Workshop fee</span>
                <strong className="mt-2 block text-3xl font-semibold tracking-tight text-[#E7C77F]">₹999</strong>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <span className="text-[11px] uppercase tracking-[0.14em] text-white/55">Format</span>
                <strong className="mt-2 block text-lg font-semibold text-white">Offline only</strong>
                <span className="mt-1 block text-xs text-white/60">Look &amp; Learn</span>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-white/75">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#D8B66F]" />
                Kengeri, Bengaluru
              </p>
              <p className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 shrink-0 text-[#D8B66F]" />
                Ask for the next session date
              </p>
              <p className="flex items-center gap-3">
                <Gift className="h-4 w-4 shrink-0 text-[#D8B66F]" />
                Welcome goodies and gifts
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={academyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D8B66F] px-6 py-3 text-sm font-semibold text-[#17120b] transition hover:bg-[#ecd59e]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp for next batch
              </a>
              <a
                href="tel:+918951132528"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" />
                89511 32528
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/[0.045] p-5 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-[#D8B66F]" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B66F]">
                Syllabus covered
              </p>
            </div>
            <div className="mt-7 grid gap-0 sm:grid-cols-2 sm:gap-x-8">
              {topics.map((topic, index) => (
                <div
                  key={topic}
                  className="flex min-h-[66px] items-start gap-4 border-b border-white/10 py-4"
                >
                  <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#D8B66F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-6 text-white/85">{topic}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 rounded-2xl bg-[#D8B66F]/10 p-4 text-xs leading-6 text-white/70">
              This ₹999 offer is for the one-day offline class. It is separate from the ₹499 online recorded Saree Pre-Pleating Master Class. The date shown on the supplied poster is not treated as a current booking date; confirm the next session directly before visiting.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
