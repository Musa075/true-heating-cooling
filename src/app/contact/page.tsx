import type { Metadata } from "next"
import Link from "next/link"
import { Phone, MapPin, Mail, Clock, ShieldCheck, ArrowUpRight } from "lucide-react"
import ContactForm from "@/components/sections/ContactForm"

export const metadata: Metadata = {
  title: "Contact True Heating & Cooling | HVAC Services in Westminster, CO",
  description: "Schedule heating or cooling service with True Heating & Cooling in Westminster, CO. Call (720) 637-5157 for 24/7 emergency dispatch.",
}

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="relative bg-primary text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/contact_hero.png"
            alt="Contact True Heating & Cooling"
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
            <span className="text-secondary">Contact Us</span>
          </nav>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Get In Touch
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed">
            Live local dispatchers available 24/7 for all heating and cooling repairs. Speak to our Westminster office.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-6xl text-left space-y-16">

        {/* Upper Layout: Info Cards vs Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Info Details */}
          <div className="lg:col-span-5 bg-primary text-white rounded-3xl p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10 text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-accent">
                <Clock className="w-3.5 h-3.5" /> 24/7 Dispatch
              </span>
              <h2 className="font-heading font-extrabold text-2xl tracking-tight text-white leading-tight">
                Westminster Comfort HQ
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed font-semibold">
                Have questions or need to book an immediate service? Our friendly local dispatchers are standing by. Get in touch now.
              </p>

              <ul className="space-y-6 pt-6 border-t border-white/5 text-sm">
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Call Dispatch</span>
                    <a href="tel:7206375157" className="text-xl font-extrabold text-white hover:text-secondary hover:underline transition-colors">
                      (720) 637-5157
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Main Office</span>
                    <span className="block text-base font-semibold text-white">1351 W 121st Ave</span>
                    <span className="block text-base font-semibold text-white">Westminster, CO 80234</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Email</span>
                    <a href="mailto:info@trueheatingcolorado.com" className="text-base font-semibold text-white hover:underline">
                      info@trueheatingcolorado.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Business Hours</span>
                    <span className="block text-sm font-semibold text-white">Monday - Friday: 7:00 AM - 6:00 PM</span>
                    <span className="block text-sm font-semibold text-white">Saturday: 8:00 AM - 4:00 PM</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-8 border-t border-white/5 mt-8 text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-secondary" /> EPA Certified & Licensed HVAC Contractor
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xs space-y-6">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-primary">Schedule Service</h3>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Fill out the secure form below. Our dispatcher will contact you within minutes.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>

        {/* Embedded Google Maps Location */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4">
            <h3 className="font-heading font-extrabold text-2xl text-primary">
              Our Location in Westminster, CO
            </h3>
            <a
              href="https://www.google.com/maps?cid=4815049386348982705"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary text-sm font-bold hover:underline flex items-center gap-1"
            >
              Get Directions in Google Maps <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl h-[450px] bg-slate-200 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.10595535293!2d-105.00263969999999!3d39.91664499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b8a29280b480f%3A0x42d268a3c3c1b1b1!2sTrue%20Heating%20%26%20Cooling!5e0!3m2!1sen!2s!4v1779196838809!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="True Heating & Cooling Google Maps Office Location"
            />
          </div>
        </div>

      </div>
    </div>
  )
}
