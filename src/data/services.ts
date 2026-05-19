export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  features: string[];
  benefits: string[];
  faqs: FAQItem[];
}

export const services: Service[] = [
  {
    title: "AC Repair",
    slug: "ac-repair",
    description: "Fast, reliable air conditioning repair services to restore your home's cool comfort.",
    longDescription: "When the Colorado summer heat rolls in, a broken air conditioner is more than just uncomfortable—it disrupts your entire life. At True Heating & Cooling, we provide prompt, transparent, and expert AC repair services to Westminster and surrounding Denver suburbs. Our EPA-certified technicians diagnose issues quickly and deliver durable repairs for all major cooling brands.",
    image: "/images/ac_repair_hero.png",
    features: [
      "Precise diagnostic troubleshooting & error code analysis",
      "Refrigerant leak detection & certified eco-safe recharging",
      "Compressor, condenser fan, and blower motor replacement",
      "Electrical capacitor, contractor, and relay replacements",
      "Thermostat troubleshooting and recalibration",
      "Airflow balancing and comprehensive ductwork inspection"
    ],
    benefits: [
      "Rapid local response times to get your system cooling again quickly",
      "Improved system energy efficiency, reducing summer electric bills",
      "Prevention of minor issues compounding into expensive major failures",
      "Certified technicians handling refrigerants according to strict standards",
      "Honest, flat-rate pricing with no hidden fees"
    ],
    faqs: [
      {
        question: "How do I know if my AC needs professional repair?",
        answer: "Signs include the unit blowing warm air, weak airflow, constant cycling, loud scraping or banging noises, musty odors from vents, or a sudden, unexplained spike in your energy bills."
      },
      {
        question: "How long does a typical air conditioner repair take?",
        answer: "Most common repairs—like replacing a failed capacitor or fan motor—can be completed in 1 to 2 hours once diagnosed. We carry standard replacement parts in our service trucks to facilitate same-day fixes."
      },
      {
        question: "Should I turn off my AC if it's freezing up?",
        answer: "Yes, immediately turn it off. Operating a frozen AC can cause liquid refrigerant to enter the compressor, causing permanent damage. Let it thaw, check the filter, and call us to find the underlying issue."
      }
    ]
  },
  {
    title: "AC Installation",
    slug: "ac-installation",
    description: "Upgrade to a high-efficiency central air or ductless cooling system.",
    longDescription: "An outdated, inefficient air conditioner can cost you thousands in utility bills and constant repair calls. True Heating & Cooling offers premium AC installation and replacement services. We calculate your home's thermal load accurately to recommend the ideal size, ensuring even, energy-efficient cooling for decades.",
    image: "/images/ac_installation_hero.png",
    features: [
      "Custom Manual J heat load calculations for precise sizing",
      "State-of-the-art SEER2 certified energy-efficient systems",
      "Central air conditioning and quiet ductless mini-split setups",
      "Complete ductwork inspection and optimization",
      "Manufacturer warranty registration and support",
      "Comprehensive post-installation safety and performance check"
    ],
    benefits: [
      "Up to 30% reduction in monthly cooling bills with high-SEER2 equipment",
      "Consistent, uniform room temperatures with no hot spots",
      "Whisper-quiet indoor and outdoor operation",
      "Enhanced home value and reduced environmental footprint",
      "Peace of mind with industry-leading manufacturer and labor warranties"
    ],
    faqs: [
      {
        question: "When should I replace my AC instead of repairing it?",
        answer: "If your AC is over 10-15 years old, requires frequent repairs, uses the phased-out R-22 refrigerant, or if a single repair cost exceeds 50% of a new system's price, replacement is generally the smarter investment."
      },
      {
        question: "What is a SEER2 rating?",
        answer: "SEER2 (Seasonal Energy Efficiency Ratio 2) measures the cooling efficiency of an air conditioner under updated testing standards. A higher SEER2 number means the system translates more electricity into cooling, resulting in lower electric bills."
      }
    ]
  },
  {
    title: "Furnace Repair",
    slug: "furnace-repair",
    description: "Expert heating repairs for gas and electric furnaces to keep your family warm.",
    longDescription: "Westminster winters can be freezing, making a reliable furnace essential for your comfort and safety. If your heating fails, True Heating & Cooling is ready with prompt diagnostic dispatches. Our technicians are fully trained in gas line safety, electrical systems, and modern ignition diagnostics to repair your system safely.",
    image: "/images/furnace_repair_hero.png",
    features: [
      "Furnace safety switch and limit control diagnostics",
      "Igniter, pilot assembly, and flame sensor troubleshooting",
      "Heat exchanger integrity inspections (preventing carbon monoxide leakage)",
      "Blower assembly repair and motor replacement",
      "Gas valve operation and manifold pressure adjustments",
      "Smart thermostat integration and wiring fixes"
    ],
    benefits: [
      "Swift restoration of warm, comfortable indoor temperatures",
      "Rigorous safety checks to prevent gas leaks or carbon monoxide hazards",
      "Optimized furnace performance to lower peak winter energy usage",
      "Extended service life of your heating equipment",
      "NATE-trained technicians adhering to strict gas and electrical safety standards"
    ],
    faqs: [
      {
        question: "Why is my furnace blowing cold air?",
        answer: "This is often caused by a dirty air filter blocking airflow, a dirty flame sensor, a pilot light outage, or simply a thermostat set to 'ON' instead of 'AUTO' (which runs the blower fan continuously even when the burner is off)."
      },
      {
        question: "Is it dangerous if my furnace makes a loud banging noise?",
        answer: "Yes, a banging noise during startup can indicate delayed gas ignition. Gas builds up in the chamber before igniting, causing a small explosion. Turn off the furnace and contact us immediately to prevent heat exchanger damage."
      }
    ]
  },
  {
    title: "Furnace Installation",
    slug: "furnace-installation",
    description: "Install a high-efficiency gas or electric furnace for ultimate winter warmth.",
    longDescription: "Prepare your home for the coldest Colorado nights with a high-efficiency furnace installation from True Heating & Cooling. We install advanced single-stage, two-stage, and variable-speed furnaces that deliver consistent, quiet warmth. Our team ensures that your system is fully compliant with Westminster municipal codes and ventilation safety requirements.",
    image: "/images/furnace_installation_hero.png",
    features: [
      "High-efficiency AFUE gas and electric furnace options",
      "Precision gas line connection, venting, and manifold setup",
      "Multi-stage and variable-speed blower integrations for quiet operation",
      "Complete combustion air and ventilation safety audits",
      "Smart thermostat pairing and zone controls",
      "Local permit handling and code inspections"
    ],
    benefits: [
      "Lower winter heating costs with up to 98% AFUE high-efficiency models",
      "Quiet, variable-speed airflow that eliminates cold drafts",
      "Modern safety sensors and highly durable heat exchangers",
      "Even heat distribution throughout your entire home",
      "Reliable hot-surface ignition systems that eliminate pilot light hassles"
    ],
    faqs: [
      {
        question: "What does the AFUE rating on a furnace mean?",
        answer: "AFUE stands for Annual Fuel Utilization Efficiency. A 96% AFUE rating means that 96% of the fuel consumed is directly converted into heat for your home, while only 4% is lost through the chimney or exhaust."
      },
      {
        question: "How long does a new furnace installation take?",
        answer: "A standard furnace replacement (changeout) typically takes 4 to 8 hours. If extensive ductwork modifications or new gas venting configurations are required, it may take slightly longer."
      }
    ]
  },
  {
    title: "Heat Pump Services",
    slug: "heat-pumps",
    description: "Efficient all-in-one heating and cooling solutions for year-round comfort.",
    longDescription: "Heat pumps are modern, energy-efficient systems that both heat and cool your home. By moving heat rather than creating it, they offer incredible efficiency. True Heating & Cooling specializes in heat pump installation, repairs, and seasonal maintenance, helping Colorado homeowners transition to hybrid or all-electric HVAC systems.",
    image: "/images/heat_pumps_hero.png",
    features: [
      "Cold-climate heat pump installations engineered for Colorado winters",
      "Dual-fuel / hybrid system integrations with gas furnaces",
      "Reversing valve and defrost board troubleshooting",
      "Refrigerant flow diagnostics and charge adjustments",
      "Quiet indoor air handler and outdoor compressor setups",
      "Ductless mini-split heat pump options"
    ],
    benefits: [
      "All-in-one heating and cooling system simplifies home comfort",
      "Extremely energy-efficient, translating to lower utility bills year-round",
      "Eligible for significant federal tax credits (25C) and local utility rebates",
      "Reduced household carbon footprint compared to standard gas/electric systems",
      "Superb humidity control during the summer months"
    ],
    faqs: [
      {
        question: "Do heat pumps work in freezing Colorado temperatures?",
        answer: "Yes, modern cold-climate heat pumps are engineered to extract heat from outdoor air even when temperatures drop below 0°F. For extreme cold, they can be paired with an auxiliary heat source (like a gas furnace or electric strips) in a hybrid configuration."
      },
      {
        question: "What rebates are available for installing a heat pump?",
        answer: "Under the Inflation Reduction Act, you may qualify for federal tax credits of up to $2,000 (25C). Additionally, local Colorado utilities (like Xcel Energy) offer rebates that can save you thousands more on installation."
      }
    ]
  },
  {
    title: "Indoor Air Quality",
    slug: "indoor-air-quality",
    description: "Breathe cleaner air with advanced filtration, UV air scrubbers, and humidifiers.",
    longDescription: "The air inside your home can contain dust, pollen, pet dander, viruses, mold, and VOCs. True Heating & Cooling installs state-of-the-art indoor air quality (IAQ) systems. We help balance humidity levels and filter out microscopic contaminants, providing relief for asthma and allergy sufferers.",
    image: "/images/indoor_air_quality_hero.png",
    features: [
      "Whole-home HEPA and high-MERV media air filter integrations",
      "UV-C germicidal light installations to disinfect evaporator coils",
      "Active air scrubbers that neutralize airborne and surface pathogens",
      "Whole-house bypass and power humidifiers (crucial for dry Colorado air)",
      "Energy Recovery Ventilators (ERVs) for controlled fresh air intake",
      "Ductwork inspections and ventilation balancing"
    ],
    benefits: [
      "Drastic reduction in airborne dust, pollen, and pet allergens",
      "Destruction of up to 99% of airborne viruses, bacteria, and mold spores",
      "Elimination of persistent household odors (cooking, pets, smoke)",
      "Balanced indoor humidity, preventing dry skin, sore throats, and wood cracking",
      "Protection of HVAC equipment from performance-robbing dust buildup"
    ],
    faqs: [
      {
        question: "Why do I need a whole-house humidifier in Colorado?",
        answer: "Colorado has an semi-arid climate, making winter air indoors extremely dry when heated. A whole-home humidifier adds moisture directly into your ductwork, alleviating bloody noses, dry skin, static electricity, and preventing damage to wood flooring."
      },
      {
        question: "How does a UV-C air purifier work?",
        answer: "A UV-C light is installed inside your HVAC air stream or above the cooling coil. As air passes, the ultraviolet light disrupts the DNA of mold, bacteria, and viruses, neutralizing them so they cannot reproduce or spread."
      }
    ]
  },
  {
    title: "HVAC Maintenance",
    slug: "hvac-maintenance",
    description: "Preventative seasonal tune-ups to maximize system life and efficiency.",
    longDescription: "Just like your car, your heating and cooling systems require regular tune-ups to perform their best. True Heating & Cooling provides exhaustive multi-point maintenance services. We clean components, check safety operations, and catch minor issues before they turn into costly mid-season breakdowns.",
    image: "/images/maintenance_hero.png",
    features: [
      "Spring AC tune-ups & Fall furnace safety checks",
      "Condenser and evaporator coil cleanings",
      "Electrical component inspection and terminal tightening",
      "Refrigerant level and pressure measurement",
      "Moving parts lubrication to minimize wear and tear",
      "Condensate drain line flushing and clearing"
    ],
    benefits: [
      "Up to 95% reduction in emergency HVAC breakdowns",
      "Lower monthly energy costs by keeping systems running at peak efficiency",
      "Protection of manufacturer parts warranties, which require professional care",
      "Significant extension of your HVAC system's total lifespan",
      "Ensures heating combustion processes are safe and leak-free"
    ],
    faqs: [
      {
        question: "How often should my heating and cooling systems be maintained?",
        answer: "We recommend scheduling professional maintenance twice a year: in the spring for your air conditioner, and in the autumn for your furnace or heating system."
      },
      {
        question: "Will regular maintenance lower my utility bills?",
        answer: "Yes. Dirty coils, clogged filters, and worn blower motors force your system to run longer and consume more power to hit the target temperature. Regular cleaning and calibration keep electricity and gas consumption low."
      }
    ]
  },
  {
    title: "Thermostat Installation",
    slug: "thermostat-installation",
    description: "Smart thermostat upgrades to control your comfort from anywhere.",
    longDescription: "Take control of your home's climate and save energy automatically with a smart thermostat. True Heating & Cooling installs and programs advanced smart thermostats (including Nest, Ecobee, and Honeywell). We'll set up custom schedules, explain remote app controls, and verify zoning operations.",
    image: "/images/thermostat_installation_hero.png",
    features: [
      "Wi-Fi smart thermostat installation & C-wire configuration",
      "Multi-zone and damper system configurations",
      "Mobile app synchronization and account setup guidance",
      "Custom energy-saving scheduling tailored to your lifestyle",
      "Voice assistant integration (Google Home, Amazon Alexa)",
      "Remote wireless room sensor pairing for even temperatures"
    ],
    benefits: [
      "Save up to 10% to 15% on monthly heating and cooling bills",
      "Adjust temperature remotely from your phone, tablet, or smart hub",
      "Receive real-time maintenance alerts and filter-change reminders",
      "Adaptive learning features automatically optimize scheduling",
      "Track and analyze monthly energy usage reports"
    ],
    faqs: [
      {
        question: "Will a smart thermostat work with my older HVAC system?",
        answer: "Most smart thermostats require a 'C-wire' (common wire) for continuous power. If your existing thermostat lacks this wire, our technicians can install a power adapter kit or run a new multi-conductor wire to ensure compatibility."
      },
      {
        question: "Can I control my thermostat while away on vacation?",
        answer: "Yes. Once connected to your home Wi-Fi and paired with the smartphone app, you can view and adjust your home's temperature, set vacation modes, and monitor system status from anywhere in the world."
      }
    ]
  },
  {
    title: "Emergency HVAC Services",
    slug: "emergency-hvac",
    description: "24/7 rapid response for urgent heating and cooling failures.",
    longDescription: "When your heating fails during a sub-zero winter freeze, or your AC dies in extreme summer heat, it's more than an inconvenience—it can be a safety threat for children, seniors, and pets. True Heating & Cooling offers rapid response emergency HVAC dispatch to Westminster and nearby communities, restoring comfort and safety when you need it most.",
    image: "/images/emergency_hvac_hero.png",
    features: [
      "24/7 emergency dispatch availability",
      "Rapid diagnostics with fully stocked local service trucks",
      "Safety checks for gas leaks and carbon monoxide buildup",
      "Emergency parts replacement on-site",
      "Direct lines to on-call experienced HVAC technicians",
      "No high-pressure sales pitches—just honest, immediate fixes"
    ],
    benefits: [
      "Protects vulnerable family members and pets from extreme temperatures",
      "Fast response times to minimize indoor temperature spikes",
      "Clear, honest upfront explanation of diagnostic rates",
      "Professional safety validation for gas burners and electrical circuits",
      "Same-day fixes to restore vital heating or cooling comfort"
    ],
    faqs: [
      {
        question: "What is considered an HVAC emergency?",
        answer: "An emergency is any situation where lack of climate control poses a health threat (e.g., temperatures below 45°F or above 85°F inside), if you smell gas or burning odors from vents, or notice sparking/arcing from the HVAC unit."
      },
      {
        question: "Do you offer emergency services on weekends and holidays?",
        answer: "Yes, our emergency technicians are on call 365 days a year, including weekends, nights, and holidays, to ensure you are never left out in the cold."
      }
    ]
  }
];

export const serviceAreas = [
  { name: "Westminster", slug: "westminster", description: "Our home base, providing fast local response times for HVAC repairs and installations." },
  { name: "Broomfield", slug: "broomfield", description: "Serving residents and businesses near Flatiron Crossing with premium heating & cooling care." },
  { name: "Thornton", slug: "thornton", description: "Professional heating and cooling installations for homes across Thornton." },
  { name: "Arvada", slug: "arvada", description: "Trusted furnace and AC repair services in the historic Arvada area." },
  { name: "Denver", slug: "denver", description: "Extending our expert HVAC services to neighborhoods throughout the north Denver metro area." },
  { name: "Northglenn", slug: "northglenn", description: "Reliable, local heating and cooling checkups and emergency dispatches in Northglenn." },
  { name: "Federal Heights", slug: "federal-heights", description: "Affordable repairs and energy-saving replacements for Federal Heights homeowners." },
  { name: "Commerce City", slug: "commerce-city", description: "Residential and light commercial HVAC maintenance and installations in Commerce City." }
];
