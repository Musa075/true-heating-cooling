import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { services } from "@/data/services"
import StickyBookingForm from "@/components/sections/StickyBookingForm"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return services.map((svc) => ({
    slug: svc.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const service = services.find((s) => s.slug === resolvedParams.slug)
  if (!service) {
    return {
      title: "Service Not Found",
    }
  }

  return {
    title: `${service.title} in Westminster, CO | True Heating & Cooling`,
    description: service.description || `Expert ${service.title} services in Westminster and north Denver. Upfront flat-rate pricing and licensed local technicians.`,
  }
}

export default async function ServicePage({ params }: PageProps) {
  const resolvedParams = await params
  const service = services.find((s) => s.slug === resolvedParams.slug)

  if (!service) {
    notFound()
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Service Banner Hero */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover opacity-25"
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
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-secondary">{service.title}</span>
          </nav>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            {service.title} Services in Westminster
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Details, Features, benefits, FAQs */}
          <div className="lg:col-span-8 text-left space-y-12">
            
            {/* Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
              <h2 className="font-heading font-extrabold text-2xl text-primary">
                Service Overview
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                {service.longDescription}
              </p>
            </div>

            {/* Features Checklist */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
              <h2 className="font-heading font-extrabold text-2xl text-primary">
                What Our Service Includes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600 font-semibold leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
              <h2 className="font-heading font-extrabold text-2xl text-primary">
                Why Choose Us for {service.title}
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-2" />
                    <span className="text-sm text-slate-600 font-semibold leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dynamic FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="space-y-6 text-left">
                <h2 className="font-heading font-extrabold text-2xl text-primary pl-2">
                  Frequently Asked Questions
                </h2>
                <Accordion className="w-full">
                  {service.faqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`svc-faq-${idx}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}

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
              title={`Book ${service.title}`}
              subtitle="Upfront flat rates. No corporate sales pitches."
              placeholderText={`e.g. Need to book a service technician for ${service.title}...`}
              urgencyText="Is your heater or cooling system dead right now? Skip the form and call immediately."
              areaName="Westminster"
            />

          </div>

        </div>
      </div>
    </div>
  )
}
