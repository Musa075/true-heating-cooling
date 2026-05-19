"use client"

import { motion } from "framer-motion"
import { CalendarDays, Scale, Award, Leaf, ShieldAlert } from "lucide-react"

export default function WhyChooseUs() {
  const features = [
    {
      icon: <CalendarDays className="w-8 h-8 text-secondary" />,
      title: "Same-Day Service",
      desc: "HVAC failures don't wait, and neither do we. We offer prompt, same-day dispatches for emergency heating and AC repairs to secure your comfort.",
    },
    {
      icon: <Scale className="w-8 h-8 text-accent" />,
      title: "Transparent Pricing",
      desc: "We provide upfront, flat-rate quotes before any work begins. No hidden travel fees, no mystery surcharges—just clean, honest numbers.",
    },
    {
      icon: <Award className="w-8 h-8 text-secondary" />,
      title: "Certified Technicians",
      desc: "Our installers and repair technicians are EPA-certified, NATE-trained, and undergo regular factory training on the latest high-efficiency systems.",
    },
    {
      icon: <Leaf className="w-8 h-8 text-teal-600" />,
      title: "Energy-Efficient Systems",
      desc: "We specialize in installing modern SEER2 cooling units and high-AFUE gas furnaces that drastically cut fuel consumption and save money.",
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-accent animate-pulse" />,
      title: "Satisfaction Guarantee",
      desc: "If you're not completely satisfied with our service, repair, or system installation, we will make it right. Your comfort is our family guarantee.",
    },
  ]

  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-accent bg-accent/15 px-3.5 py-1.5 rounded-full">
            Why Choose Us
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Setting the Standard for Westminster HVAC
          </h2>
          <p className="text-lg text-slate-300 font-medium leading-relaxed">
            We hold ourselves to a higher standard of workmanship, communication, and transparency.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.slice(0, 3).map((feat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-inner hover:bg-white/10 hover:border-white/15 transition-all text-left"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-md">
                {feat.icon}
              </div>
              <h3 className="font-heading font-extrabold text-xl mb-3 text-white">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {features.slice(3, 5).map((feat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-inner hover:bg-white/10 hover:border-white/15 transition-all text-left"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-md">
                {feat.icon}
              </div>
              <h3 className="font-heading font-extrabold text-xl mb-3 text-white">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
