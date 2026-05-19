import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Check, ShieldCheck, Heart, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Comfort Maintenance Memberships | True Heating & Cooling Westminster",
  description: "Join the Home Comfort Club maintenance plan. Protect your Westminster home with seasonal HVAC tune-ups, repair discounts, and priority dispatch.",
}

export default function MaintenancePlansPage() {
  const perks = [
    { title: "Biannual Tune-ups", desc: "Spring air conditioner optimization and Fall furnace safety checks ensure year-round operation." },
    { title: "15% Off Repairs", desc: "Save 15% on any necessary parts and labor for heating or cooling diagnostics and repairs." },
    { title: "Priority Dispatch", desc: "Skip the queue during peak summer heatwaves and freezing winter storms with guaranteed scheduling slots." },
    { title: "Zero Diagnostic Fees", desc: "Diagnostic fees are fully waived with any authorized system repair." },
    { title: "Warranty Protection", desc: "Satisfy strict HVAC manufacturer parts warranty guidelines requiring annual professional servicing." },
    { title: "Reduced Fuel Consumption", desc: "Well-maintained systems consume up to 20% less energy, keeping your utility bills low." }
  ]

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/maintenance_hero.png"
            alt="HVAC preventative maintenance"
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
            <span className="text-secondary">Maintenance Plans</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Home Comfort Club Membership
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            Preventative maintenance plans built to maximize HVAC efficiency, extend system lifespan, and lower utility bills.
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl text-left space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
              Prevent Outages Before They Happen
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Over 90% of emergency heating and cooling breakdowns are caused by simple dust buildup and lack of seasonal tune-ups. Our Home Comfort Club provides comprehensive care for your expensive home systems.
            </p>
            <p className="text-slate-500 leading-relaxed text-sm">
              {"We perform rigorous safety audits (verifying heat exchangers for carbon monoxide cracks, clearing condensate blockages, and testing gas pressures) to secure your family's health and comfort."}
            </p>
          </div>

          <div className="bg-primary text-white rounded-3xl p-8 shadow-xl border-t-4 border-secondary space-y-6 relative overflow-hidden text-left max-w-md mx-auto w-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-secondary">
              <Sparkles className="w-3 h-3" /> Comfort Club Membership
            </span>
            <h3 className="font-heading font-extrabold text-2xl text-white">
              Preventative Coverage
            </h3>
            
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">$19</span>
                <span className="text-slate-400 text-xs font-semibold">/ month</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                Comprehensive maintenance checkups twice a year, parts discounts, and priority dispatch queues.
              </p>
            </div>
            
            <Button asChild size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
              <Link href="/contact">Sign Up For Membership</Link>
            </Button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="space-y-6">
          <h3 className="font-heading font-extrabold text-2xl text-primary text-center">
            Membership Benefits
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            {perks.map((perk, i) => (
              <div key={i} className="flex gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-xs">
                <div className="p-1 rounded-full bg-secondary/15 text-secondary shrink-0 mt-0.5 w-6 h-6 flex items-center justify-center">
                  <Check className="w-4 h-4 text-secondary stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <span className="block font-heading font-extrabold text-base text-primary">{perk.title}</span>
                  <span className="block text-xs text-slate-500 font-semibold leading-relaxed">{perk.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dispatch Banner */}
        <div className="bg-primary text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-2 max-w-xl">
            <h4 className="font-heading font-extrabold text-xl">Protect Your HVAC Investment</h4>
            <p className="text-xs text-slate-300 font-semibold">
              Ready to schedule your seasonal checkup? Contact us or sign up for the Comfort Club today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
              <Link href="/contact">Join Club Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-[#EC6824] hover:bg-white/10 hover:text-white font-bold">
              <a href="tel:7206375157" className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" /> Call (720) 637-5157
              </a>
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}
