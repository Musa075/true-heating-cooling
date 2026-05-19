"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, MessageSquare, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      name: "Sarah M.",
      location: "Westminster, CO",
      rating: 5,
      text: "True Heating & Cooling saved us! Our AC quit in July, and another big company quoted us a full replacement. True came out, diagnosed a faulty capacitor, fixed it in an hour, and charged us exactly what was quoted. Honest and quick!",
      date: "2 weeks ago"
    },
    {
      name: "David K.",
      location: "Broomfield, CO",
      rating: 5,
      text: "We hired True to replace our old furnace. The entire team was professional, clean, and fast. They walked us through the energy efficiency ratings and helped us submit the utility rebates. Highly recommend!",
      date: "1 month ago"
    },
    {
      name: "Jennifer L.",
      location: "Thornton, CO",
      rating: 5,
      text: "Excellent service. They showed up right on time for our spring AC tune-up. The technician was friendly, wore shoe covers in the house, and gave us a full checklist of everything they inspected. Very professional.",
      date: "3 months ago"
    },
    {
      name: "Marcus G.",
      location: "Arvada, CO",
      rating: 5,
      text: "After calling three different companies for a furnace noise, True was the only one that immediately knew what the issue was. They resolved it for a fair flat price. They've earned a customer for life.",
      date: "2 months ago"
    }
  ]

  const [activeIndex, setActiveIndex] = React.useState(0)

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-12 left-12 w-32 h-32 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
            Reviews
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
            Loved By Westminster Homeowners
          </h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            See why we maintain a perfect 5-star rating on Google. No sales gimmicks, just honest local service.
          </p>
        </div>

        {/* Carousel Visual Frame */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12 py-6 bg-slate-50 border border-slate-100 rounded-3xl">
          <Quote className="w-20 h-20 text-slate-200/50 absolute top-4 left-6 pointer-events-none" />
          
          <div className="relative min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center space-y-6 max-w-2xl"
              >
                {/* 5 Stars */}
                <div className="flex justify-center gap-1">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-semibold italic">
                  {"\"" + reviews[activeIndex].text + "\""}
                </p>

                {/* Client info */}
                <div>
                  <span className="block font-heading font-extrabold text-primary text-base">
                    {reviews[activeIndex].name}
                  </span>
                  <span className="block text-xs text-slate-400 font-medium">
                    {reviews[activeIndex].location} • Verified Review ({reviews[activeIndex].date})
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-10 h-10 border-slate-200 hover:bg-slate-100"
              onClick={handlePrev}
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </Button>
            <div className="flex gap-1.5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeIndex ? "w-6 bg-secondary" : "bg-slate-300"
                  }`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-10 h-10 border-slate-200 hover:bg-slate-100"
              onClick={handleNext}
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5 text-slate-600" />
            </Button>
          </div>
        </div>

        {/* Google Verification logo mock */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <MessageSquare className="w-5 h-5 text-secondary" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            100% Verified Google Reviews
          </span>
        </div>

      </div>
    </section>
  )
}
