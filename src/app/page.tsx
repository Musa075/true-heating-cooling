import Hero from "@/components/sections/Hero"
import TrustBar from "@/components/sections/TrustBar"
import ServicesGrid from "@/components/sections/ServicesGrid"
import AboutSection from "@/components/sections/AboutSection"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import ServiceAreasList from "@/components/sections/ServiceAreasList"
import Testimonials from "@/components/sections/Testimonials"
import FinancingPromo from "@/components/sections/FinancingPromo"
import MembershipPromo from "@/components/sections/MembershipPromo"
import FaqSection from "@/components/sections/FaqSection"
import FinalCtaForm from "@/components/sections/FinalCtaForm"

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutSection />
      <WhyChooseUs />
      <ServiceAreasList />
      <Testimonials />
      <FinancingPromo />
      <MembershipPromo />
      <FaqSection />
      <FinalCtaForm />
    </div>
  )
}
