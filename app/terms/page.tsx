import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"

export const metadata: Metadata = {
  title: "Terms of Use | Royal Beauty",
  openGraph:{title:"Terms of Use",description:"Review Royal Beauty?s terms for salon appointments, academy enquiries, course fees, third-party links and use of website images.",url:"/pallkhi/terms/"},twitter:{title:"Terms of Use",description:"Review Royal Beauty?s terms for salon appointments, academy enquiries, course fees, third-party links and use of website images."},
  description: "Review Royal Beauty?s terms for salon appointments, academy enquiries, course fees, third-party links and use of website images.",
  alternates: { canonical: "/pallkhi/terms/" },
}

export default function TermsOfUsePage() {
  return (
    <main className="rb-legal-page min-h-screen">
      <Navigation />
      <section className="px-6 lg:px-8 pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <span className="text-[10px] tracking-[0.3em] uppercase text-primary-contrast">Royal Beauty Salon & Academy</span>
          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl">Terms of Use</h1>
          <p className="mt-5 text-sm text-muted-foreground">Last updated: 3 December 2026</p>

          <div className="mt-12 space-y-8 text-sm sm:text-base leading-relaxed text-muted-foreground">
            <div>
              <h2 className="font-serif text-2xl text-foreground">Website information</h2>
              <p className="mt-3">This website shares general information about Royal Beauty salon services and academy programmes. Course fees and inclusions reflect the information currently advertised and should be reconfirmed with the academy before enrolment. An enquiry message is not a confirmed appointment or course admission.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Course details</h2>
              <p className="mt-3">The online Saree Pre-Pleating Master Class is advertised at ₹499. A separate one-day offline Professional Saree Pre-Pleating & Box Folding Class is advertised at ₹1,499 in Kengeri, Bengaluru; the next session date must be confirmed with the academy. The Professional Beautician Course is advertised at ₹29,999, with morning, afternoon and evening batch options, PG accommodation availability and a complimentary saree draping course. The professional course duration, full syllabus, certification terms and whether accommodation is included in the fee must be confirmed directly with the academy.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Appointments and external links</h2>
              <p className="mt-3">Salon service availability, appointment timing and any applicable charges are confirmed directly by Royal Beauty. WhatsApp, Instagram and telephone links open services operated by external providers and are subject to their own terms.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Images and content</h2>
              <p className="mt-3">Some images on this website are illustrative examples of beauty services and training themes. They are not a promise of a particular result or a representation of completed Royal Beauty client work unless explicitly identified as such.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Contact</h2>
              <p className="mt-3">For current service, admission, fee or appointment information, contact Royal Beauty through the telephone and WhatsApp links displayed on this website.</p>
            </div>
          </div>
        </div>
      </section>
      <PremiumFooter />
    </main>
  )
}