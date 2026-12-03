/**
 * GLOBAL SITE, SEO & CONTENT CONFIGURATION
 * ----------------------------------------
 * Edit text, contact details, links, SEO metadata, or toggle any section on/off
 * from this single file.
 * Note: All human portraits use local Asian/South Asian photos in /public/images/people/.
 */

export const siteConfig = {
  seo: {
    siteUrl: "https://dalobd.com",
    title: "Dalo — Smart Solar & Renewable Energy Solutions",
    titleTemplate: "%s | Dalo Solar",
    description:
      "Dalo delivers reliable residential, commercial, and industrial solar power systems, battery storage, and end-to-end installation engineered for maximum savings.",
    keywords: [
      "Dalo solar",
      "solar energy solutions",
      "residential solar panels",
      "commercial solar installation",
      "industrial solar power",
      "solar battery storage",
      "renewable energy company",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    locale: "en_US",
    twitterHandle: "@daloenergy",
  },

  company: {
    name: "Dalo",
    legalName: "Dalo Renewable Energy Ltd.",
    tagline: "Powering homes and businesses with clean, reliable solar energy.",
    phone: "+880 1700-550194",
    phoneHref: "tel:+8801700550194",
    email: "info@daloenergy.com",
    emailHref: "mailto:info@daloenergy.com",
    address: "12 Kemal Ataturk Ave, Dhaka 1212",
    officeHours: "Saturday – Thursday, 9:30 AM – 6:30 PM",
    copyright: `Copyright © ${new Date().getFullYear()} Dalo. All Rights Reserved.`,
    socials: [
      { label: "Facebook", href: "https://facebook.com" },
      { label: "X", href: "https://x.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },

  /**
   * Toggle any Home page section to `false` to hide it immediately without deleting code.
   */
  sections: {
    hero: true,
    partners: false,
    about: true,
    services: true,
    metrics: true,
    howItWorks: true,
    impact: true,
    featuredProjects: true,
    calculator: true,
    pricing: true,
    testimonials: true,
    faq: true,
    blogs: true,
    finalCta: true,
  },

  partners: {
    label: "Engineered with Tier-1 Global Solar Technology & Standards",
    items: [
      { name: "LONGi Solar", tag: "Tier-1 Modules" },
      { name: "JinkoSolar", tag: "N-Type Cells" },
      { name: "Huawei FusionSolar", tag: "Smart Inverters" },
      { name: "Sungrow Power", tag: "Hybrid Storage" },
      { name: "JA Solar", tag: "High Efficiency" },
      { name: "IEC 61215", tag: "Safety Certified" },
      { name: "ISO 9001", tag: "Quality Assured" },
      { name: "SREDA Aligned", tag: "Net-Metering Ready" },
    ],
  },

  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Blogs", href: "/blogs" },
    ],
    pagesDropdown: [
      { label: "Projects", href: "/projects" },
      { label: "Our Team", href: "/team" },
      { label: "Pricing Plan", href: "/pricing" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Image Gallery", href: "/gallery" },
      { label: "Video Gallery", href: "/videos" },
      { label: "FAQs", href: "/faqs" },
    ],
    contactLink: { label: "Contact Us", href: "/contact" },
    cta: {
      label: "Contact Us",
      href: "/contact",
    },
  },

  hero: {
    eyebrow: "Solar Energy For Tomorrow",
    headlineParts: {
      beforeFirst: "Harnessing",
      betweenFirstAndSecond: "The Power Of The",
      betweenSecondAndThird: "Sun To Build A Sustainable",
      afterThird: "Future",
    },
    subtext:
      "We engineer, install, and maintain high-efficiency solar power systems for homes, businesses, and industries—delivering clean energy, lower bills, and long-term reliability.",
    primaryCta: {
      label: "Get Free Consultation",
      href: "/contact",
    },
    videoCta: {
      label: "Watch Our Story",
      youtubeEmbedUrl: "https://www.youtube.com/embed/1kUE0BZtTRc?autoplay=1",
    },
    heroImage: {
      src: "/images/hero/hero-bg.jpg",
      alt: "Clean energy horizon with wind turbines, city skyline, and rooftop solar panels",
    },
    heroEngineers: {
      src: "/images/hero/hero-engineers.png",
      alt: "Dalo South Asian solar engineers collaborating with a digital tablet",
    },
    quickHighlights: [
      { value: "25-Yr", label: "Performance Warranty" },
      { value: "99.4%", label: "System Uptime" },
      { value: "40%+", label: "Avg. Bill Savings" },
    ],
  },

  about: {
    eyebrow: "About Our Company",
    heading: "Empowering homes and businesses with reliable solar energy solutions",
    customerStat: {
      label: "Happy Customers",
      value: "2.8k+",
      subtitle: "Satisfied Customers Nationwide",
      avatars: [
        "/images/people/client-1.jpg",
        "/images/people/client-2.jpg",
        "/images/people/client-3.jpg",
      ],
    },
    awardCard: {
      year: "2025",
      tags: ["Certified", "Awarded"],
      title: "Best Solar Energy Company Award",
    },
    centerImage: {
      src: "/images/people/engineers-inspecting.jpg",
      alt: "Dalo Asian solar engineers inspecting commercial photovoltaic panels",
    },
    description:
      "At Dalo, we combine tier-1 photovoltaic technology with precision engineering to make clean solar power effortless, transparent, and financially rewarding from day one.",
    cta: {
      label: "More About Us",
      href: "/about",
    },
    bullets: [
      "Certified IEC-grade engineering & safety standards",
      "Real-time smart energy monitoring & lifetime support",
    ],
    mission: {
      title: "Our Mission",
      text: "To accelerate the transition to affordable renewable energy by delivering smart solar installations built to perform for decades.",
    },
    badges: [
      "Renewable Energy",
      "Residential Solar",
      "Sustainable Energy",
      "Solar Battery Storage",
    ],
    miniCta: {
      text: "Let's make something great work together.",
      linkLabel: "Get Free Quote",
      href: "/contact",
    },
  },

  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: "Why homes and industries trust Dalo solar",
    description:
      "We combine bankable tier-1 photovoltaic hardware, certified local engineering, and transparent performance guarantees so your investment pays off for decades.",
    image: {
      src: "/images/people/about-solar-team.jpg",
      alt: "Dalo South Asian solar project engineer reviewing clean energy plans",
    },
    badge: {
      value: "99.4%",
      label: "Verified System Uptime",
    },
    features: [
      {
        title: "Tier-1 Solar Hardware",
        description:
          "High-efficiency monocrystalline panels and IEC-certified inverters engineered for maximum output in tropical climates.",
        icon: "cpu" as const,
      },
      {
        title: "25-Year Warranty",
        description:
          "Backed by a 25-year linear performance guarantee and weatherproof structural workmanship coverage.",
        icon: "shield" as const,
      },
      {
        title: "24/7 Smart Monitoring",
        description:
          "Track real-time kW generation, battery storage, and monthly bill savings right from your phone.",
        icon: "activity" as const,
      },
      {
        title: "Fast 3–5 Year Payback",
        description:
          "Slash electricity bills by 40%–75% from month one with transparent ROI modeling and flexible financing.",
        icon: "trending" as const,
      },
    ],
  },

  services: {
    eyebrow: "Our Services",
    heading: "Comprehensive solar solutions for every energy need",
    items: [
      {
        title: "Residential Solar Solutions",
        description:
          "Custom rooftop solar arrays engineered to slash monthly home electricity bills while boosting property value and energy independence.",
        image:
          "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=800&q=80",
        alt: "Modern home with sleek rooftop solar panels",
        icon: "home" as const,
        href: "/services/residential-solar-solutions",
      },
      {
        title: "Commercial Solar Solutions",
        description:
          "High-yield solar systems tailored for offices, warehouses, and retail spaces to lock in predictable operating costs and ESG targets.",
        image:
          "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=800&q=80",
        alt: "Commercial building rooftop equipped with solar panels",
        icon: "building" as const,
        href: "/services/commercial-solar-solutions",
      },
      {
        title: "Industrial Solar Power Projects",
        description:
          "Utility-grade, turnkey solar plants and battery microgrids designed for continuous heavy-load manufacturing and industrial facilities.",
        image:
          "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80",
        alt: "Large-scale industrial renewable energy installation",
        icon: "factory" as const,
        href: "/services/industrial-solar-power-projects",
      },
    ],
    trustBar: {
      text: "Where smart solar design meets powerful clean energy results —",
      linkLabel: "View All Services",
      href: "/services",
      rating: "4.9/5",
      reviewsText: "Over 4,200 Reviews",
    },
  },

  metrics: {
    eyebrow: "What We Do",
    heading: "Providing end-to-end solar power solutions",
    description:
      "From feasibility audits and custom 3D shading analysis to grid interconnection and proactive maintenance, Dalo handles every stage under one roof.",
    cta: {
      label: "Explore Projects",
      href: "/projects",
    },
    cards: [
      {
        title: "Residential Solar Solutions",
        target: 2.8,
        decimals: 1,
        suffix: "k+",
        caption: "Panels Installed",
        icon: "sun" as const,
      },
      {
        title: "Commercial Solar Solutions",
        target: 10,
        decimals: 0,
        suffix: "K+",
        caption: "MWh Clean Energy",
        icon: "zap" as const,
      },
      {
        title: "Industrial Solar Projects",
        target: 3.5,
        decimals: 1,
        suffix: "K+",
        caption: "Projects Delivered",
        icon: "shield" as const,
      },
      {
        title: "Installation & Commissioning",
        target: 2.5,
        decimals: 1,
        suffix: "K",
        caption: "Happy Clients",
        icon: "users" as const,
      },
    ],
    sideImage: {
      src: "/images/sections/what-we-do-solar.jpg",
      alt: "Sunlit utility-scale solar farm with deep-blue panels in golden hour light",
    },
    miniCta: {
      text: "Let's make something great work together.",
      linkLabel: "Get Free Quote",
      href: "/contact",
    },
  },

  howItWorks: {
    eyebrow: "How It Works",
    heading: "How our solar system works",
    subtext:
      "A clear, four-step engineering workflow that takes you from initial energy audit to clean power generation without delays.",
    steps: [
      {
        step: "Step 01",
        title: "Site Assessment",
        description:
          "We evaluate roof orientation, shading, structural integrity, and historical electricity usage.",
        image: "/images/people/site-assessment.jpg",
        alt: "Asian solar engineer performing rooftop site assessment",
        mask: "clover" as const,
      },
      {
        step: "Step 02",
        title: "Custom Solar Design",
        description:
          "Our engineers model an optimal panel layout, inverter sizing, and battery storage blueprint.",
        image:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80",
        alt: "Custom solar system engineering layout",
        mask: "flower" as const,
      },
      {
        step: "Step 03",
        title: "Professional Installation",
        description:
          "Certified technicians install tier-1 hardware cleanly, safely, and fully compliant with local codes.",
        image: "/images/people/solar-installers.jpg",
        alt: "Certified Asian solar technicians installing rooftop panels",
        mask: "petal" as const,
      },
      {
        step: "Step 04",
        title: "Testing & Commissioning",
        description:
          "We inspect output, activate grid net-metering, and hand over live app monitoring.",
        image:
          "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=600&q=80",
        alt: "Testing and commissioning solar energy inverter",
        mask: "clover" as const,
      },
    ],
  },

  impact: {
    eyebrow: "Our Impact",
    heading: "Proven results from years of solar expertise",
    description:
      "Every Dalo installation is tracked for real-world generation efficiency, carbon offset, and long-term return on investment across residential and industrial grids.",
    bars: [
      { label: "Site Assessment & Yield Accuracy", percentage: 96 },
      { label: "On-Time Installation & Grid Approval", percentage: 92 },
    ],
    cta: {
      label: "Contact Us",
      href: "/contact",
    },
    mapStat: {
      value: "10K+",
      label: "Panels Installed",
    },
    mapPins: [
      { label: "North America", top: "34%", left: "22%" },
      { label: "Europe", top: "28%", left: "50%" },
      { label: "South Asia", top: "46%", left: "69%" },
      { label: "Middle East", top: "44%", left: "58%" },
      { label: "Australia", top: "72%", left: "81%" },
    ],
  },

  pricing: {
    eyebrow: "Our Pricing Plan",
    heading: "Flexible solar plans designed for maximum savings",
    plans: [
      {
        name: "Basic Solar Plan",
        price: "BDT 599",
        period: "/Monthly",
        description:
          "Smart entry-level rooftop solar package built to offset everyday household power.",
        idealFor: "Ideal For Small Homes",
        featured: false,
        features: [
          "5 kW Tier-1 Monocrystalline Array",
          "Smart Mobile Energy Monitoring",
          "Standard Grid-Tie Inverter Included",
          "10-Year Workmanship Warranty",
        ],
        ctaLabel: "Get Started With Plan",
        href: "/contact",
      },
      {
        name: "Standard Solar Plan",
        price: "BDT 799",
        period: "/Monthly",
        description:
          "Balanced high-output solar + hybrid inverter setup for growing families and EV charging.",
        idealFor: "Ideal For Medium Homes & Offices",
        featured: true,
        features: [
          "10 kW High-Efficiency Panel Array",
          "Hybrid Inverter + Battery Ready",
          "Priority Maintenance & Diagnostics",
          "25-Year Performance Guarantee",
        ],
        ctaLabel: "Get Started With Plan",
        href: "/contact",
      },
      {
        name: "Premium Solar Plan",
        price: "BDT 1,199",
        period: "/Monthly",
        description:
          "Complete energy independence with lithium battery storage and 24/7 backup protection.",
        idealFor: "Ideal For Large Homes & Commercial",
        featured: false,
        features: [
          "15 kW+ Custom Commercial Array",
          "Integrated Lithium Battery Backup",
          "Dedicated Energy Consultant",
          "25-Year All-Inclusive Coverage",
        ],
        ctaLabel: "Get Started With Plan",
        href: "/contact",
      },
    ],
    guarantees: [
      "Get 30 day free consultation & audit",
      "No hidden fees or surprise charges",
      "Flexible financing — cancel anytime before install",
    ],
  },

  testimonials: {
    eyebrow: "Our Testimonials",
    heading: "What our customers say about solar solutions",
    items: [
      {
        title: "Reliable And Professional Team",
        quote:
          "Dalo handled our entire commercial rooftop transition ahead of schedule. Our daytime electricity bills dropped by 58% within the very first billing cycle.",
        name: "Farhana Kabir",
        role: "Operations Director, Commercial Client",
        avatar: "/images/people/client-1.jpg",
      },
      {
        title: "Seamless Installation Experience",
        quote:
          "From site assessment to utility net-metering approval, every detail was transparent. The monitoring app makes tracking our solar generation effortless.",
        name: "Vikram Singh",
        role: "Industrial Plant Manager",
        avatar: "/images/people/client-2.jpg",
      },
      {
        title: "Clean Design & Real Savings",
        quote:
          "Our home system looks sleek on the roof and powered us right through two neighborhood grid outages thanks to the Dalo battery storage unit.",
        name: "Nabila Chowdhury",
        role: "Residential Homeowner",
        avatar: "/images/people/client-3.jpg",
      },
      {
        title: "Outstanding Post-Install Support",
        quote:
          "Even a year after commissioning, Dalo's engineering team proactively checks system output and keeps our panels performing at peak efficiency.",
        name: "Tariqul Alam",
        role: "Facility Owner, Warehouse Client",
        avatar: "/images/people/client-4.jpg",
      },
    ],
    trustBar: {
      text: "Where smart solar design meets powerful clean energy results —",
      linkLabel: "View All Testimonials",
      href: "/testimonials",
      rating: "4.9/5",
      reviewsText: "Our 4,200+ Reviews",
    },
  },

  faq: {
    eyebrow: "Frequently Asked Questions",
    heading: "Common questions about our solar power services",
    description:
      "Everything you need to know about solar efficiency, installation timelines, battery storage, and long-term maintenance.",
    supportCard: {
      title: "Have More Questions? We're Here To Help",
      text: "Speak directly with a certified Dalo solar engineer for a custom roof and savings estimate.",
      ctaLabel: "See All Questions",
      href: "/faqs",
    },
    items: [
      {
        question: "What is solar energy and how does it work?",
        answer:
          "Solar panels capture sunlight using photovoltaic (PV) cells and convert it into direct current (DC) electricity. A smart inverter then converts DC into alternating current (AC) power to run your home or business appliances seamlessly.",
      },
      {
        question: "How much can I save by switching to Dalo solar?",
        answer:
          "Most residential and commercial customers reduce their electricity bills by 40% to 70% immediately, with full system payback typically achieved within 4 to 6 years—followed by decades of virtually free clean power.",
      },
      {
        question: "How long does the complete installation process take?",
        answer:
          "Once site assessment and permits are approved, physical installation for residential systems typically takes 1 to 3 days. Commercial and industrial installations are scheduled to minimize operational downtime.",
      },
      {
        question: "What maintenance do solar panels require?",
        answer:
          "Solar panels have no moving parts and require minimal upkeep—usually just periodic rinsing and an annual performance check. Our monitoring app alerts you automatically if output ever dips.",
      },
      {
        question: "Does solar work during cloudy days or at night?",
        answer:
          "Panels still generate electricity on overcast days from diffused sunlight. At night, your property automatically draws stored power from a Dalo lithium battery or seamlessly uses utility grid credits via net-metering.",
      },
    ],
  },

  blogs: {
    eyebrow: "Latest Blogs",
    heading: "Insights, trends and updates from the solar industry",
    description:
      "Practical guides on solar ROI, battery storage technology, government incentives, and clean energy engineering.",
    cta: {
      label: "View All Blogs",
      href: "/blogs",
    },
    posts: [
      {
        category: "Residential Solar",
        title: "How to Size the Right Rooftop Solar System for Your Home in 2026",
        image:
          "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=800&q=80",
        alt: "Residential rooftop solar array guide",
        href: "/blogs/size-right-rooftop-solar-system-2026",
      },
      {
        category: "Solar Benefits",
        title: "Why Hybrid Battery Storage Is Changing Commercial Energy Resilience",
        image:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
        alt: "Commercial solar battery storage insights",
        href: "/blogs/hybrid-battery-storage-commercial-resilience",
      },
      {
        category: "Installation Guide",
        title: "5 Things to Check Before Choosing a Solar EPC Partner for Your Facility",
        image: "/images/people/solar-installers.jpg",
        alt: "Asian solar installation crew on commercial roof",
        href: "/blogs/5-things-check-before-choosing-solar-epc-partner",
      },
    ],
  },

  footer: {
    aboutText:
      "Dalo is a clean-energy engineering company delivering smart, high-efficiency solar installations and battery storage for homes, businesses, and industries.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Our Team", href: "/team" },
      { label: "Latest Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact" },
    ],
    serviceLinks: [
      { label: "Residential Solar Solutions", href: "/services/residential-solar-solutions" },
      { label: "Commercial Solar Solutions", href: "/services/commercial-solar-solutions" },
      { label: "Industrial Solar Projects", href: "/services/industrial-solar-power-projects" },
      { label: "Solar Battery Storage", href: "/services/solar-battery-storage" },
      { label: "Hybrid Solar Systems", href: "/services/hybrid-solar-systems" },
      { label: "Solar System Maintenance", href: "/services/solar-system-maintenance" },
    ],
    newsletter: {
      title: "Subscribe To Newsletter",
      description:
        "Get clean energy insights, solar savings tips, and Dalo project updates straight to your inbox.",
      placeholder: "Enter Email Address *",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
