"use client"

import { Phone, MapPin, Mail, Clock, Calendar, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FinalCtaForm() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative layout elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Column 1: Info and Contact Details */}
            <div className="lg:col-span-5 bg-primary text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              {/* Background glows */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6 relative z-10 text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-accent">
                  <Clock className="w-3 h-3 text-accent" /> 24/7 Dispatch
                </span>
                <h3 className="font-heading font-extrabold text-3xl tracking-tight text-white leading-tight">
                  Ready to Restore Your Home Comfort?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-medium">
                  Have questions or need to book an immediate service? Our friendly local dispatchers are standing by. Get in touch now.
                </p>

                <ul className="space-y-6 pt-6 border-t border-white/5">
                  <li className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Call Dispatch</span>
                      <a href="tel:7206375157" className="text-xl font-extrabold text-white hover:text-secondary hover:underline transition-colors">
                        (720) 637-5157
                      </a>
                      <span className="block text-xs text-accent font-semibold mt-1">Live dispatchers 24/7</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Main Office</span>
                      <span className="block text-base font-semibold text-white">1351 W 121st Ave</span>
                      <span className="block text-base font-semibold text-white">Westminster, CO 80234</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Business Hours</span>
                      <span className="block text-sm font-semibold text-white">Monday - Friday: 7:00 AM - 6:00 PM</span>
                      <span className="block text-sm font-semibold text-white">Saturday: 8:00 AM - 4:00 PM</span>
                      <span className="block text-xs text-accent font-semibold mt-1">24/7 Emergency Support Available</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="pt-8 border-t border-white/5 mt-8 text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" /> EPA Certified & Licensed HVAC Contractor
              </div>
            </div>

            {/* Column 2: Interactive Contact Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 bg-white text-left space-y-6">
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-primary mb-1">
                  Send a Message
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  Need a quote or got a question? Drop us a line and our manager will reply within an hour.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  alert("Message sent! One of our local Westminster office managers will email or call you shortly.")
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Robert Smith"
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
                      placeholder="e.g. (720) 555-0144"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. robert@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      City
                    </label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium cursor-pointer">
                      <option>Westminster</option>
                      <option>Broomfield</option>
                      <option>Thornton</option>
                      <option>Arvada</option>
                      <option>Denver</option>
                      <option>Northglenn</option>
                      <option>Federal Heights</option>
                      <option>Commerce City</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Describe Your HVAC Needs
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="e.g. My furnace is making a squealing sound when starting up. I'd like to schedule diagnostic service."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all text-sm font-medium resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl py-3.5 shadow-md flex justify-center items-center gap-2">
                  <Calendar className="w-4 h-4" /> Send Service Request
                </Button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
