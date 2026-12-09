import { NavLink, CapabilityItem, ServiceOfferingItem, ProcessStep, ProjectConcept, ImpactPillar, FaqItem } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Deep-Dive", href: "#engine" },
  { label: "Process", href: "#process" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_WORDS = [
  "DESIGN",
  "DEVELOPMENT",
  "MARKETING",
  "OPTIMIZATION",
  "GROWTH",
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "web-development",
    icon: "⌘",
    title: "Website development",
    description: "Fast, responsive and thoughtfully designed websites that make your business easier to discover, trust and choose.",
    linkText: "Build your website",
    linkHref: "#contact",
    features: [
      "Custom responsive architecture",
      "Next.js & modern frontend stack",
      "Core Web Vitals optimization",
      "Conversion-focused user flows"
    ],
    metrics: "< 1s page load times"
  },
  {
    id: "digital-marketing",
    icon: "↗",
    title: "Digital marketing",
    description: "Purposeful campaigns across Meta and Google that put your offer in front of the right people.",
    linkText: "Reach your audience",
    linkHref: "#contact",
    features: [
      "Meta Ads (Facebook & Instagram)",
      "Google Search & Performance Max",
      "Full-funnel audience retargeting",
      "A/B creative testing & analytics"
    ],
    metrics: "Targeted qualified ROAS"
  },
  {
    id: "seo-optimization",
    icon: "⌕",
    title: "SEO optimization",
    description: "Technical, on-page and local SEO foundations that help customers find you when it matters.",
    linkText: "Improve visibility",
    linkHref: "#contact",
    features: [
      "Technical site audit & structured data",
      "High-intent keyword architecture",
      "Local Google Business Profile optimization",
      "Semantic content recommendations"
    ],
    metrics: "Organic search momentum"
  },
  {
    id: "brand-creative",
    icon: "✳",
    title: "Brand & creative",
    description: "Consistent visual identities and social content that give your business a distinctive voice.",
    linkText: "Shape your brand",
    linkHref: "#contact",
    features: [
      "Visual identity & design systems",
      "Brand messaging & positioning",
      "High-converting ad creative",
      "Social media assets & guidelines"
    ],
    metrics: "Distinct brand presence"
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand your goals, needs, brand positioning and target audience.",
    focus: "Discovery & Audit",
    deliverable: "Business & Digital Brief",
  },
  {
    step: "02",
    title: "Plan",
    description: "Define the system architecture, visual direction, scope and timeline.",
    focus: "Architecture & Roadmap",
    deliverable: "Wireframes & Technical Plan",
  },
  {
    step: "03",
    title: "Create",
    description: "Design interfaces, engineer responsive code and build campaign assets.",
    focus: "Design & Engineering",
    deliverable: "Interactive Build & QA",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Launch with confidence, configure integrations and support your growth.",
    focus: "Launch & Continuity",
    deliverable: "Live Deployment & Handover",
  },
];

export const PROJECTS: ProjectConcept[] = [
  {
    id: "bhavatarini-catering",
    category: "Website Development · Enquiry Experience",
    title: "Bhavatarini Catering Service",
    description:
      "A business website experience designed and built to showcase traditional South Indian catering menus, packages and streamline direct client enquiries.",
    tags: "WEBSITE DEVELOPMENT · ENQUIRY EXPERIENCE",
    theme: "bhavatarini",
    browserTitle: "Bhavatarini Catering Service",
    browserSubtitle: "Good Food. Beautifully Served. Every Occasion.",
    isConcept: false,
    previewImage: "/images/projects/bhavatarini-showcase.jpg",
    secondaryImage: "/images/traditional-meals.jpg",
    techLabels: ["Responsive UI", "Menu Presentation", "Enquiry Workflow"],
    highlights: [
      "Split-panel hero pairing brand editorial typography with culinary photography",
      "Clear corporate & event catering request-a-quote journey",
      "Responsive layout tailored for desktop and mobile discovery",
    ],
  },
  {
    id: "velavan-catering",
    category: "Website Development · Gallery & Bilingual UI",
    title: "Velavan Catering Service",
    description:
      "A responsive hospitality website featuring celebration banquet storytelling, curated event photography galleries, and streamlined enquiry pathways.",
    tags: "WEBSITE DEVELOPMENT · MENU EXPERIENCE",
    theme: "velavan",
    browserTitle: "Velavan Catering Service",
    browserSubtitle: "Moments We've Catered.",
    isConcept: false,
    previewImage: "/images/projects/velavan-gallery.jpg",
    secondaryImage: "/images/velavan-preview.png",
    techLabels: ["Editorial Gallery", "Responsive Web", "Enquiry Integration"],
    highlights: [
      "Curated asymmetric visual gallery highlighting hospitality & feast setups",
      "Structured story, services, clients, and menu navigation",
      "Dual-language accessibility selector and instant enquiry prompt",
    ],
  },
  {
    id: "personal-portfolio",
    category: "UI / UX Design · Concept Project",
    title: "Kaelen Ross (Concept)",
    description:
      "A personal portfolio concept exploring refined typography, architectural dark-mode presentation, and modular case study interaction design.",
    tags: "UI / UX DESIGN · CONCEPT PROJECT",
    theme: "portfolio",
    browserTitle: "Kaelen Ross Studio",
    browserSubtitle: "Product Design & Digital Systems Concept",
    isConcept: true,
    techLabels: ["UI / UX Design", "Editorial Concept", "Interaction Study"],
    highlights: [
      "Exploratory visual concept focused on editorial hierarchy and pacing",
      "Interactive dark-surface layout pairing monospace metadata with clean grids",
      "Clearly labeled concept study demonstrating studio UI direction",
    ],
  },
];

export const IMPACT_PILLARS: ImpactPillar[] = [
  {
    number: "01",
    title: "Clear communication and project visibility",
    description: "Transparent roadmaps, scheduled updates, and direct access to the team working on your product.",
  },
  {
    number: "02",
    title: "Responsive experiences across devices",
    description: "Engineered pixel-perfect on mobile, tablet, and widescreen desktops for flawless retention.",
  },
  {
    number: "03",
    title: "Search-friendly technical foundations",
    description: "Clean HTML semantics, schema markup, and speed metrics built from line one.",
  },
  {
    number: "04",
    title: "Performance-aware campaign thinking",
    description: "Every dollar and visual designed to convert attention into qualified pipeline inquiries.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does AXY Technologies approach new client partnerships?",
    answer:
      "We begin with a discovery dialogue to understand your current positioning, revenue goals, and target demographic. Rather than offering one-size-fits-all packages, we assemble a focused roadmap combining engineering, creative, and performance marketing tailored specifically to your stage of growth.",
  },
  {
    question: "Can we combine website development with marketing and SEO?",
    answer:
      "Yes, that is our primary strength as a connected digital partner. When your website architecture is designed from day one to align with your paid campaigns and organic search strategy, you avoid conversion leaks and achieve significantly higher return on investment.",
  },
  {
    question: "What is the typical timeline for a complete digital project?",
    answer:
      "Most core web and digital launch projects run between 3 to 6 weeks, structured across our five-stage framework: Discover, Plan, Create, Launch, and Improve. We operate in transparent weekly sprints so you see tangible progress at every milestone.",
  },
  {
    question: "How do you track, optimize, and report campaign performance?",
    answer:
      "We implement comprehensive event telemetry across Google Analytics 4, Meta Conversions API, and custom conversion tracking dashboards. You receive transparent weekly and monthly reporting highlighting tangible business metrics — lead inquiries, conversion rates, and acquisition costs.",
  },
  {
    question: "Do you offer ongoing post-launch maintenance and support?",
    answer:
      "Yes. Once your solution goes live, we provide continuous monitoring, hosting optimization, technical maintenance, security patching, and iterative feature enhancements to ensure your platform keeps pacing your business growth.",
  },
];

export const SERVICES_OFFERINGS: ServiceOfferingItem[] = [
  {
    id: "website-development",
    number: "01",
    category: "Core Web Solutions",
    badge: "PRIMARY DEVELOPMENT OFFERING",
    title: "Website Development",
    description:
      "Build a strong digital presence with modern, responsive websites designed around your business, your brand and your customers.",
    mobileDescription: "Modern websites built for your business.",
    capabilities: [
      "Business and corporate websites",
      "E-commerce websites",
      "Responsive web design",
      "Website redesign and optimisation",
      "Enquiry and contact integrations",
    ],
    ctaLabel: "Discuss your website project",
    enquiryService: "Website development",
  },
  {
    id: "digital-marketing",
    number: "02",
    category: "Paid Advertising",
    title: "Digital Marketing",
    description:
      "Reach relevant audiences and create opportunities for your business through thoughtfully planned digital advertising campaigns.",
    mobileDescription: "Campaigns that connect brands with audiences.",
    capabilities: [
      "Meta advertising",
      "Google advertising",
      "Campaign planning and setup",
      "Audience targeting",
      "Campaign monitoring and optimisation",
    ],
    ctaLabel: "Discuss your marketing goals",
    enquiryService: "Digital marketing / Meta Ads",
  },
  {
    id: "seo-optimization",
    number: "03",
    category: "Organic Visibility",
    title: "SEO Optimisation",
    description:
      "Improve your website's search visibility through structured optimisation that helps potential customers discover your business.",
    mobileDescription: "Improve search visibility and discoverability.",
    capabilities: [
      "Technical SEO",
      "On-page optimisation",
      "Local SEO",
      "Keyword research",
      "Search performance monitoring",
    ],
    ctaLabel: "Improve your online visibility",
    enquiryService: "SEO optimization",
  },
  {
    id: "brand-creative",
    number: "04",
    category: "Visual Identity",
    title: "Brand Identity & Creative Design",
    description:
      "Create a consistent and recognisable brand through thoughtful visual identities and creative digital communication.",
    mobileDescription: "Build a distinctive and consistent brand.",
    capabilities: [
      "Logo and brand identity",
      "Social media creatives",
      "Promotional designs",
      "Marketing campaign creatives",
      "Visual brand consistency",
    ],
    ctaLabel: "Discuss your creative project",
    enquiryService: "Branding and creative",
  },
];
