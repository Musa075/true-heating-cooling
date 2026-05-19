"use client"

import Link from "next/link"
import { ShieldCheck, Award, ThumbsUp, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Graphic / Photo Layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
                alt="True Heating & Cooling Technician at work"
                className="w-full h-auto object-cover min-h-[400px]"
              />
              {/* Floating stats card */}
              <div className="absolute bottom-6 left-6 right-6 bg-primary/95 text-white p-5 rounded-xl border border-white/10 backdrop-blur-md shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-white shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-lg font-extrabold tracking-tight">Westminster Native</span>
                  <span className="block text-xs text-slate-300 font-medium">Serving the Front Range community</span>
                </div>
              </div>
            </div>
            {/* Background design accents */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/5 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Column 2: Story & Pitch */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
              Get to Know Us
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
              Honest HVAC Care Without Corporate Coldness
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              {"At True Heating & Cooling, we believe that home comfort shouldn't come with high-pressure sales pitches or mystery fees. We are a locally owned and operated HVAC company serving Westminster and the north Denver metro area."}
            </p>
            <p className="text-slate-500 leading-relaxed text-sm">
              Whether your furnace needs a critical safety check before freezing weather hits, or your air conditioning system is due for a high-efficiency upgrade, we stand behind our workmanship. Our certified technicians treat your family like neighbors because you are.
            </p>

            {/* Checklist of Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded-full bg-secondary/10 text-secondary shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <span className="block font-bold text-primary text-sm">Certified Local Experts</span>
                  <span className="block text-xs text-slate-400">EPA-licensed & NATE certified</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded-full bg-accent/10 text-accent shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <span className="block font-bold text-primary text-sm">Transparent Pricing</span>
                  <span className="block text-xs text-slate-400">Flat-rate upfront quotes</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded-full bg-accent/10 text-accent shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <span className="block font-bold text-primary text-sm">Family-First Service</span>
                  <span className="block text-xs text-slate-400">No corporate coldness</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded-full bg-secondary/10 text-secondary shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <span className="block font-bold text-primary text-sm">Satisfaction Guaranteed</span>
                  <span className="block text-xs text-slate-400">We stand behind every repair</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl shadow-md">
                <Link href="/about">Read Our Story</Link>
              </Button>
              <a href="tel:7206375157" className="inline-flex items-center gap-2 font-bold text-primary hover:text-secondary text-sm transition-colors py-2 px-4">
                <ThumbsUp className="w-4 h-4 text-secondary" /> Or Call Us: (720) 637-5157
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
