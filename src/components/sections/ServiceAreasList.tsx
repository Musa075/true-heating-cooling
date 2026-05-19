"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { MapPin, ArrowRight } from "lucide-react"
import { serviceAreas } from "@/data/services"

export default function ServiceAreasList() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative layout */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
            Our Territory
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
            HVAC Service Areas Around Westminster
          </h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Need a furnace repair or AC install? We provide speedy response times to homes and light commercial facilities across Runnels and Adams County.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceAreas.map((area, index) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-secondary shadow-xs group-hover:bg-secondary group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left space-y-1">
                  <h3 className="font-heading font-extrabold text-lg text-primary">
                    {area.name}, CO
                  </h3>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-50">
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="text-xs font-extrabold text-secondary hover:text-secondary/80 flex items-center gap-1 group/link"
                >
                  View Page <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
