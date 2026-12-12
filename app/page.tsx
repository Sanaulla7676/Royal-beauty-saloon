import { Navigation } from "@/components/navigation"
import { ScrollSectionReveal } from "@/components/scroll-section-reveal"
import { HeroSection } from "@/components/hero-section"
import { CollectionGrid } from "@/components/collection-grid"
import { SalonServiceMenu } from "@/components/salon-service-menu"
import { SpecialPackages } from "@/components/special-packages"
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
    <main className="rb-home-page relative isolate min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ScrollSectionReveal variant="rise"><CollectionGrid /></ScrollSectionReveal>
      <ScrollSectionReveal variant="left"><BeauticianFeatureSection /></ScrollSectionReveal>
      <SareeDrapingTraining />
      <ScrollSectionReveal variant="fade" className="rb-salon-mobile-reveal"><SalonServiceMenu /></ScrollSectionReveal>
      <ScrollSectionReveal variant="scale"><SpecialPackages /></ScrollSectionReveal>
      <div className="apple-lower-site">
        <ScrollSectionReveal variant="right"><HeritageSection /></ScrollSectionReveal>
        <ScrollSectionReveal variant="fade"><TrustCredibilityStrip /></ScrollSectionReveal>
        <ScrollSectionReveal variant="left"><CustomerProblemsSolutions /></ScrollSectionReveal>
        <ScrollSectionReveal variant="rise"><AcademyCourseIntroduction /></ScrollSectionReveal>
        <ScrollSectionReveal variant="scale"><BeauticianCourseRoadmap /></ScrollSectionReveal>
        <ScrollSectionReveal variant="fade"><ComplimentaryCourseBenefits /></ScrollSectionReveal>
        <ScrollSectionReveal variant="right"><SundayWorkshops /></ScrollSectionReveal>
        <ScrollSectionReveal variant="rise"><ProofOfWorkGallery /></ScrollSectionReveal>
        <ScrollSectionReveal variant="left"><CustomerStudentTestimonials /></ScrollSectionReveal>
        <ScrollSectionReveal variant="fade"><RoyalBeautyFaq /></ScrollSectionReveal>
        <ScrollSectionReveal variant="scale"><FinalConversionSection /></ScrollSectionReveal>
        <ScrollSectionReveal variant="fade"><PremiumFooter /></ScrollSectionReveal>
      </div>
    </main>
  )
}
