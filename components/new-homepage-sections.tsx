"use client"

import Image from "next/image"

import { assetPath } from "@/lib/asset-path"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Phone,
  Video,
} from "lucide-react"

const phoneNumber = "916362253633"
const instagramUrl = "https://www.instagram.com/royal_academy_07/"
const whatsapp = (message: string) =>
  "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message)

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      aria-label={eyebrow}
      className="max-w-3xl mb-12 lg:mb-16"
    >
<h2 className={"font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-balance " + (light ? "text-background" : "text-foreground")}>
        {title}
      </h2>
      {description ? (
        <p className={"mt-5 max-w-2xl text-sm sm:text-base leading-relaxed tracking-wide " + (light ? "text-background/70" : "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

/* 6. Trust & Credibility Strip */
export function TrustCredibilityStrip() {
  const items = [
    { title: "Recorded learning", detail: "Online saree pre-pleating lessons" },
    { title: "Three batch options", detail: "Morning, afternoon and evening" },
    { title: "Included learning", detail: "Saree draping course with the professional programme" },
    { title: "Accommodation", detail: "PG option available; confirm separate charges" },
  ]

  return (
    <section className="border-y border-border bg-secondary/40 px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className={"py-7 lg:py-9 px-3 sm:px-6 " + (index % 2 === 1 ? "lg:border-l border-border" : "") + (index > 1 ? " border-t lg:border-t-0 border-border" : "")}
          >
            <p className="font-serif text-base sm:text-lg lg:text-xl text-foreground">{item.title}</p>
            <p className="mt-2 text-xs sm:text-xs leading-relaxed tracking-wide text-muted-foreground">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* 7. Customer Problems -> Royal Solutions */
export function CustomerProblemsSolutions() {
  const pairs = [
    {
      need: "Not sure which salon service is right for you?",
      solution: "Browse the salon service categories and message Royal Beauty to discuss your requirement before booking.",
    },
    {
      need: "Want to build professional beauty skills?",
      solution: "Enquire about the Professional Beautician Course, its current syllabus, batch timings and training format.",
    },
    {
      need: "Want to learn saree pre-pleating from home?",
      solution: "Explore the â‚¹499 online Saree Pre-Pleating Master Class with recorded lessons and learning materials.",
    },
    {
      need: "Need clarity about course arrangements?",
      solution: "Ask the academy directly about duration, accommodation terms, certification and the next available batch.",
    },
  ]

  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A clearer beauty journey"
          title="Your goals, met with the right guidance."
          description="Whether you are booking a beauty service or exploring a course, start with a clear conversation about what you need."
        />
        <div className="grid lg:grid-cols-2 border border-border">
          <div className="bg-foreground text-background p-7 sm:p-10 lg:p-12">
            <span className="text-xs tracking-[0.1em]  text-background/50">What you may be looking for</span>
            <div className="mt-8 space-y-7">
              {pairs.map((pair, index) => (
                <div key={pair.need} className="flex gap-4">
                  <span className="mt-2 h-px w-5 shrink-0 bg-primary/80" aria-hidden="true" />
                  <p className="text-base sm:text-lg leading-relaxed text-background/90">{pair.need}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="text-xs tracking-[0.1em]  text-primary-contrast">How Royal Beauty can help</span>
            <div className="mt-8 space-y-7">
              {pairs.map((pair) => (
                <div key={pair.solution} className="flex gap-4">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary-contrast" strokeWidth={1.5} />
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">{pair.solution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 8. Royal Beauty Academy - Course Introduction */
export function AcademyCourseIntroduction() {
  return (
    <section id="academy" className="scroll-mt-24 bg-secondary/45 px-6 lg:px-8 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Royal Beauty Academy"
          title="Two ways to grow your beauty skills."
          description="Choose the online saree pre-pleating master class or enquire about the professional beautician course. They are separate programmes with different formats and inclusions."
        />
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col border border-border bg-background p-7 sm:p-9 lg:p-11"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs tracking-[0.1em]  text-primary-contrast">Online programme</span>
              <Video className="h-5 w-5 text-primary-contrast" strokeWidth={1.4} />
            </div>
            <h3 className="mt-8 font-serif text-2xl sm:text-3xl">Saree Pre-Pleating Master Class</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              An online beginner-to-advanced class for learners interested in saree styling, pre-pleating and developing a saree service skill.
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="font-serif text-4xl sm:text-5xl text-foreground">â‚¹499</span>
              <span className="pb-1 text-xs tracking-wide text-muted-foreground">advertised course fee</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {[
                "Full HD recorded video lessons",
                "Bonus draping video",
                "Certificate after successful completion",
                "Syllabus, learning material, notes and tips",
                "Business knowledge and exclusive learning links",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-contrast" strokeWidth={1.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like details about the â‚¹499 online Saree Pre-Pleating Master Class.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-between border-b border-foreground py-4 text-xs tracking-[0.08em]  text-foreground transition-colors hover:text-primary-contrast"
            >
              Enquire about online class <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex flex-col bg-foreground p-7 sm:p-9 lg:p-11 text-background"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs tracking-[0.1em]  text-background/55">Professional programme</span>
              <GraduationCap className="h-5 w-5 text-primary" strokeWidth={1.4} />
            </div>
            <h3 className="mt-8 font-serif text-2xl sm:text-3xl">Professional Beautician Course</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/65">
              An academy-based professional course for learners who want to explore beauty training. Request the current syllabus and practical-training details before enrolment.
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="font-serif text-4xl sm:text-5xl text-background">â‚¹29,999</span>
              <span className="pb-1 text-xs tracking-wide text-background/55">advertised course fee</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-background/70">
              {[
                "Morning, afternoon and evening batch options",
                "PG accommodation available",
                "Complimentary saree draping course included",
                "Ask for the current course duration and full subject list before enrolling",
                "Confirm PG rent, deposit and other charges separately",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like details about the â‚¹29,999 Professional Beautician Course, including syllabus, duration, batches and PG accommodation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-between border-b border-background/40 py-4 text-xs tracking-[0.08em]  text-background transition-colors hover:text-primary"
            >
              Enquire about professional course <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

/* 9. Beautician Course Roadmap */
export function BeauticianCourseRoadmap() {
  const checkpoints = [
    { title: "Confirm the duration", detail: "Ask for the exact course length, daily timings and the next batch start date." },
    { title: "Review the syllabus", detail: "Request the written list of beauty subjects, techniques and services covered." },
    { title: "Understand practical training", detail: "Confirm demonstrations, supervised practice, models, tools and learning materials." },
    { title: "Clarify completion details", detail: "Ask about assessment, certification, course support and any additional charges." },
  ]

  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Beautician Course"
          title="Before you enrol."
          description="Review these important details with the academy before joining the Professional Beautician Course."
        />
<div className="mb-9 overflow-hidden border border-border bg-secondary">
          <Image
            src={assetPath("/royal-beauty-training.png")}
            alt="Professional beautician trainer guiding students during practical academy training"
            width={1672}
            height={941}
            sizes="(max-width: 1024px) 100vw, 1280px"
            className="block h-auto w-full"
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {checkpoints.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-background p-6 sm:p-7 lg:p-8 min-h-[220px]"
            >
              <span className="block h-px w-8 bg-primary-contrast/70" aria-hidden="true" />
              <h3 className="mt-7 font-serif text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </motion.div>
          ))}
        </div>
</div>
    </section>
  )
}

/* 10. Complimentary Course Benefit */
export function ComplimentaryCourseBenefits() {
  return (
    <section className="bg-foreground px-6 lg:px-8 py-20 lg:py-28 text-background">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Included with the professional course"
          title="A complimentary saree draping course."
          description="The Professional Beautician Course is advertised with a saree draping course included. Confirm its syllabus, format and schedule with the academy."
          light
        />
        <div className="grid md:grid-cols-[1fr_0.8fr] gap-8 lg:gap-16 border-t border-background/20 pt-8">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl">An additional learning benefit</h3>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-background/70">
              The complimentary draping course is part of the advertised professional programme. Ask the academy what techniques are covered and when this training takes place.
            </p>
          </div>
          <div className="border-l border-background/25 pl-6 lg:pl-8">
            <p className="text-xs text-background/55">Before enrolling</p>
            <p className="mt-3 text-sm leading-relaxed text-background/75">
              Confirm the schedule, learning format and whether any materials or other charges are separate.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-background/50">
              PG accommodation is available, but its charges and inclusion in the course fee have not been confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 11. Sunday Workshops */
export function SundayWorkshops() {
  return (
    <section id="workshops" className="scroll-mt-24 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-20 items-center border-y border-border py-10 lg:py-14"
        >
          <div>
            <span className="text-xs tracking-[0.1em]  text-primary-contrast">Workshop enquiries</span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">Ask about Sunday workshops</h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
              Interested in a focused learning session? Contact the academy to confirm whether a Sunday workshop is currently available, along with its topic, date and fee.
            </p>
          </div>
          <div className="bg-secondary/50 border border-border p-7 sm:p-9">
            <div className="flex items-center gap-3 text-primary-contrast">
              <CalendarDays className="h-5 w-5" strokeWidth={1.4} />
              <span className="text-xs tracking-[0.1em] ">Workshop details</span>
            </div>
            <p className="mt-5 font-serif text-2xl">Ask about the next session.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Ask the academy for the next available date, workshop topic and fee.
            </p>
            <a
              href={whatsapp("Hello Royal Beauty Academy, are any Sunday workshops currently scheduled? Please share the topics, dates and fees.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 text-xs tracking-[0.08em]  border-b border-foreground pb-2 hover:text-primary-contrast hover:border-primary-contrast transition-colors"
            >
              Ask about workshops <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* 12. Saree Draping Editorial */
export function SareeDrapingTraining() {
  const topics = [
    "Hanger folding",
    "Box folding",
    "Semi folding",
    "Single pleat folding",
    "Bubble pleats",
    "Folding with and without measurements",
    "Tips, tricks and drape customisation",
  ]

  return (
    <section
      id="saree-draping"
      className="relative overflow-hidden bg-[#F1EEE6] px-5 py-14 text-[#252C29] sm:px-8 sm:py-20 lg:py-24"
    >
      <span aria-hidden="true" className="pointer-events-none absolute left-6 top-7 font-serif text-4xl text-[#252C29] sm:left-10 sm:top-10">✦</span>
      <span aria-hidden="true" className="pointer-events-none absolute right-6 top-7 font-serif text-4xl text-[#252C29] sm:right-10 sm:top-10">✦</span>

      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-[#252C29]/20 pb-4 text-[9px] font-medium uppercase tracking-[0.2em] text-[#252C29]/75 sm:text-[11px]">
          <span>Royal Beauty Academy</span>
          <span className="hidden sm:block">Tradition · Technique · Artistry</span>
          <span>Learn the craft</span>
        </div>

        <div className="relative mx-auto mt-12 max-w-[900px] sm:mt-16">
          <div className="relative z-20 px-1 sm:px-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#252C29]/75 sm:text-xs">
              The art of saree
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="whitespace-nowrap font-serif font-bold uppercase leading-[0.78] tracking-[-0.075em] text-[#246B68]"
              style={{ fontSize: "clamp(3.8rem, 13.5vw, 9.5rem)" }}
            >
              DRAPING
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto -mt-2 aspect-[4/5] w-full max-w-[760px] overflow-hidden bg-[#D8D3C8] sm:-mt-5 sm:aspect-[5/6]"
          >
            <Image
              src={assetPath("/saree-draping-editorial.jpg")}
              alt="Woman carefully displaying and arranging the flowing folds of a traditional saree"
              fill
              priority={false}
              sizes="(max-width: 640px) 100vw, 760px"
              className="object-cover object-center"
            />
          </motion.div>

          <div className="mx-auto mt-8 grid max-w-[760px] gap-6 sm:mt-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-serif text-2xl leading-tight text-[#252C29] sm:text-3xl">
                Every fold tells a story.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#252C29]/75 sm:text-base">
                Learn the techniques behind graceful saree draping and pre-pleating through practical, step-by-step training.
              </p>
            </div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#252C29]/60 sm:text-right">
              Learn · Practise · Perfect
            </p>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-6xl border-t border-[#252C29]/25 pt-8 sm:mt-20 sm:pt-10">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#246B68]">
                Inside the class
              </p>
              <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight text-[#252C29] sm:text-4xl">
                Techniques you will learn.
              </h3>
            </div>
            <div className="grid gap-x-10 sm:grid-cols-2">
              {topics.map((topic, index) => (
                <motion.div
                  key={topic}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.045 }}
                  className="flex items-start gap-4 border-t border-[#252C29]/20 py-4"
                >
                  <span className="pt-0.5 text-[10px] tabular-nums text-[#246B68]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-[#252C29]/85">{topic}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#252C29]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-xs leading-relaxed text-[#252C29]/65">
              Interested in learning? Contact the academy for class format, syllabus and enrolment details.
            </p>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like details about Saree Draping and Pre-Pleating training, including the syllabus, class format and enrolment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 border-b border-[#246B68] pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#246B68] transition-colors hover:text-[#173F3D]"
            >
              Enquire about training <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[9px] tracking-wide text-[#252C29]/45">
          Editorial photograph by Sunannya Das · Pexels
        </p>
      </div>
    </section>
  )
}
/* 13. Service Gallery - illustrative images, not claimed client results */
export function ProofOfWorkGallery() {
  const galleryItems = [
    { src: "/salon-services/hair-styling.jpg", alt: "Long layered hair styling", label: "Hair styling" },
    { src: "/salon-services/makeup.jpg", alt: "Bridal makeup and professional makeup look", label: "Makeup" },
    { src: "/salon-services/skin-facial-care.jpg", alt: "Skincare and facial care", label: "Skin and facial care" },
    { src: "/salon-services/bridal-occasion.jpg", alt: "Bridal styling and occasion makeup", label: "Bridal and occasion" },
  ]

  return (
    <section id="gallery" className="scroll-mt-24 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Service gallery"
          title="A closer look at beauty and care."
          description="A visual guide to the kinds of beauty services available at the studio."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <Image
                  src={assetPath(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 font-serif text-base sm:text-lg">{item.label}</figcaption>
            </motion.figure>
          ))}
        </div>
</div>
    </section>
  )
}
/* 14. Customer & Student Testimonials */
export function CustomerStudentTestimonials() {
  const steps = [
    { title: "Tell us what you need", detail: "Share the salon service or learning goal you have in mind." },
    { title: "Discuss the details", detail: "Confirm availability, course format, timings and any costs before making a decision." },
    { title: "Choose your next step", detail: "Proceed once the service or programme details are clear." },
  ]
  return (
    <section className="bg-secondary/55 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Before you contact us" title="A clear conversation comes first." description="Get the details you need before booking a service or choosing a learning programme." />
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => <div key={step.title} className="border-t border-border pt-6"><span className="block h-px w-8 bg-primary mb-6" aria-hidden="true" /><h3 className="font-serif text-2xl">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.detail}</p></div>)}
        </div>
      </div>
    </section>
  )
}
/* 15. Frequently Asked Questions */
export function RoyalBeautyFaq() {
  const groups = [
    { title: "Salon & bookings", items: [
      { question: "How do I book a salon service?", answer: "Send an enquiry through WhatsApp with the service you are interested in. The team can confirm availability and appointment timing." },
      { question: "Can I confirm the service and price before booking?", answer: "Contact Royal Beauty to discuss the service, current pricing and appointment details before confirming." },
    ] },
    { title: "Saree pre-pleating class", items: [
      { question: "What is included in the online class?", answer: "The advertised learning includes recorded HD lessons, a bonus draping video, learning materials, notes, tips, business knowledge and a certificate after successful completion." },
      { question: "What techniques are covered?", answer: "Topics include hanger, box, semi and single-pleat folding, bubble pleats, folding with or without measurements, tips and drape customisation." },
    ] },
    { title: "Professional beautician course", items: [
      { question: "What batch options and accommodation are available?", answer: "Morning, afternoon and evening batches are advertised, along with PG accommodation availability. Confirm current slots and whether accommodation charges are separate." },
      { question: "What should I confirm before enrolling?", answer: "Ask for the written syllabus, course duration, practical-training format, next batch date, certification details and any additional charges." },
    ] },
  ]
  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Frequently asked questions" title="A few useful answers." description="Choose a topic to find the information you need." />
        <div className="space-y-8">
          {groups.map((group) => <div key={group.title}><h3 className="font-serif text-2xl mb-3">{group.title}</h3><div className="border-t border-border">{group.items.map((faq) => <details key={faq.question} className="group border-b border-border"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left"><span className="font-serif text-lg sm:text-xl">{faq.question}</span><span className="text-xl text-primary-contrast transition-transform duration-300 group-open:rotate-45">+</span></summary><p className="max-w-3xl pb-5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p></details>)}</div></div>)}
        </div>
      </div>
    </section>
  )
}
/* 16. Final Conversion - Book Appointment / Join Academy */
export function FinalConversionSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-foreground px-6 lg:px-8 py-20 lg:py-28 text-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_0.85fr] gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-xs tracking-[0.1em]  text-primary">Begin your next step</span>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              Your beauty journey starts with a conversation.
            </h2>
            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-background/65">
              Contact Royal Beauty for salon appointments, academy admissions, course details or workshop availability.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-xs tracking-wide text-background/70">
              <a href="tel:+916362253633" className="inline-flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4" /> 63622 53633
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                <ArrowUpRight className="h-4 w-4" /> @royal_academy_07
              </a>
            </div>
          </div>
          <div className="grid gap-4">
            <a
              href={whatsapp("Hello Royal Beauty, I would like to book a salon appointment. Please share available timings and service details.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 bg-background px-6 sm:px-8 py-7 text-foreground transition-colors hover:bg-secondary"
            >
              <span>
                <span className="block text-xs tracking-[0.2em]  text-primary">Salon services</span>
                <span className="mt-2 block font-serif text-2xl">Book an appointment</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like to enquire about course admissions, fees, syllabus and upcoming batches.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 border border-background/40 px-6 sm:px-8 py-7 text-background transition-colors hover:border-primary hover:text-primary"
            >
              <span>
                <span className="block text-xs tracking-[0.2em]  text-background/55">Academy admissions</span>
                <span className="mt-2 block font-serif text-2xl">Join the academy</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
        <div className="mt-16 border-t border-background/20 pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs tracking-[0.1em]  text-background/50">Royal Beauty Salon & Academy</span>
          <a
            href={whatsapp("Hello Royal Beauty, I have a general enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em]  text-background/75 hover:text-primary"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp the team
          </a>
        </div>
      </div>
    </section>
  )
}




