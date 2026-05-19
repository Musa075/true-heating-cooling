"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert("Thank you! Your request has been successfully sent. A Westminster office manager will contact you shortly.")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Your Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Alice Cooper"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            required
            placeholder="e.g. (720) 555-0155"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium"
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
            placeholder="e.g. alice@example.com"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Service Requested
          </label>
          <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium cursor-pointer">
            <option>AC Repair</option>
            <option>AC Installation</option>
            <option>Furnace Repair</option>
            <option>Furnace Installation</option>
            <option>Heat Pump Service</option>
            <option>Biannual Tune-up</option>
            <option>Other / General Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
          Message / Details
        </label>
        <textarea
          rows={4}
          required
          placeholder="Tell us about your heating or cooling issue..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-primary focus:outline-none focus:ring-2 focus:ring-secondary/50 text-sm font-medium resize-none"
        />
      </div>

      <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl py-3.5 shadow-md">
        Send Booking Request
      </Button>
    </form>
  )
}
