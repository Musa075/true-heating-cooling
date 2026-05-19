"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Phone, Menu, ChevronDown, Flame, Snowflake, Clock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { services } from "@/data/services"

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Financing", href: "/financing" },
    { name: "Memberships", href: "/maintenance-plans" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 w-full flex flex-col">
      {/* Top Notification / Emergency Bar */}
      <div className="bg-primary text-white text-[11px] sm:text-xs font-semibold py-2 px-4 flex items-center justify-between border-b border-white/10 z-50">
        <div className="flex items-center gap-4 mx-auto md:mx-0">
          <span className="flex items-center gap-1 text-accent animate-pulse">
            <Clock className="w-3.5 h-3.5" /> 24/7 Emergency Dispatch
          </span>
          <span className="hidden md:inline text-white/80">
            Proudly Serving Westminster & the North Denver Metro Area
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-white/80">
            <ShieldCheck className="w-3.5 h-3.5 text-secondary" /> Licensed & Insured #10023
          </span>
          <a
            href="tel:7206375157"
            className="flex items-center gap-1 text-accent hover:underline font-bold"
          >
            <Phone className="w-3.5 h-3.5" /> Call: (720) 637-5157
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs h-16 sm:h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white overflow-hidden shadow-md">
            <Flame className="w-5 h-5 absolute -translate-x-1.5 -translate-y-1.5 text-accent group-hover:scale-110 transition-transform" />
            <Snowflake className="w-5 h-5 absolute translate-x-1.5 translate-y-1.5 text-secondary group-hover:rotate-12 transition-transform" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-primary leading-tight">
              TRUE
            </span>
            <span className="text-[10px] sm:text-xs font-bold tracking-widest text-secondary uppercase leading-none">
              HEATING & COOLING
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {navLinks.map((link) => {
            if (link.name === "Services") {
              return (
                <div key={link.href} className="relative group py-2">
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all hover:bg-slate-50 ${
                      isActive(link.href)
                        ? "text-secondary font-bold"
                        : "text-slate-600 hover:text-primary"
                    }`}
                  >
                    {link.name} <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
                  </Link>
                  
                  {/* Dropdown Menu for Services */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 rounded-xl bg-white border border-slate-200 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 p-2 grid gap-1">
                    {services.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-secondary hover:bg-teal-50/50 transition-colors"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all hover:bg-slate-50 ${
                  isActive(link.href)
                    ? "text-secondary font-bold"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            className="hidden sm:inline-flex border-secondary hover:bg-secondary/5 text-secondary hover:text-secondary"
          >
            <a href="tel:7206375157" className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary" /> (720) 637-5157
            </a>
          </Button>
          <Button asChild variant="secondary" className="hidden lg:inline-flex bg-accent hover:bg-accent/90 text-white font-bold">
            <Link href="/contact">Schedule Service</Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-primary focus:bg-slate-100"
                  aria-label="Toggle Menu"
                >
                  <Menu className="w-6 h-6" />
                </Button>
              }
            />
            <SheetContent side="right" className="p-0">
              <div className="flex flex-col h-full bg-white">
                <div className="p-6 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white overflow-hidden">
                      <Flame className="w-4 h-4 absolute -translate-x-1 -translate-y-1 text-accent" />
                      <Snowflake className="w-4 h-4 absolute translate-x-1 translate-y-1 text-secondary" />
                    </div>
                    <span className="font-heading font-extrabold text-base tracking-tight text-primary">
                      TRUE HVAC
                    </span>
                  </div>
                </div>

                {/* Mobile Links */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose
                      key={link.href}
                      render={
                        <Link
                          href={link.href}
                          className={`block text-lg font-semibold py-2 transition-colors ${
                            isActive(link.href) ? "text-secondary font-bold" : "text-slate-600 hover:text-primary"
                          }`}
                        >
                          {link.name}
                        </Link>
                      }
                    />
                  ))}
                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Our Services</p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {services.map((svc) => (
                        <SheetClose
                          key={svc.slug}
                          render={
                            <Link
                              href={`/services/${svc.slug}`}
                              className="text-sm font-semibold text-slate-500 hover:text-secondary"
                            >
                              {svc.title}
                            </Link>
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Footer CTAs */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 gap-3 flex flex-col">
                  <Button asChild className="w-full bg-secondary hover:bg-secondary/95 text-white" size="lg">
                    <a href="tel:7206375157" className="flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" /> Call (720) 637-5157
                    </a>
                  </Button>
                  <SheetClose
                    render={
                      <Button asChild className="w-full bg-accent hover:bg-accent/90 text-white" size="lg">
                        <Link href="/contact">Book Online</Link>
                      </Button>
                    }
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
