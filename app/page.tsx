import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CollectionGrid } from "@/components/collection-grid"
import { SalonServiceMenu } from "@/components/salon-service-menu"
import { BeauticianFeatureSection } from "@/components/beautician-feature-section"
import { HeritageSection } from "@/components/heritage-section"
import { PremiumFooter } from "@/components/premium-footer"
import {
  TrustCredibilityStrip,
  CustomerProblemsSolutions,
  AcademyCourseIntroduction,
  BeauticianCourseRoadmap,
  ComplimentaryCourseBenefits,
  SundayWorkshops,
  SareeDrapingTraining,
  ProofOfWorkGallery,
  CustomerStudentTestimonials,
  RoyalBeautyFaq,
  FinalConversionSection,
} from "@/components/new-homepage-sections"

export default function Home() {
  return (
    <main className="relative isolate min-h-screen bg-background">
      <Navigation />
      <HeroSection />

      <div className="relative z-10 bg-background">
        <CollectionGrid />
      </div>
      <div className="relative z-10 bg-background">
        <BeauticianFeatureSection />
      </div>
      <div className="relative z-10 bg-background">
        <SareeDrapingTraining />
      </div>
      <div className="relative z-10 bg-background">
        <SalonServiceMenu />
      </div>
      <div className="relative z-10 bg-background">
        <HeritageSection />
      </div>

      <div className="relative z-10 bg-background">
        <TrustCredibilityStrip />
      </div>
      <div className="relative z-10 bg-background">
        <CustomerProblemsSolutions />
      </div>
      <div className="relative z-10 bg-background">
        <AcademyCourseIntroduction />
      </div>
      <div className="relative z-10 bg-background">
        <BeauticianCourseRoadmap />
      </div>
      <div className="relative z-10 bg-background">
        <ComplimentaryCourseBenefits />
      </div>
      <div className="relative z-10 bg-background">
        <SundayWorkshops />
      </div>
      <div className="relative z-10 bg-background">
        <ProofOfWorkGallery />
      </div>
      <div className="relative z-10 bg-background">
        <CustomerStudentTestimonials />
      </div>
      <div className="relative z-10 bg-background">
        <RoyalBeautyFaq />
      </div>
      <div className="relative z-10 bg-background">
        <FinalConversionSection />
      </div>

      <div className="relative z-10 bg-background">
        <PremiumFooter />
      </div>
    </main>
  )
}
