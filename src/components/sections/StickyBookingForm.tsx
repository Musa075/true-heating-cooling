"use client"

import * as React from "react"
import Link from "next/link"
import { Phone, Clock, ShieldCheck, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StickyBookingFormProps {
  title?: string
  subtitle?: string
  placeholderText?: string
  urgencyText?: string
  areaName?: string
}

export default function StickyBookingForm({
  title = "Request Service",
  subtitle = "Fast local HVAC scheduling.",
  placeholderText = "Describe your heating, cooling, or ventilation needs...",
  urgencyText = "Is your system completely broken down? Skip forms and call immediately.",
  areaName = "Westminster"
}: StickyBookingFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert("Thank you! Your scheduling request has been received. Our team will contact you shortly.")
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg space-y-6 lg:sticky lg:top-28 text-left border-t-4 border-secondary">
      <div>
        <h3 className="font-heading font-extrabold text-xl text-primary">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Your Name
          </label>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            required
            placeholder="(720) 555-0144"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            What can we help you with?
          </label>
          <textarea
            rows={3}
            required
            placeholder={placeholderText}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium resize-none"
          />
        </div>

        <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
          Submit Request
        </Button>
      </form>

      {/* Immediate phone dispatch call block */}
      <div className="bg-primary text-white p-4 rounded-xl space-y-3 text-center">
        <span className="block text-xs font-bold text-accent uppercase tracking-widest flex items-center justify-center gap-1">
          <Clock className="w-3.5 h-3.5 animate-pulse" /> Urgent Outage?
        </span>
        <p className="text-[11px] text-slate-300 font-semibold leading-relaxed">
          {urgencyText}
        </p>
        <Button asChild variant="outline" size="sm" className="w-full border-white/20 text-white hover:bg-white/10 hover:text-white font-bold">
          <a href="tel:7206375157" className="flex items-center justify-center gap-1.5">
            <Phone className="w-4 h-4 text-accent" /> (720) 637-5157
          </a>
        </Button>
      </div>

      {/* Guarantees */}
      <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs font-semibold text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
          <span>Licensed & Bonded Contractor</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-400 fill-current shrink-0" />
          <span>5-Star Google Rated Local Team</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-accent shrink-0" />
          <span>Serving {areaName} and Westminster</span>
        </div>
      </div>
    </div>
  )
}
