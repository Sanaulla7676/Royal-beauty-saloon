import { Navigation } from "@/components/navigation"
import { ScrollSectionReveal } from "@/components/scroll-section-reveal"
import { HeroSection } from "@/components/hero-section"
import { CollectionGrid } from "@/components/collection-grid"
import { SalonServiceMenu } from "@/components/salon-service-menu"
import { SpecialPackages } from "@/components/special-packages"
import { BeauticianFeatureSection } from "@/components/beautician-feature-section"
import { HeritageSection } from "@/components/heritage-section"
import { PremiumFooter } from "@/components/premium-footer"
import { SareeWorkshopDetails } from "@/components/saree-workshop-details"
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
      <ScrollSectionReveal><CollectionGrid /></ScrollSectionReveal>
      <ScrollSectionReveal><BeauticianFeatureSection /></ScrollSectionReveal>
      <ScrollSectionReveal><SareeDrapingTraining /></ScrollSectionReveal>
      <ScrollSectionReveal><SareeWorkshopDetails /></ScrollSectionReveal>
      <ScrollSectionReveal><SalonServiceMenu /></ScrollSectionReveal>
      <ScrollSectionReveal><SpecialPackages /></ScrollSectionReveal>
      <div className="apple-lower-site">
        <ScrollSectionReveal><HeritageSection /></ScrollSectionReveal>
        <ScrollSectionReveal><TrustCredibilityStrip /></ScrollSectionReveal>
        <ScrollSectionReveal><CustomerProblemsSolutions /></ScrollSectionReveal>
        <ScrollSectionReveal><AcademyCourseIntroduction /></ScrollSectionReveal>
        <ScrollSectionReveal><BeauticianCourseRoadmap /></ScrollSectionReveal>
        <ScrollSectionReveal><ComplimentaryCourseBenefits /></ScrollSectionReveal>
        <ScrollSectionReveal><SundayWorkshops /></ScrollSectionReveal>
        <ScrollSectionReveal><ProofOfWorkGallery /></ScrollSectionReveal>
        <ScrollSectionReveal><CustomerStudentTestimonials /></ScrollSectionReveal>
        <ScrollSectionReveal><RoyalBeautyFaq /></ScrollSectionReveal>
        <ScrollSectionReveal><FinalConversionSection /></ScrollSectionReveal>
        <ScrollSectionReveal><PremiumFooter /></ScrollSectionReveal>
      </div>
    </main>
  )
}
