"use client"

import Link from "next/link"
import { Check, Star, Sparkles, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function MembershipPromo() {
  const perks = [
    "Two Seasonal Tune-ups (Spring AC, Fall Heating)",
    "15% Discount on all HVAC Repairs and Parts",
    "Priority Scheduling – Skip the queue during peak seasons",
    "No Diagnostic Fees with any authorized repair",
    "Biannual Safety Checks (Carbon Monoxide and gas lines)",
    "Lower Energy Bills by keeping systems clean and efficient"
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative layout */}
      <div className="absolute top-12 right-12 w-24 h-24 bg-secondary/5 rounded-full blur-xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-8 sm:p-12 lg:p-16 relative shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visual Membership Card */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="bg-primary text-white rounded-2xl p-8 shadow-xl border-t-4 border-secondary space-y-6 relative overflow-hidden">
                {/* Accent design badge */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-xl pointer-events-none" />
                
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-secondary">
                    <Sparkles className="w-3 h-3 text-secondary" /> Home Comfort Club
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl tracking-tight text-white pt-2">
                    Maintenance Membership
                  </h3>
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    Preventative Comfort Protection
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">$19</span>
                    <span className="text-slate-400 text-xs font-medium">/ month</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed font-semibold">
                    Protect your expensive HVAC systems, satisfy factory parts warranties, and enjoy priority dispatcher routing.
                  </p>
                </div>

                <div className="pt-4">
                  <Button asChild size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl py-3.5 shadow-md">
                    <Link href="/maintenance-plans">Join Comfort Club</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Key Details */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
                Maintenance Plans
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
                Breathe Easy with Annual Comfort Protection
              </h2>
              <p className="text-lg text-slate-500 font-medium leading-relaxed">
                The leading cause of emergency HVAC breakdowns is simple lack of maintenance. Our Comfort Club membership keeps your furnace and air conditioner tuned, verified, and running at top efficiency.
              </p>

              {/* Perks List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/60">
                {perks.map((perk, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="p-1 rounded-full bg-secondary/10 text-secondary shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-secondary stroke-[3]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-600 leading-relaxed">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
