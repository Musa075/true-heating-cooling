"use client"

import { HelpCircle } from "lucide-react"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export default function FaqSection() {
  const faqs = [
    {
      q: "How much does a typical HVAC repair cost in Westminster, CO?",
      a: "The cost depends on the issue. Minor electrical components like contactors or capacitors run between $150 and $350. Major parts, like blower motors or inducer fans, can cost $500 to $900. True Heating & Cooling always provides flat-rate diagnostic pricing and a firm quote before any work starts so there are zero surprises."
    },
    {
      q: "Do you offer emergency HVAC services on weekends and holidays?",
      a: "Yes! Heating and cooling systems don't work on business hours. We offer 24/7 emergency dispatch services for dangerous heating failures in winter freezes, or critical air conditioning breakdowns in hot summer waves. Call us directly at (720) 637-5157."
    },
    {
      q: "How often should I have my heating and cooling systems serviced?",
      a: "We recommend professional tune-ups twice a year: once in the spring for your air conditioner, and once in the autumn for your furnace. Regular servicing satisfies manufacturer parts warranties, reduces breakdowns by 95%, and lowers monthly utility bills."
    },
    {
      q: "What is the typical lifespan of a home furnace in Colorado?",
      a: "A well-maintained gas or electric furnace typically lasts 15 to 20 years. If your furnace is over 15 years old and begins requiring frequent repairs or your monthly energy bill starts creeping up, it is usually time to explore high-efficiency replacement options."
    },
    {
      q: "When should I replace my air conditioner instead of repairing it?",
      a: "We recommend replacement if the AC is older than 10-15 years, uses phased-out R-22 refrigerant, or if a single repair estimate exceeds 50% of the cost of a new system. Modern systems offer SEER2 efficiency that can cut your cooling bills significantly."
    },
    {
      q: "How can I improve my home's energy efficiency and lower utility bills?",
      a: "Some of the easiest methods include changing your furnace filters monthly, installing a smart programmable thermostat (like Nest or Ecobee), keeping outdoor AC units clear of debris, sealing leaky ductwork, and upgrading outdated HVAC systems to ENERGY STAR certified equipment."
    }
  ]

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
            Help Center
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight flex items-center justify-center gap-2.5">
            <HelpCircle className="w-8 h-8 text-secondary" /> Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Quick, honest answers to common heating, cooling, and air quality inquiries.
          </p>
        </div>

        {/* Accordions */}
        <div className="max-w-3xl mx-auto">
          <Accordion className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  )
}
