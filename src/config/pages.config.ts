/**
 * GLOBAL MULTIPAGE DATA CONFIGURATION
 * -----------------------------------
 * All inner pages (Services, Projects, Team, Blogs, Gallery, Videos, FAQs, Contact)
 * read their content from this centralized config.
 * Note: All human portraits use local Asian/South Asian photos in /public/images/people/.
 */

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  icon: "home" | "building" | "factory" | "battery" | "wrench" | "zap";
  image: string;
  alt: string;
  overview: string;
  whatWeOffer: string[];
  keyBenefits: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  country: string;
  estimatedTime: string;
  status: string;
  capacity: string;
  image: string;
  alt: string;
  overview: string;
  challenges: string;
  solution: string;
  metrics: { label: string; percentage: number }[];
  faqs: { question: string; answer: string }[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  image: string;
  email: string;
  phone: string;
  experience: string;
  bio: string;
  expertise: { label: string; percentage: number }[];
  achievements: string[];
  socials: { label: string; href: string }[];
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  alt: string;
  content: string[];
  blockquote: string;
  bulletPoints: string[];
  tags: string[];
}

export const pagesConfig = {
  pageHeaderBg:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80",

  services: [
    {
      slug: "residential-solar-solutions",
      title: "Residential Solar Solutions",
      shortDesc:
        "Custom rooftop solar arrays engineered to slash monthly home electricity bills while boosting property value.",
      icon: "home",
      image:
        "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
      alt: "Modern residential rooftop with high-efficiency solar panels",
      overview:
        "Our residential solar systems are custom-modeled for your roof geometry, local irradiance, and household load profile. Using tier-1 monocrystalline panels and smart micro-inverters, dalo delivers clean daytime power and seamless net-metering.",
      whatWeOffer: [
        "3D roof shading & annual yield simulation",
        "Tier-1 monocrystalline panels with 25-year performance warranty",
        "Utility net-metering paperwork & grid interconnection",
        "Real-time mobile app monitoring for daily savings",
      ],
      keyBenefits: [
        {
          title: "Immediate Bill Reduction",
          description:
            "Cut household grid electricity costs by 45% to 75% right from your first billing cycle.",
        },
        {
          title: "Clean Architectural Fit",
          description:
            "Low-profile black mounting rails and concealed conduit preserve your home's curb appeal.",
        },
      ],
      faqs: [
        {
          question: "How many panels does an average home need?",
          answer:
            "Most homes require between 12 and 24 high-efficiency panels (5 kW to 10 kW) depending on AC usage, appliances, and EV charging.",
        },
        {
          question: "Will installation damage my roof?",
          answer:
            "Never. Our certified crews use waterproof flashed mounts engineered to protect concrete, tile, and metal roofs.",
        },
      ],
    },
    {
      slug: "commercial-solar-solutions",
      title: "Commercial Solar Solutions",
      shortDesc:
        "High-yield solar systems tailored for offices, warehouses, and retail spaces to lock in predictable energy costs.",
      icon: "building",
      image:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
      alt: "Commercial building rooftop solar array",
      overview:
        "Commercial facilities consume peak electricity during daylight hours—making solar the highest-ROI infrastructure upgrade available. dalo engineers turnkey rooftop and carport arrays with minimal operational disruption.",
      whatWeOffer: [
        "Commercial load profiling & peak-shaving design",
        "Zero-penetration ballasted flat-roof racking systems",
        "ESG & carbon-offset reporting dashboards",
        "Flexible CAPEX purchase or OPEX solar leasing",
      ],
      keyBenefits: [
        {
          title: "3–5 Year Typical Payback",
          description:
            "Accelerate return on investment through daytime tariff savings and commercial depreciation benefits.",
        },
        {
          title: "Zero Downtime Installation",
          description:
            "Scheduled around your business hours so operations run uninterrupted.",
        },
      ],
      faqs: [
        {
          question: "Can solar power heavy HVAC and office equipment?",
          answer:
            "Yes. Three-phase commercial inverters synchronize seamlessly with your building's main distribution panel to offset heavy daytime loads.",
        },
        {
          question: "Do you handle utility approvals?",
          answer:
            "Yes, dalo manages all engineering drawings, safety inspections, and utility synchronization permits end to end.",
        },
      ],
    },
    {
      slug: "industrial-solar-power-projects",
      title: "Industrial Solar Power Projects",
      shortDesc:
        "Utility-grade, turnkey solar plants and battery microgrids designed for continuous manufacturing facilities.",
      icon: "factory",
      image:
        "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
      alt: "Large-scale industrial solar power plant",
      overview:
        "Built for factories, garment parks, cold storage, and logistics hubs, dalo's megawatt-scale EPC division delivers high-availability solar power integrated cleanly with grid and diesel generator controllers.",
      whatWeOffer: [
        "MW-scale rooftop & ground-mount solar EPC",
        "PV-DG (Solar + Diesel Generator) fuel-saver synchronization",
        "SCADA telemetry & automated fault diagnostics",
        "Dedicated O&M team with SLA uptime guarantees",
      ],
      keyBenefits: [
        {
          title: "Lower Unit Manufacturing Cost",
          description:
            "Reduce per-kWh production energy costs dramatically while meeting international buyer sustainability mandates.",
        },
        {
          title: "Engineered for Harsh Climates",
          description:
            "Wind-tunnel tested structures and anti-PID modules built for 25+ years of industrial duty.",
        },
      ],
      faqs: [
        {
          question: "Does industrial solar work alongside backup diesel generators?",
          answer:
            "Yes. Our smart PV-DG controllers automatically blend solar power with generator output to cut diesel consumption by up to 60% during outages.",
        },
      ],
    },
    {
      slug: "solar-battery-storage",
      title: "Solar Battery Storage",
      shortDesc:
        "Smart lithium-iron-phosphate (LFP) energy storage systems for 24/7 clean power and instant blackout protection.",
      icon: "battery",
      image:
        "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=80",
      alt: "Modern solar battery storage and inverter technology",
      overview:
        "Store excess daytime sunshine and power your property through the night or unexpected utility blackouts. dalo installs ultra-safe LFP battery banks with millisecond automatic switchover.",
      whatWeOffer: [
        "Modular 10 kWh to 500 kWh LFP battery banks",
        "Sub-20ms seamless backup switchover for sensitive electronics",
        "Time-of-use smart discharge scheduling",
        "10-year / 6,000+ cycle battery warranty",
      ],
      keyBenefits: [
        {
          title: "True Energy Independence",
          description:
            "Keep lights, Wi-Fi, refrigeration, and critical machinery running silently during grid outages.",
        },
        {
          title: "Zero Noise & Fumes",
          description:
            "Replace loud, fuel-hungry backup generators with clean, automated lithium storage.",
        },
      ],
      faqs: [
        {
          question: "Can I add a battery to my existing solar panels?",
          answer:
            "Yes. AC-coupled battery storage can be retrofitted onto almost any existing solar installation.",
        },
      ],
    },
    {
      slug: "hybrid-solar-systems",
      title: "Hybrid Solar Systems",
      shortDesc:
        "Intelligent grid-tied + battery hybrid systems that optimize self-consumption, net-metering, and backup power.",
      icon: "zap",
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      alt: "Hybrid solar power system panels under clear sky",
      overview:
        "Hybrid systems combine the best of both worlds—exporting surplus power to the utility grid while keeping a dedicated battery reserve ready for peak-tariff evenings and blackouts.",
      whatWeOffer: [
        "Smart hybrid inverters with dual MPPT tracking",
        "Automated priority routing (Solar → Load → Battery → Grid)",
        "EV charger integration readiness",
        "Remote firmware & health monitoring",
      ],
      keyBenefits: [
        {
          title: "Maximum Self-Consumption",
          description:
            "Use up to 90% of the clean energy your roof produces instead of buying peak grid power.",
        },
        {
          title: "Scalable Architecture",
          description:
            "Expand battery modules anytime as your energy needs grow.",
        },
      ],
      faqs: [
        {
          question: "Is a hybrid system better than standard grid-tie?",
          answer:
            "If your area experiences occasional power outages or high evening tariffs, a hybrid system gives you both bill savings and uninterrupted backup.",
        },
      ],
    },
    {
      slug: "solar-system-maintenance",
      title: "Solar System Maintenance",
      shortDesc:
        "Proactive O&M inspections, thermal imaging, panel cleaning, and inverter diagnostics to keep output at peak.",
      icon: "wrench",
      image: "/images/people/solar-installers.jpg",
      alt: "dalo Asian solar technicians performing system maintenance",
      overview:
        "Dust, bird droppings, and loose connectors can silently reduce solar generation by 15%–25%. dalo's O&M specialists keep residential and commercial arrays operating at factory-rated efficiency year-round.",
      whatWeOffer: [
        "Scheduled deionized-water panel cleaning",
        "Infrared thermal hotspot & string voltage diagnostics",
        "Inverter health checks & warranty claim management",
        "Annual structural & weatherproofing safety audit",
      ],
      keyBenefits: [
        {
          title: "Recover Lost Generation",
          description:
            "Restore 10%–20% higher energy yield through professional cleaning and electrical tuning.",
        },
        {
          title: "Extend Hardware Lifespan",
          description:
            "Catch minor wear early to protect inverters and cabling over decades of service.",
        },
      ],
      faqs: [
        {
          question: "How often should solar panels be cleaned?",
          answer:
            "In urban or dusty environments, we recommend professional cleaning every 3 to 4 months and a full electrical checkup annually.",
        },
      ],
    },
  ] as ServiceItem[],

  projects: [
    {
      slug: "greenfield-textile-rooftop-2mw",
      title: "Greenfield Textile 2.4 MW Rooftop Solar Plant",
      category: "Industrial Solar",
      country: "Bangladesh",
      estimatedTime: "14 Weeks",
      status: "Completed",
      capacity: "2.4 MWp",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
      alt: "2.4 MW industrial textile rooftop solar installation",
      overview:
        "dalo engineered and commissioned a 2.4 MWp rooftop solar plant across three manufacturing sheds, cutting daytime grid and diesel expenditure by 52% while offsetting 2,100 tons of CO₂ annually.",
      challenges:
        "The factory operated 24/7 with corrugated metal roofing that required zero-leakage non-penetrating clamps and seamless PV-DG synchronization with four existing backup generators.",
      solution:
        "Our structural team deployed lightweight anodized aluminum seam-clamps and smart multi-generator controllers, completing the entire installation with zero production downtime.",
      metrics: [
        { label: "Roof Installation Efficiency", percentage: 96 },
        { label: "Daytime Load Offset", percentage: 85 },
        { label: "PV-DG Fuel Savings Sync", percentage: 92 },
      ],
      faqs: [
        {
          question: "How quickly will this 2.4 MW plant pay for itself?",
          answer:
            "Based on verified generation logs from the first 6 months, full payback is projected in 3.8 years.",
        },
      ],
    },
    {
      slug: "horizon-tech-park-commercial-array",
      title: "Horizon Tech Park Commercial Solar & Carport",
      category: "Commercial Solar",
      country: "Singapore",
      estimatedTime: "10 Weeks",
      status: "Completed",
      capacity: "650 kWp",
      image:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
      alt: "Commercial tech park solar array installation",
      overview:
        "A dual rooftop and shaded solar carport installation powering office floors and 18 fast EV charging bays for employees and visitors.",
      challenges:
        "Limited roof area meant we needed bifacial panels and elevated carport steel structures to hit the campus's net-zero daytime goal.",
      solution:
        "dalo integrated high-efficiency bifacial N-type modules over the parking deck, generating 14% extra reflected yield while keeping parked vehicles cool.",
      metrics: [
        { label: "EV Charger Solar Supply", percentage: 90 },
        { label: "Campus Daytime Energy", percentage: 78 },
      ],
      faqs: [
        {
          question: "Do the solar carports provide rain protection?",
          answer:
            "Yes, the canopy is sealed with integrated guttering so employees stay dry in monsoon weather.",
        },
      ],
    },
    {
      slug: "lakeview-smart-eco-residences",
      title: "Lakeview Smart Eco-Residences Microgrid",
      category: "Residential Solar",
      country: "Malaysia",
      estimatedTime: "6 Weeks",
      status: "Completed",
      capacity: "180 kWp + LFP",
      image:
        "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
      alt: "Residential smart solar community homes",
      overview:
        "A 24-villa residential enclave outfitted with flush rooftop solar arrays and 15 kWh hybrid lithium battery backup per home.",
      challenges:
        "Homeowners wanted sleek all-black aesthetics with silent whole-home backup during evening grid fluctuations.",
      solution:
        "We installed all-black half-cut cells paired with wall-mounted LFP batteries and unified mobile energy dashboards.",
      metrics: [
        { label: "Homeowner Bill Savings", percentage: 82 },
        { label: "Backup Switchover Reliability", percentage: 99 },
      ],
      faqs: [
        {
          question: "Can residents monitor their solar output on their phone?",
          answer:
            "Yes, every homeowner receives live generation, battery state-of-charge, and monthly savings reports on iOS and Android.",
        },
      ],
    },
    {
      slug: "metro-cold-storage-hybrid-plant",
      title: "Metro Cold Storage Hybrid Solar & Battery Hub",
      category: "Hybrid Storage",
      country: "Bangladesh",
      estimatedTime: "12 Weeks",
      status: "Completed",
      capacity: "1.1 MWp + 400 kWh",
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      alt: "Cold storage hybrid solar and battery project",
      overview:
        "Temperature-sensitive agri-cold storage facility powered by a 1.1 MWp rooftop plant and a 400 kWh industrial battery buffer.",
      challenges:
        "High compressor startup surges and strict temperature stability required instantaneous backup power.",
      solution:
        "dalo paired high-surge hybrid inverters with industrial LFP racks to stabilize voltage and slash diesel bills.",
      metrics: [
        { label: "Temperature Uptime", percentage: 100 },
        { label: "Diesel Cost Reduction", percentage: 68 },
      ],
      faqs: [
        {
          question: "How long can the battery hold cooling compressors?",
          answer:
            "The 400 kWh bank bridges short outages completely and seamlessly hands off to backup power for extended multi-hour blackouts.",
        },
      ],
    },
    {
      slug: "sunvalley-agri-solar-farm",
      title: "SunValley 5 MW Ground-Mount Solar Farm",
      category: "Utility Scale",
      country: "India",
      estimatedTime: "20 Weeks",
      status: "Completed",
      capacity: "5.0 MWp",
      image:
        "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
      alt: "Utility-scale ground-mount solar farm",
      overview:
        "A 5 MW utility-connected solar park feeding clean daytime electricity into the regional distribution grid while allowing shade-tolerant agriculture underneath.",
      challenges:
        "Uneven terrain and high seasonal wind speeds required precision geotechnical foundation design.",
      solution:
        "Single-axis trackers with galvanized helical piles boosted annual energy harvest by 18% over fixed-tilt arrays.",
      metrics: [
        { label: "Annual Yield vs Forecast", percentage: 104 },
        { label: "Grid Availability", percentage: 99 },
      ],
      faqs: [
        {
          question: "Why use single-axis trackers?",
          answer:
            "Trackers follow the sun from east to west each day, producing significantly more morning and afternoon electricity.",
        },
      ],
    },
    {
      slug: "city-hospital-critical-solar-backup",
      title: "City Care Hospital Critical Solar Microgrid",
      category: "Healthcare Solar",
      country: "Bangladesh",
      estimatedTime: "8 Weeks",
      status: "Completed",
      capacity: "420 kWp + 250 kWh",
      image: "/images/people/about-solar-team.jpg",
      alt: "South Asian solar engineer overseeing hospital solar microgrid",
      overview:
        "A high-reliability solar microgrid powering hospital wards, imaging equipment, and emergency lighting with zero transfer delay.",
      challenges:
        "Medical equipment cannot tolerate even brief power dips during utility grid transfers.",
      solution:
        "dalo engineered an online double-conversion hybrid microgrid providing clean sine-wave power 24/7.",
      metrics: [
        { label: "Power Quality Compliance", percentage: 100 },
        { label: "Daytime Energy Savings", percentage: 64 },
      ],
      faqs: [
        {
          question: "Was hospital operation interrupted during installation?",
          answer:
            "No. All tie-ins were executed via pre-tested bypass panels during scheduled low-load windows.",
        },
      ],
    },
  ] as ProjectItem[],

  team: [
    {
      slug: "tanvir-ahmed",
      name: "Tanvir Ahmed",
      role: "Founder & Chief Executive Officer",
      image: "/images/people/team-1.jpg",
      email: "tanvir@dalo.energy",
      phone: "+1 (800) 555-0194",
      experience: "16+ Years in Renewable Energy",
      bio: "Tanvir founded dalo with a clear mission: make tier-1 solar engineering accessible, transparent, and financially compelling for every homeowner and industrial leader across the region.",
      expertise: [
        { label: "Utility & Commercial EPC Strategy", percentage: 96 },
        { label: "Clean Energy Project Financing", percentage: 92 },
        { label: "Grid Policy & Net-Metering", percentage: 90 },
      ],
      achievements: [
        "Led over 120 MW of commercial and industrial solar deployments",
        "Recipient of Clean Energy Leadership Award 2025",
        "Advisor on industrial ESG & carbon-neutral transition programs",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
    {
      slug: "farhana-rahman",
      name: "Farhana Rahman",
      role: "Head of Solar Engineering",
      image: "/images/people/team-2.jpg",
      email: "farhana@dalo.energy",
      phone: "+1 (800) 555-0195",
      experience: "12+ Years in Photovoltaic Systems",
      bio: "Farhana oversees electrical engineering, 3D irradiance modeling, and safety compliance for every dalo installation—ensuring real-world generation consistently outperforms projections.",
      expertise: [
        { label: "PVsyst Yield & Shading Simulation", percentage: 98 },
        { label: "Hybrid Microgrid & LFP Storage", percentage: 94 },
        { label: "Electrical Safety & IEC Standards", percentage: 97 },
      ],
      achievements: [
        "Designed Bangladesh's fastest-payback 2.4 MW textile rooftop array",
        "Certified Senior Renewable Energy Systems Engineer",
        "Published speaker on PV-DG industrial synchronization",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
    {
      slug: "rafiqul-islam",
      name: "Rafiqul Islam",
      role: "Director of Project Delivery",
      image: "/images/people/team-3.jpg",
      email: "rafiqul@dalo.energy",
      phone: "+1 (800) 555-0196",
      experience: "14+ Years in EPC Operations",
      bio: "Rafiqul leads dalo's field execution, supply chain logistics, and quality assurance teams so every residential and megawatt-scale site finishes on schedule and on budget.",
      expertise: [
        { label: "Turnkey EPC Project Management", percentage: 95 },
        { label: "Zero-Downtime Industrial Rollouts", percentage: 93 },
        { label: "Tier-1 Procurement & Quality Control", percentage: 91 },
      ],
      achievements: [
        "98.4% on-time project handover record across 450+ sites",
        "Zero lost-time safety incidents over 5 consecutive years",
        "Built dalo's nationwide rapid-response O&M network",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
    {
      slug: "mei-lin-chen",
      name: "Mei-Lin Chen",
      role: "Lead Energy Systems Architect",
      image: "/images/people/team-4.jpg",
      email: "meilin@dalo.energy",
      phone: "+1 (800) 555-0197",
      experience: "10+ Years in Smart Grid Architecture",
      bio: "Mei-Lin specializes in hybrid battery storage, EV charging integration, and smart SCADA telemetry that gives dalo clients complete visibility into every kilowatt-hour.",
      expertise: [
        { label: "Lithium Battery & BMS Design", percentage: 96 },
        { label: "SCADA & IoT Energy Analytics", percentage: 95 },
        { label: "Commercial Load Optimization", percentage: 90 },
      ],
      achievements: [
        "Architected dalo's real-time mobile energy monitoring platform",
        "Delivered 20+ commercial solar + EV carport microgrids",
        "M.Sc. in Sustainable Electrical Power Systems",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
    {
      slug: "mehedi-hasan",
      name: "Mehedi Hasan",
      role: "Lead Installation & Commissioning Engineer",
      image: "/images/people/team-5.jpg",
      email: "mehedi@dalo.energy",
      phone: "+1 (800) 555-0198",
      experience: "9+ Years in Field Installation",
      bio: "Mehedi trains and leads dalo's certified installation crews, guaranteeing spotless workmanship, weatherproof roof mounting, and thorough grid commissioning on every site.",
      expertise: [
        { label: "Structural Mounting & Waterproofing", percentage: 97 },
        { label: "Inverter Commissioning & Testing", percentage: 95 },
        { label: "Thermal Diagnostics & O&M", percentage: 93 },
      ],
      achievements: [
        "Personally commissioned over 300 residential & commercial sites",
        "Lead instructor for dalo's certified technician academy",
        "Maintains a 4.9/5 homeowner handover satisfaction score",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
    {
      slug: "nusrat-jahan",
      name: "Nusrat Jahan",
      role: "Head of Client Advisory & ESG",
      image: "/images/people/team-6.jpg",
      email: "nusrat@dalo.energy",
      phone: "+1 (800) 555-0199",
      experience: "11+ Years in Clean Energy Advisory",
      bio: "Nusrat guides families and corporate boards through transparent ROI modeling, solar financing, net-metering benefits, and long-term carbon-reduction reporting.",
      expertise: [
        { label: "Solar ROI & Financing Advisory", percentage: 95 },
        { label: "Corporate ESG & Carbon Reporting", percentage: 94 },
        { label: "Customer Lifecycle Experience", percentage: 98 },
      ],
      achievements: [
        "Helped 2,800+ clients transition smoothly to clean solar energy",
        "Designed dalo's transparent 30-day savings audit framework",
        "Spearheads community clean-energy education workshops",
      ],
      socials: [
        { label: "LinkedIn", href: "#footer" },
        { label: "X", href: "#footer" },
      ],
    },
  ] as TeamMember[],

  blogs: [
    {
      slug: "size-right-rooftop-solar-system-2026",
      category: "Residential Solar",
      title: "How to Size the Right Rooftop Solar System for Your Home in 2026",
      excerpt:
        "A step-by-step guide to matching your monthly electricity bill, roof space, and AC load with the ideal kW solar array.",
      author: "Farhana Rahman",
      date: "18 November, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
      alt: "Residential rooftop solar sizing guide",
      content: [
        "Choosing the right solar system size is the single most important factor in maximizing your return on investment. Oversizing wastes capital on uncredited surplus, while undersizing leaves high utility bills on the table.",
        "Start by reviewing your past 12 months of electricity bills to calculate your average monthly kWh usage. Pay special attention to peak summer air-conditioning months, as solar output naturally peaks during the same sunny season.",
        "Next, account for future additions—such as an electric vehicle, extra bedrooms, or shifting from gas to electric cooking—so your inverter has enough headroom to expand cleanly.",
      ],
      blockquote:
        "A properly sized 6 kW to 10 kW home solar system typically offsets 60%–85% of annual electricity bills and pays for itself in under 5 years.",
      bulletPoints: [
        "Audit 12 months of utility kWh consumption, not just one mild month",
        "Check unobstructed south-facing roof area and nearby tree shading",
        "Choose a hybrid-ready inverter if you plan to add batteries later",
        "Verify local net-metering export limits before finalizing kW capacity",
      ],
      tags: ["Residential Solar", "Solar Sizing", "Home Savings"],
    },
    {
      slug: "hybrid-battery-storage-commercial-resilience",
      category: "Solar Benefits",
      title: "Why Hybrid Battery Storage Is Changing Commercial Energy Resilience",
      excerpt:
        "Discover how LFP battery banks slash peak demand charges and replace noisy diesel generators for modern businesses.",
      author: "Mei-Lin Chen",
      date: "10 November, 2026",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      alt: "Commercial hybrid solar battery storage system",
      content: [
        "For years, commercial solar was strictly a daytime bill-reducer. When the utility grid failed, standard grid-tied inverters automatically shut down for safety—forcing businesses back onto expensive diesel generators.",
        "Modern lithium-iron-phosphate (LFP) hybrid battery storage has completely changed that equation. With falling battery costs and 6,000+ cycle lifespans, businesses can now store cheap midday sunshine and discharge it during peak evening tariffs or grid outages.",
        "Beyond cost savings, instant sub-20ms switchover protects sensitive CNC machinery, cold storage compressors, and server rooms from voltage sags.",
      ],
      blockquote:
        "Pairing commercial solar with LFP storage turns your roof into a silent, 24/7 clean power plant that protects both uptime and profit margins.",
      bulletPoints: [
        "Eliminate peak demand surcharges with automated battery discharge",
        "Cut diesel generator runtime and maintenance costs by up to 60%",
        "Instant millisecond failover keeps critical equipment online",
        "Modular racks scale cleanly as your facility grows",
      ],
      tags: ["Battery Storage", "Commercial Solar", "Energy Resilience"],
    },
    {
      slug: "5-things-check-before-choosing-solar-epc-partner",
      category: "Installation Guide",
      title: "5 Things to Check Before Choosing a Solar EPC Partner for Your Facility",
      excerpt:
        "Avoid common pitfalls by evaluating engineering depth, tier-1 warranties, structural safety, and O&M support.",
      author: "Rafiqul Islam",
      date: "2 November, 2026",
      readTime: "4 min read",
      image: "/images/people/solar-installers.jpg",
      alt: "Asian solar engineers installing panels on a commercial roof",
      content: [
        "A solar power plant is a 25-year infrastructure asset. While upfront price matters, cutting corners on mounting hardware, cabling, or engineering design quickly leads to roof leaks and underperforming output.",
        "Before signing an EPC contract, always request a full PVsyst yield simulation, structural wind-load calculations, and verified tier-1 manufacturer serial warranties.",
        "Equally important is post-installation O&M: make sure your partner provides live monitoring and has a local engineering team ready to respond if an inverter ever throws a fault.",
      ],
      blockquote:
        "The cheapest solar quote is rarely the lowest cost per kilowatt-hour over 25 years—engineering quality is what protects your yield.",
      bulletPoints: [
        "Verify Tier-1 panel & inverter manufacturer warranties",
        "Inspect waterproof non-penetrating mounting clamp specs",
        "Demand transparent PVsyst generation forecasts",
        "Confirm local O&M service SLA and spare-parts availability",
        "Visit at least one completed reference site before signing",
      ],
      tags: ["EPC Guide", "Industrial Solar", "Quality Standards"],
    },
    {
      slug: "understanding-net-metering-sell-surplus-solar",
      category: "Policy & Savings",
      title: "Understanding Net-Metering: How Your Roof Earns Credits From the Grid",
      excerpt:
        "Learn how bi-directional meters track exported solar electricity and reduce your nighttime utility charges.",
      author: "Nusrat Jahan",
      date: "24 October, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
      alt: "Solar panels exporting clean energy to the grid",
      content: [
        "On sunny afternoons, your solar array often generates more electricity than your home or office uses in real time. With net-metering, none of that clean energy goes to waste.",
        "A bi-directional utility meter measures every kilowatt-hour you export to the grid and credits it against the electricity you draw at night—dramatically shrinking your net monthly bill.",
      ],
      blockquote:
        "Net-metering essentially turns the utility grid into a giant virtual battery for your daytime solar surplus.",
      bulletPoints: [
        "Export excess daytime energy automatically",
        "Offset nighttime and cloudy-day grid usage",
        "dalo handles the entire utility application and meter swap",
      ],
      tags: ["Net-Metering", "Solar Savings", "Grid Policy"],
    },
    {
      slug: "solar-panel-cleaning-maintenance-boost-yield",
      category: "Maintenance",
      title: "How Routine Solar Panel Maintenance Can Boost Output by Up to 20%",
      excerpt:
        "Why dust buildup and unnoticed shading silently erode ROI—and how simple seasonal care keeps arrays performing.",
      author: "Mehedi Hasan",
      date: "14 October, 2026",
      readTime: "4 min read",
      image: "/images/people/site-assessment.jpg",
      alt: "Asian solar engineer checking rooftop solar performance",
      content: [
        "Even the highest-efficiency monocrystalline modules lose output when covered in urban dust, pollen, or bird droppings. Across dry months, soiling losses can quietly climb to 15%–20%.",
        "Using soft brushes and deionized water early in the morning—never abrasive detergents or high-pressure jets—keeps glass anti-reflective coatings pristine for decades.",
      ],
      blockquote:
        "A 30-minute quarterly inspection and clean often recovers thousands of kilowatt-hours over a commercial system's lifetime.",
      bulletPoints: [
        "Clean panels early morning or late evening when glass is cool",
        "Avoid harsh chemicals that strip anti-reflective coatings",
        "Check inverter alerts monthly via the dalo mobile app",
      ],
      tags: ["Maintenance", "O&M", "Solar Efficiency"],
    },
    {
      slug: "esg-compliance-factories-switching-to-solar",
      category: "Industrial Solar",
      title: "ESG Compliance Made Practical: Why Export Factories Are Going Solar",
      excerpt:
        "How rooftop solar lowers manufacturing costs while satisfying international sustainability audits.",
      author: "Tanvir Ahmed",
      date: "5 October, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
      alt: "Clean industrial solar energy for ESG compliance",
      content: [
        "Global apparel, electronics, and food buyers increasingly require verifiable Scope 2 carbon reductions from their manufacturing partners.",
        "On-site rooftop solar is one of the rare ESG initiatives that simultaneously strengthens audit compliance and directly improves EBITDA through lower electricity costs.",
      ],
      blockquote:
        "Going solar isn't just green compliance—it is a competitive margin advantage for export-driven factories.",
      bulletPoints: [
        "Verifiable Scope 2 emissions reduction certificates",
        "Immediate reduction in per-unit energy cost",
        "Zero-CAPEX solar leasing options preserve working capital",
      ],
      tags: ["ESG", "Industrial Solar", "Sustainability"],
    },
  ] as BlogPost[],

  gallery: [
    {
      src: "/images/people/engineers-inspecting.jpg",
      alt: "dalo Asian solar engineers inspecting rooftop array",
      caption: "Field Engineering Quality Audit",
    },
    {
      src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
      alt: "Utility-scale solar array under clear blue sky",
      caption: "Utility-Scale Solar Array",
    },
    {
      src: "/images/people/solar-installers.jpg",
      alt: "dalo Asian technicians mounting solar panels",
      caption: "Precision Panel Mounting",
    },
    {
      src: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
      alt: "Modern home with sleek rooftop solar installation",
      caption: "Residential Rooftop Solar",
    },
    {
      src: "/images/people/about-solar-team.jpg",
      alt: "dalo Asian female project engineer at solar plant",
      caption: "Commercial Commissioning",
    },
    {
      src: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
      alt: "Commercial warehouse rooftop solar panels",
      caption: "Commercial Rooftop Grid",
    },
    {
      src: "/images/people/site-assessment.jpg",
      alt: "dalo Asian engineer performing digital site assessment",
      caption: "3D Digital Site Assessment",
    },
    {
      src: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      alt: "High-efficiency monocrystalline photovoltaic panels",
      caption: "Tier-1 Monocrystalline Cells",
    },
    {
      src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
      alt: "Clean renewable energy horizon",
      caption: "Sustainable Energy Infrastructure",
    },
  ],

  videos: [
    {
      title: "Inside a 2.4 MW Industrial Rooftop Solar Commissioning",
      duration: "03:45",
      thumbnail:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    {
      title: "How dalo Engineers Design Zero-Leakage Rooftop Arrays",
      duration: "04:12",
      thumbnail: "/images/people/engineers-inspecting.jpg",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    {
      title: "Hybrid LFP Battery Storage: Instant Blackout Protection Demo",
      duration: "02:58",
      thumbnail:
        "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=80",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    {
      title: "Homeowner Walkthrough: 65% Bill Reduction in Month One",
      duration: "03:20",
      thumbnail:
        "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    {
      title: "Commercial Solar Carports + EV Fast Charging Showcase",
      duration: "05:05",
      thumbnail:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    {
      title: "Meet the dalo Field Engineering & O&M Team",
      duration: "02:40",
      thumbnail: "/images/people/solar-installers.jpg",
      embedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
  ],

  faqCategories: [
    {
      id: "general",
      title: "General Questions",
      items: [
        {
          question: "What is solar energy and how does it work?",
          answer:
            "Solar panels capture sunlight using photovoltaic (PV) cells and convert it into direct current (DC) electricity. A smart inverter converts DC into standard AC electricity to power your home or business.",
        },
        {
          question: "Does solar work during cloudy days or monsoon season?",
          answer:
            "Yes. Modern monocrystalline panels still harvest diffused daylight on overcast days, while hybrid batteries or net-metering keep your power completely uninterrupted.",
        },
        {
          question: "How long do dalo solar panels last?",
          answer:
            "Tier-1 solar panels carry a 25-year linear performance warranty and typically keep generating clean electricity for 30+ years.",
        },
      ],
    },
    {
      id: "installation",
      title: "Installation & Process",
      items: [
        {
          question: "How long does residential installation take?",
          answer:
            "Once site assessment and permits are approved, physical rooftop installation typically completes within 1 to 3 days.",
        },
        {
          question: "Will mounting hardware damage my roof or cause leaks?",
          answer:
            "No. We use non-penetrating clamps on metal roofs and waterproof flashed anchoring on concrete roofs, backed by our workmanship warranty.",
        },
        {
          question: "Do you handle utility net-metering approvals?",
          answer:
            "Yes—dalo manages all engineering drawings, safety documentation, and utility bi-directional meter approvals on your behalf.",
        },
      ],
    },
    {
      id: "costs",
      title: "Costs & Savings",
      items: [
        {
          question: "How much can I save on electricity bills?",
          answer:
            "Most residential and commercial clients cut monthly utility bills by 40% to 75%, achieving full system payback in 3.5 to 5.5 years.",
        },
        {
          question: "Are flexible financing or monthly plans available?",
          answer:
            "Yes. We offer outright CAPEX purchase, monthly installment plans, and commercial OPEX solar leasing so you can start saving immediately.",
        },
      ],
    },
    {
      id: "maintenance",
      title: "Maintenance & Performance",
      items: [
        {
          question: "What routine maintenance do solar panels require?",
          answer:
            "Solar systems have no moving parts. Periodic rinsing to clear dust and an annual checkup keep output at peak efficiency.",
        },
        {
          question: "How do I track my daily solar generation?",
          answer:
            "Every dalo system includes a live mobile and web monitoring dashboard showing real-time kW generation, battery level, and monthly savings.",
        },
      ],
    },
  ],

  contact: {
    mapEmbedUrl:
      "https://www.google.com/maps?q=The+Premium+Homes+Ltd,+Land+View+Commercial+Center,+28+Gulshan+North+C/A,+Dhaka+1212&z=17&output=embed",
  },
} as const;
