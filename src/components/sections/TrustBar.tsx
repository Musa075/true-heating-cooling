"use client"

import { Shield, Star, Zap, DollarSign, Home } from "lucide-react"

export default function TrustBar() {
  const trustPoints = [
    {
      icon: <Shield className="w-5 h-5 text-secondary shrink-0" />,
      title: "Licensed & Insured",
      desc: "Full code compliance",
    },
    {
      icon: <Star className="w-5 h-5 text-amber-400 fill-current shrink-0" />,
      title: "5-Star Rated",
      desc: "Over 100+ local reviews",
    },
    {
      icon: <Zap className="w-5 h-5 text-accent shrink-0" />,
      title: "Fast Response Times",
      desc: "Local Westminster dispatches",
    },
    {
      icon: <DollarSign className="w-5 h-5 text-secondary shrink-0" />,
      title: "Financing Available",
      desc: "Flexible payment plans",
    },
    {
      icon: <Home className="w-5 h-5 text-accent shrink-0" />,
      title: "Locally Owned",
      desc: "Family-first values",
    },
  ]

  return (
    <div className="bg-primary border-y border-white/5 py-6 lg:py-8 z-10 relative shadow-inner">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 divide-y divide-white/5 md:divide-y-0 md:divide-x divide-white/10">
          {trustPoints.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3.5 px-2.5 ${
                idx >= 2 ? "pt-4 md:pt-0" : ""
              } ${idx === 1 ? "pt-0" : ""}`}
            >
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 shadow-inner">
                {item.icon}
              </div>
              <div className="text-left">
                <span className="block text-sm font-bold text-white tracking-tight uppercase">
                  {item.title}
                </span>
                <span className="block text-xs text-slate-400 font-medium">
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
