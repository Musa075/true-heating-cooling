import type { Metadata } from "next"
import Link from "next/link"
import ServiceAreasList from "@/components/sections/ServiceAreasList"

export const metadata: Metadata = {
  title: "HVAC Service Areas | True Heating & Cooling Westminster",
  description: "Check our local HVAC coverage area across Westminster, Broomfield, Thornton, Arvada, Denver, and surrounding Adams County suburbs.",
}

export default function ServiceAreasPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/service_areas_hero.png"
            alt="All Service Areas"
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
            <span className="text-secondary">Service Areas</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Our Service Areas
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            Proudly keeping Westminster and the North Denver suburbs comfortable, safe, and efficient.
          </p>
        </div>
      </div>

      <ServiceAreasList />
    </div>
  )
}
