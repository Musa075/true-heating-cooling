import Link from "next/link"
import { Phone, MapPin, Mail, Facebook, Instagram, ShieldCheck, Flame, Snowflake, ArrowUpRight } from "lucide-react"
import { services, serviceAreas } from "@/data/services"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white border-t border-white/5 pt-16 pb-8 z-10 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-white overflow-hidden shadow-inner">
                <Flame className="w-5 h-5 absolute -translate-x-1.5 -translate-y-1.5 text-accent" />
                <Snowflake className="w-5 h-5 absolute translate-x-1.5 translate-y-1.5 text-secondary" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg tracking-tight text-white leading-tight">
                  TRUE
                </span>
                <span className="text-[10px] font-bold tracking-widest text-secondary uppercase leading-none">
                  HEATING & COOLING
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {"Westminster's premier residential & light commercial heating and cooling professionals. Delivering upfront honest pricing and rapid emergency services."}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/TrueHeatingColorado/?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-secondary hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/true_heating_and_cooling/?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-secondary hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 p-3 rounded-lg border border-white/5">
              <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
              <span>CO State Licensed & Insured. Bonded HVAC Contractor.</span>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div>
            <h4 className="font-heading font-bold text-base text-white tracking-wide uppercase mb-6 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-secondary rounded-full" /> Services
            </h4>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-slate-400 hover:text-secondary hover:underline transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-secondary transition-colors" />
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h4 className="font-heading font-bold text-base text-white tracking-wide uppercase mb-6 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-accent rounded-full" /> Service Areas
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {serviceAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/service-areas/${area.slug}`}
                  className="text-slate-400 hover:text-accent hover:underline transition-colors flex items-center gap-1 group"
                >
                  <MapPin className="w-3.5 h-3.5 text-slate-600 group-hover:text-accent shrink-0" />
                  {area.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-6">
            <h4 className="font-heading font-bold text-base text-white tracking-wide uppercase mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-white/20 rounded-full" /> Contact Info
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps?cid=4815049386348982705"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col hover:underline text-slate-400 hover:text-white transition-colors"
                >
                  <span>1351 W 121st Ave</span>
                  <span>Westminster, CO 80234</span>
                  <span className="text-secondary text-xs inline-flex items-center gap-1 mt-1 font-bold">
                    Open Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a href="tel:7206375157" className="text-white hover:text-secondary font-bold text-base">
                  (720) 637-5157
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-500 shrink-0" />
                <a href="mailto:info@trueheatingcolorado.com" className="hover:text-white hover:underline transition-colors">
                  info@trueheatingcolorado.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} True Heating & Cooling. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link href="/services" className="hover:text-white transition-colors">All Services</Link>
            <Link href="/service-areas" className="hover:text-white transition-colors">Coverage Map</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
