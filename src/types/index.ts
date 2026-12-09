export interface NavLink {
  label: string;
  href: string;
}

export interface CapabilityItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
  features?: string[];
  metrics?: string;
}

export interface ServiceOfferingItem {
  id: string;
  number: string;
  category: string;
  badge?: string;
  title: string;
  description: string;
  mobileDescription: string;
  capabilities: string[];
  ctaLabel: string;
  enquiryService: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  focus: string;
  deliverable: string;
}

export interface ProjectConcept {
  id: string;
  category: string;
  title: string;
  tags: string;
  description: string;
  isConcept?: boolean;
  theme: "bhavatarini" | "velavan" | "portfolio";
  browserTitle: string;
  browserSubtitle: string;
  previewImage?: string;
  secondaryImage?: string;
  techLabels: string[];
  highlights: string[];
}

export interface ImpactPillar {
  number: string;
  title: string;
  description?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
