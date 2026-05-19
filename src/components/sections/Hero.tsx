"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Phone, Calendar, Star, ShieldCheck, CheckCircle, Flame, Snowflake } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden py-20 lg:py-32 bg-primary">
      {/* Background Image & Decorative Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt="Premium Westminster Home Comfort"
          className="w-full h-full object-cover opacity-35"
        />
        {/* Sleek Gradient Overlay - Cool Teal & Warm Orange accents */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        
        {/* Subtle Decorative Ambient Circles */}
        <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-[250px] h-[250px] bg-accent/15 rounded-full blur-[80px] pointer-events-none" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8">
            {/* Trust badge / Rating header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md"
            >
              <span className="flex items-center gap-1 text-[11px] font-bold text-accent uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 fill-current" /> Heating
              </span>
              <span className="text-white/30 text-xs">|</span>
              <span className="flex items-center gap-1 text-[11px] font-bold text-secondary uppercase tracking-wider">
                <Snowflake className="w-3.5 h-3.5" /> Cooling
              </span>
              <span className="text-white/30 text-xs">|</span>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-white">5.0 Star Rated</span>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Core Message */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight"
              >
                Honest Heating & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-teal-300">
                  Cooling Excellence
                </span> <br />
                in Westminster, CO
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-slate-300 font-medium max-w-xl leading-relaxed"
              >
                No corporate coldness. Just certified local experts providing reliable repairs, high-efficiency system installs, and transparent pricing.
              </motion.p>
            </div>

            {/* Emergency Banner Alert */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-3 bg-accent/15 border-l-4 border-accent p-3.5 rounded-r-xl max-w-md"
            >
              <div className="p-1 rounded-full bg-accent text-white animate-pulse">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-accent uppercase tracking-wider">Emergency Service Alert</span>
                <span className="text-sm font-semibold text-white">Furnace or AC broken down? Call now for fast dispatch!</span>
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md sm:max-w-none"
            >
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold text-md rounded-xl py-4 shadow-xl hover:-translate-y-0.5 transition-transform">
                <Link href="/contact" className="flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" /> Schedule Service
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 text-[#0D8E82] hover:bg-white/10 hover:text-white font-bold text-md rounded-xl py-4">
                <a href="tel:7206375157" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5 text-secondary" /> Call (720) 637-5157
                </a>
              </Button>
            </motion.div>

            {/* Trust Points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-6 pt-4 text-xs font-bold uppercase tracking-wider text-slate-400"
            >
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-secondary" /> Locally Owned
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" /> Upfront Estimates
              </span>
              <span className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-secondary" /> NATE Certified
              </span>
            </motion.div>
          </div>

          {/* Hero Right Visual Column - Lead Form Card */}
          <div className="lg:col-span-5 relative w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border-t-4 border-secondary space-y-6 w-full max-w-md mx-auto"
            >
              <div>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-primary mb-1">
                  Book a Technician
                </h3>
                <p className="text-xs text-muted-foreground">
                  Complete the form below. Our dispatcher will contact you within minutes!
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  alert("Thank you! Your request has been submitted. A dispatcher will contact you shortly.")
                }}
                className="space-y-4 text-left"
              >
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Smith"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium"
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. (720) 555-0199"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Service Type
                    </label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium cursor-pointer">
                      <option>AC Repair</option>
                      <option>AC Installation</option>
                      <option>Furnace Repair</option>
                      <option>Furnace Installation</option>
                      <option>Heat Pump Services</option>
                      <option>Seasonal Maintenance</option>
                      <option>Other Service</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Preferred Day
                    </label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium cursor-pointer">
                      <option>As soon as possible</option>
                      <option>Today</option>
                      <option>Tomorrow</option>
                      <option>Later this week</option>
                    </select>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl py-3 mt-2 shadow-lg flex items-center justify-center gap-2 group transition-all">
                  <Calendar className="w-4 h-4" /> Request Appointment
                </Button>
              </form>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-secondary" /> Safe & Insured
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-current" /> 5-Star Reviews
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}

// Inline clock component since Lucide might import Clock under standard icons
function Clock({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  )
}
