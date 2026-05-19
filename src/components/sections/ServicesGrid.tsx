"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Snowflake, 
  Flame, 
  Settings, 
  Zap, 
  Wind, 
  Cpu, 
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  Hammer
} from "lucide-react"
import { services } from "@/data/services"
import { Button } from "@/components/ui/button"

export default function ServicesGrid() {
  
  // Helper to map slugs to specific icons
  const getIcon = (slug: string) => {
    switch (slug) {
      case "ac-repair":
        return <Snowflake className="w-6 h-6 text-secondary" />
      case "ac-installation":
        return <TrendingUp className="w-6 h-6 text-secondary" />
      case "furnace-repair":
        return <Flame className="w-6 h-6 text-accent" />
      case "furnace-installation":
        return <Hammer className="w-6 h-6 text-accent" />
      case "heat-pumps":
        return <Zap className="w-6 h-6 text-secondary" />
      case "indoor-air-quality":
        return <Wind className="w-6 h-6 text-teal-600" />
      case "hvac-maintenance":
        return <Settings className="w-6 h-6 text-slate-500" />
      case "thermostat-installation":
        return <Cpu className="w-6 h-6 text-slate-600" />
      case "emergency-hvac":
        return <AlertOctagon className="w-6 h-6 text-accent animate-pulse" />
      default:
        return <Settings className="w-6 h-6 text-slate-600" />
    }
  }

  // Helper to give cards a unique border color accent
  const getAccentClass = (slug: string) => {
    if (slug.includes("ac") || slug === "heat-pumps") {
      return "border-t-4 border-t-secondary"
    }
    if (slug.includes("furnace") || slug === "emergency-hvac") {
      return "border-t-4 border-t-accent"
    }
    return "border-t-4 border-t-teal-500"
  }

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
            Our Expertise
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary">
            HVAC Services We Offer in Westminster
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed font-medium">
            From emergency repairs in the dead of winter to high-efficiency AC installations, we deliver comfort when it matters most.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, index) => (
            <motion.div
              key={svc.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${getAccentClass(svc.slug)}`}
            >
              <div className="space-y-5">
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs">
                  {getIcon(svc.slug)}
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-extrabold text-xl text-primary group-hover:text-secondary transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {svc.description}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 mt-6 border-t border-slate-50">
                <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-secondary hover:text-secondary/80 font-bold text-sm inline-flex items-center gap-1 group/btn cursor-pointer">
                  <Link href={`/services/${svc.slug}`}>
                    Learn More <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom promo CTA banner */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 font-medium mb-4">Not sure what service you need?</p>
          <Button asChild variant="secondary" className="bg-primary hover:bg-primary/95 text-white font-bold px-8 rounded-xl shadow-md">
            <Link href="/contact">Get Free Diagnostic Consultation</Link>
          </Button>
        </div>

      </div>
    </section>
  )
}
