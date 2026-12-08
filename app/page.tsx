import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CollectionGrid } from "@/components/collection-grid"
import { SalonServiceMenu } from "@/components/salon-service-menu"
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
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CollectionGrid />
      <SalonServiceMenu />
      <HeritageSection />

      <TrustCredibilityStrip />
      <CustomerProblemsSolutions />
      <AcademyCourseIntroduction />
      <BeauticianCourseRoadmap />
      <ComplimentaryCourseBenefits />
      <SundayWorkshops />
      <SareeDrapingTraining />
      <ProofOfWorkGallery />
      <CustomerStudentTestimonials />
      <RoyalBeautyFaq />
      <FinalConversionSection />

      <PremiumFooter />
    </main>
  )
}
