"use client"

import Link from "next/link"
import { DollarSign, ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FinancingPromo() {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 relative shadow-2xl text-white">
          {/* Ambient background glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Column: Promotion Pitch */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent bg-accent/20 px-3.5 py-1.5 rounded-full">
                Financing Available
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Get Your New HVAC System Today, Pay Over Time
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
                A broken heater or air conditioner is a major unexpected cost. We offer flexible, low-monthly financing options to help keep your home safe and comfortable without stressing your budget.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-secondary shrink-0">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">Low Monthly Payments</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-accent shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">Quick Online Approvals</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-accent shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">Zero Upfront Collateral</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-secondary shrink-0">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">No Prepayment Penalties</span>
                </div>
              </div>
            </div>

            {/* Right Column: CTA Card */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-white text-primary rounded-2xl p-6 sm:p-8 shadow-xl space-y-6 text-left border border-slate-100">
                <div>
                  <h3 className="font-heading font-extrabold text-xl text-primary mb-1">
                    Check Your Options
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Safe, secure, and has zero impact on your credit score to check pre-approval.
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100 text-xs">
                  <p className="font-bold text-primary flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Promo: 0% APR Options Available
                  </p>
                  <p className="text-muted-foreground font-medium">
                    Ask our dispatcher or technician during your appointment about qualified plans for your HVAC upgrade.
                  </p>
                </div>

                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl py-3.5 shadow-md flex justify-center items-center gap-2 group cursor-pointer">
                    <Link href="/financing">
                      Explore Financing <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full border-slate-200 text-primary font-bold rounded-xl py-3.5">
                    <a href="tel:7206375157">Call Financing Expert</a>
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
