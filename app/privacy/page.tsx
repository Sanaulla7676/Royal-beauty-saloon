import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"

export const metadata: Metadata = {
  title: "Privacy Policy | Royal Beauty",
  openGraph:{title:"Privacy Policy",description:"Learn what information Royal Beauty receives when you contact the salon or academy, how enquiries are handled and where to ask privacy questions.",url:"/pallkhi/privacy/"},twitter:{title:"Privacy Policy",description:"Learn what information Royal Beauty receives when you contact the salon or academy, how enquiries are handled and where to ask privacy questions."},
  description: "Learn what information Royal Beauty receives when you contact the salon or academy, how enquiries are handled and where to ask privacy questions.",
  alternates: { canonical: "/pallkhi/privacy/" },
}

export default function PrivacyPolicyPage() {
  return (
    <main className="rb-legal-page min-h-screen">
      <Navigation />
      <section className="px-6 lg:px-8 pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <span className="text-[10px] tracking-[0.3em] uppercase text-primary-contrast">Royal Beauty Salon & Academy</span>
          <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl">Privacy Policy</h1>
          <p className="mt-5 text-sm text-muted-foreground">Last updated: 3 December 2026</p>

          <div className="mt-12 space-y-8 text-sm sm:text-base leading-relaxed text-muted-foreground">
            <div>
              <h2 className="font-serif text-2xl text-foreground">Information you choose to share</h2>
              <p className="mt-3">This website provides information about Royal Beauty salon services and academy programmes. It does not contain a website booking form or an online payment form. When you contact Royal Beauty by telephone or WhatsApp, you may choose to share your name, contact details, appointment request or course enquiry so the team can respond.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">How enquiry information is used</h2>
              <p className="mt-3">Information you send directly to Royal Beauty is used to respond to your enquiry, discuss salon appointments, share course information and communicate about the request you made. Avoid sending payment card details, passwords or other sensitive information through an enquiry message.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">External services</h2>
              <p className="mt-3">Links on this website may open WhatsApp, Instagram or your telephone application. Those services are operated by their respective providers and have their own privacy policies and data practices. Royal Beauty does not control how those external services process information.</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-foreground">Questions about privacy</h2>
              <p className="mt-3">For a privacy-related question about an enquiry you have sent to Royal Beauty, contact the team through the verified WhatsApp or telephone links on this website.</p>
            </div>
          </div>
        </div>
      </section>
      <PremiumFooter />
    </main>
  )
}