import type { Metadata } from "next"
import Link from "next/link"
import ServicesGrid from "@/components/sections/ServicesGrid"

export const metadata: Metadata = {
  title: "Professional HVAC Services | True Heating & Cooling Westminster",
  description: "Browse our complete catalog of certified heating, air conditioning, air quality, and maintenance services in Westminster and north Denver metro.",
}

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/services_hero.png"
            alt="All HVAC Services"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-secondary">Services</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Our HVAC Services
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            NATE-certified residential & light commercial heating, ventilation, and air conditioning options.
          </p>
        </div>
      </div>

      <ServicesGrid />
    </div>
  )
}
