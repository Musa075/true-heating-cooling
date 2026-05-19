import type { Metadata } from "next"
import Link from "next/link"
import { Phone, Star, MessageSquare, ShieldCheck, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Customer Reviews | True Heating & Cooling Westminster",
  description: "Read 5-star customer reviews and testimonials for True Heating & Cooling in Westminster, Broomfield, Thornton, and north Denver, CO.",
}

export default function ReviewsPage() {
  const reviews = [
    { name: "Sarah M.", location: "Westminster, CO", rating: 5, text: "True Heating & Cooling saved us! Our AC quit in July, and another big company quoted us a full replacement. True came out, diagnosed a faulty capacitor, fixed it in an hour, and charged us exactly what was quoted. Honest and quick!", date: "2 weeks ago" },
    { name: "David K.", location: "Broomfield, CO", rating: 5, text: "We hired True to replace our old furnace. The entire team was professional, clean, and fast. They walked us through the energy efficiency ratings and helped us submit the utility rebates. Highly recommend!", date: "1 month ago" },
    { name: "Jennifer L.", location: "Thornton, CO", rating: 5, text: "Excellent service. They showed up right on time for our spring AC tune-up. The technician was friendly, wore shoe covers in the house, and gave us a full checklist of everything they inspected. Very professional.", date: "3 months ago" },
    { name: "Marcus G.", location: "Arvada, CO", rating: 5, text: "After calling three different companies for a furnace noise, True was the only one that immediately knew what the issue was. They resolved it for a fair flat price. They've earned a customer for life.", date: "2 months ago" },
    { name: "Robert T.", location: "Westminster, CO", rating: 5, text: "I called True at 10 PM on a Saturday when our heater stopped working. The technician arrived in less than an hour, identified a clogged condensate line, and had the heat back on quickly. Their emergency dispatch service is top notch!", date: "4 months ago" },
    { name: "Elaine B.", location: "Northglenn, CO", rating: 5, text: "Honest estimators and clean technicians. They installed a new smart thermostat and balanced our airflow. Our home is much more comfortable now.", date: "5 months ago" }
  ]

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/reviews_hero.png"
            alt="Customer reviews"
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
            <span className="text-secondary">Reviews</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Client Testimonials
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            See why homeowners across Westminster and the north Denver metro area rank us as a top 5-star HVAC company.
          </p>
        </div>
      </div>

      {/* Ratings Header Summary */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl text-left space-y-12">
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <h2 className="font-heading font-extrabold text-2xl text-primary">
              Our Google Rating
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              We maintain a 5.0-star rating based on over 100+ local client reviews.
            </p>
          </div>
          <div className="flex flex-col items-center shrink-0">
            <span className="text-5xl font-extrabold text-primary">5.0</span>
            <div className="flex gap-1 text-amber-400 py-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              100% Google Verified
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xs text-left flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {rev.date}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-semibold italic">
                  {"\"" + rev.text + "\""}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-50">
                <span className="block font-heading font-extrabold text-sm text-primary">{rev.name}</span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom review invitation */}
        <div className="bg-slate-100 rounded-3xl p-8 border border-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <span className="block font-heading font-extrabold text-lg text-primary">Are You a Customer?</span>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              We appreciate your feedback! Share your experience with True Heating & Cooling on Google or Facebook.
            </p>
          </div>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md shrink-0 w-full md:w-auto">
            <a
              href="https://www.facebook.com/TrueHeatingColorado/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Leave Google Review
            </a>
          </Button>
        </div>

      </div>
    </div>
  )
}
