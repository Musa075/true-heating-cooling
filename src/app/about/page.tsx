import type { Metadata } from "next"
import Link from "next/link"
import { Phone, CheckCircle, Award, ShieldCheck, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us | True Heating & Cooling in Westminster, CO",
  description: "Learn about True Heating & Cooling, Westminster's premier locally owned and operated heating and air conditioning contractor. Meet our certified team.",
}

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/about_hero.png"
            alt="About True Heating & Cooling"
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
            <span className="text-secondary">About Us</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Our Story & Values
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            {"Westminster's home comfort family. Dedicated to honesty, flat-rate pricing, and NATE-certified expertise."}
          </p>
        </div>
      </div>

      {/* Story Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl text-left space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
              No Corporate Coldness, Just Certified Expertise
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              True Heating & Cooling was founded with a single mission: to deliver premium heating, cooling, and ventilation care to Westminster families without the aggressive sales pitches and hidden fees typical of corporate HVAC giants.
            </p>
            <p className="text-slate-500 leading-relaxed text-sm">
              {"We live in the communities we serve. When you call us for an emergency furnace repair or a custom high-efficiency AC installation, you're not just another ticket on a national dispatcher's dashboard. You're our neighbor. We take that responsibility seriously."}
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
              alt="Technician repair checklist"
              className="w-full h-auto object-cover min-h-[300px]"
            />
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-primary">
              Our Professional Standards
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              We continuously invest in training and safety certifications to guarantee top-tier service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-heading font-extrabold text-base text-primary">NATE Certified</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Our technicians hold certifications from North American Technician Excellence, the industry gold standard.
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-heading font-extrabold text-base text-primary">Licensed & Insured</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                State-registered contractor #10023. Fully compliant with all Westminster building and safety code permits.
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="font-heading font-extrabold text-base text-primary">EPA Compliant</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                EPA Section 608 certified for environmentally responsible handling of HVAC refrigerants and ozone safety.
              </p>
            </div>
          </div>
        </div>

        {/* Commitment Checklist */}
        <div className="space-y-6">
          <h3 className="font-heading font-extrabold text-2xl text-primary">
            The True Heating & Cooling Guarantee
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-600 leading-relaxed">
                Flat-rate upfront pricing: You approve the estimate before we pull out a wrench.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-600 leading-relaxed">
                Same-day response for urgent AC and heating emergency breakdowns.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-600 leading-relaxed">
                Fully stocked service vehicles to resolve common repairs in one trip.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-600 leading-relaxed">
                100% satisfaction guarantee on all service calls and system installations.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary text-white p-8 rounded-3xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-2 relative z-10 max-w-xl">
            <h4 className="font-heading font-extrabold text-xl">Experience the True Difference</h4>
            <p className="text-xs text-slate-300 font-semibold">
              Schedule a standard diagnostic checkup or upgrade inspection today. Live Westminster dispatches.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto relative z-10 shrink-0">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
              <Link href="/contact">Schedule Appointment</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-[#EC6824] hover:bg-white/10 hover:text-white font-bold">
              <a href="tel:7206375157" className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" /> (720) 637-5157
              </a>
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}
