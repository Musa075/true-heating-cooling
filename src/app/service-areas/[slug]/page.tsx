import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ShieldCheck, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { serviceAreas } from "@/data/services"
import StickyBookingForm from "@/components/sections/StickyBookingForm"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return serviceAreas.map((area) => ({
    slug: area.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const area = serviceAreas.find((a) => a.slug === resolvedParams.slug)
  if (!area) {
    return {
      title: "Service Area Not Found",
    }
  }

  return {
    title: `Premium HVAC Services in ${area.name}, CO | True Heating & Cooling`,
    description: `Need AC repairs or furnace installs in ${area.name}, Colorado? Contact True Heating & Cooling for flat-rate pricing, certified local techs, and 24/7 emergency dispatch.`,
  }
}

export default async function ServiceAreaPage({ params }: PageProps) {
  const resolvedParams = await params
  const area = serviceAreas.find((a) => a.slug === resolvedParams.slug)

  if (!area) {
    notFound()
  }

  // Location FAQs
  const locationFaqs = [
    {
      q: `Do you charge extra for HVAC service calls to ${area.name}?`,
      a: `No! True Heating & Cooling uses flat-rate transparent pricing. We do not inflate travel fees or apply mystery surcharges based on your zip code. You receive the exact same high-quality service and honest pricing whether you reside in the heart of Westminster or in ${area.name}.`
    },
    {
      q: `How quickly can you dispatch a technician to ${area.name}?`,
      a: `We provide same-day dispatches for heating and air conditioning emergencies. Because our trucks regularly travel along I-25, US-36, and local avenues, we can typically have a certified technician at your door in ${area.name} within hours of your call.`
    },
    {
      q: `Are your technicians licensed to pull municipal permits in ${area.name}?`,
      a: "Absolutely. We are fully licensed, bonded, and insured state-wide. We handle the entire permitting, code compliance, and inspection process with your local city building department for any new furnace or AC installation."
    }
  ]

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Service Area Banner Hero */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/service_areas_hero.png"
            alt={`${area.name} Home Comfort`}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/service-areas" className="hover:text-white transition-colors">
              Service Areas
            </Link>
            <span>/</span>
            <span className="text-secondary">{area.name}</span>
          </nav>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            HVAC Installation & Repair in {area.name}, CO
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            {"Westminster's trusted home comfort experts, extending honest pricing and certified cooling & heating services to our neighbors in " + area.name + "."}
          </p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Details, Features, Benefits, FAQs */}
          <div className="lg:col-span-8 text-left space-y-12">
            
            {/* Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
              <h2 className="font-heading font-extrabold text-2xl text-primary">
                Local HVAC Experts Serving {area.name}
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                {area.description} At True Heating & Cooling, we serve {area.name} homeowners with the same integrity and high-caliber workmanship that built our reputation in Westminster. We understand the specific climate demands of Runnels and Adams County, ensuring your heating and cooling equipment withstands high summer temperatures and freezing winter storms.
              </p>
              <p className="text-slate-500 leading-relaxed text-sm">
                From emergency furnace diagnostics in the dead of winter to installing state-of-the-art high-efficiency central air conditioners, our NATE-certified crew has the training and tools to do the job right the first time. We stand behind every repair and install with our robust family satisfaction guarantee.
              </p>
            </div>

            {/* Why picking True in this area */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
              <h2 className="font-heading font-extrabold text-2xl text-primary">
                Our Guarantee to {area.name} Residents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="block font-bold text-sm text-primary">State-Licensed and Insured</span>
                    <span className="block text-xs text-slate-400">Complete municipal code compliance & safety</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="block font-bold text-sm text-primary">Flat-Rate Diagnostic Fee</span>
                    <span className="block text-xs text-slate-400">No surprises, no mystery dispatch rates</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="block font-bold text-sm text-primary">Local Techs on Standby</span>
                    <span className="block text-xs text-slate-400">Familiar with local roads and building codes</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div className="text-left">
                    <span className="block font-bold text-sm text-primary">Guaranteed Workmanship</span>
                    <span className="block text-xs text-slate-400">{"If you're not satisfied, we will make it right"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Location FAQs */}
            <div className="space-y-6 text-left">
              <h2 className="font-heading font-extrabold text-2xl text-primary pl-2">
                Frequently Asked Questions for {area.name}
              </h2>
              <Accordion className="w-full">
                {locationFaqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`loc-faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Back button */}
            <div className="pt-4">
              <Button asChild variant="ghost" className="text-slate-500 hover:text-primary">
                <Link href="/" className="flex items-center gap-1">
                  <ArrowLeft className="w-4 h-4" /> Back to Homepage
                </Link>
              </Button>
            </div>

          </div>

          {/* Right Column: Sticky form and trust cards */}
          <div className="lg:col-span-4 space-y-8">
            
            <StickyBookingForm
              title="Request Service"
              subtitle={`Fast HVAC scheduling in ${area.name}, CO.`}
              placeholderText={`e.g. Furnace repair or AC installation estimate in ${area.name}...`}
              urgencyText={`Is your system completely broken down in ${area.name}? Skip forms and call immediately.`}
              areaName={area.name}
            />

          </div>

        </div>
      </div>
    </div>
  )
}
