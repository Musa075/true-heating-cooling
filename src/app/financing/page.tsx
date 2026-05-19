import type { Metadata } from "next"
import Link from "next/link"
import { Phone, DollarSign, Calendar, ShieldCheck, HeartHandshake, FileCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Flexible HVAC Financing | True Heating & Cooling Westminster",
  description: "Explore low monthly payments and 0% APR promotional financing options for new furnaces and air conditioners in Westminster, CO.",
}

export default function FinancingPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/financing_hero.png"
            alt="HVAC Financing Plans"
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
            <span className="text-secondary">Financing</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            HVAC Financing & Payment Plans
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            Helping you invest in energy-efficient heating and cooling system replacements with comfortable budget terms.
          </p>
        </div>
      </div>

      {/* Main content details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl text-left space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary">
              Make Home Comfort Affordable
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              {"We understand that an unexpected furnace failure in January or AC breakdown in July can strain household budgets. That's why True Heating & Cooling works with premium home improvement financing partners to offer flexible financing options."}
            </p>
            <p className="text-slate-500 leading-relaxed text-sm">
              We offer plans ranging from short-term interest-free promotions to long-term low interest monthly plans, ensuring you can choose the ideal program for your specific upgrade.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-md text-left space-y-6 border-t-4 border-secondary">
            <h3 className="font-heading font-extrabold text-lg text-primary">
              Special Financing Promotion
            </h3>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 text-xs text-slate-600 space-y-2">
              <p className="font-bold text-primary flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary shrink-0" />
                0% Interest If Paid In Full Within 12 Months
              </p>
              <p className="font-semibold leading-relaxed">
                Available on qualifying energy-efficient air conditioners, heat pumps, and furnaces. Speak with your estimator during your appointment to learn full terms.
              </p>
            </div>
            <Button asChild size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
              <Link href="/contact">Apply During Consultation</Link>
            </Button>
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-secondary">
              <FileCheck className="w-5 h-5" />
            </div>
            <h4 className="font-heading font-extrabold text-base text-primary">Instant Pre-Approvals</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Fill out a simple online pre-approval application and receive credit decisions in under 5 minutes.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-secondary">
              <DollarSign className="w-5 h-5" />
            </div>
            <h4 className="font-heading font-extrabold text-base text-primary">Fixed Monthly Terms</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Enjoy consistent monthly payments with fixed interest rates. Zero surprise interest spikes.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-secondary">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h4 className="font-heading font-extrabold text-base text-primary">No Prepayment Fees</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Pay off your balance early at any time without facing penalties or processing fees.
            </p>
          </div>
        </div>

        {/* Step-by-Step Overview */}
        <div className="space-y-6">
          <h3 className="font-heading font-extrabold text-2xl text-primary text-center">
            How It Works
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="relative text-center space-y-3 bg-white p-6 rounded-2xl border border-slate-100">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h4 className="font-bold text-sm text-primary pt-2">Schedule Free Estimate</h4>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Contact us to schedule a site inspection and custom system replacement proposal.
              </p>
            </div>
            <div className="relative text-center space-y-3 bg-white p-6 rounded-2xl border border-slate-100">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h4 className="font-bold text-sm text-primary pt-2">Select Financing Plan</h4>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Review available monthly payments with our estimator and select the plan that fits your budget.
              </p>
            </div>
            <div className="relative text-center space-y-3 bg-white p-6 rounded-2xl border border-slate-100">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h4 className="font-bold text-sm text-primary pt-2">Book Your Install</h4>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Once approved, we pull municipal permits, install your new system, and activate your warranty coverage!
              </p>
            </div>
          </div>
        </div>

        {/* Dispatch Banner */}
        <div className="bg-primary text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-2 max-w-xl">
            <h4 className="font-heading font-extrabold text-xl">Need Financial Assistance?</h4>
            <p className="text-xs text-slate-300 font-semibold">
              {"Speak directly with our financing desk. We'll help you navigate rebates and monthly payment limits."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
              <Link href="/contact">Contact Financing Team</Link>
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
