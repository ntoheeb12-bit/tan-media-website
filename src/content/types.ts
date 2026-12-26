export type Settings = {
  brand: string; founder: string; alias: string; title: string;
  heroHeadline: string; heroText: string; footerText: string;
  email: string; whatsapp: string; calendarUrl: string; formUrl: string;
  linkedin: string; upwork: string; instagram: string; x: string;
  showPlaceholders: boolean; portrait: string; technologies: string[]; aboutPhoto: string;
};
export type Visual = "website" | "automation" | "assistant" | "pipeline" | "store" | "journey" | "video" | "care" | "search" | "copy";
export type Service = {
  slug: string; name: string; short: string; icon: string; need: string; tagline: string;
  pillar: "Build" | "Automate" | "Create and Grow"; lead: boolean;
  description: string; problem: string; solution: string; outcome: string; signs: string[];
  check: { question: string; fix: string }[];
  offers: { icon: string; title: string; text: string }[];
  steps: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
  receives: string[]; tech: string[]; projects: string[]; enquiry: string; visual: Visual; order: number;
  /** Your own picture. Replaces the built-in illustration. */
  image?: string;
  /** A specialised page to open from the menu instead of /services/slug. */
  link?: string;
};
export type Project = {
  slug: string; title: string; label: string; categories: string[]; summary: string;
  image: string; gallery: string[]; tech: string[]; flow: string[]; features: string[];
  challenge?: string; solution?: string; implementation?: string; results?: string;
  featured?: boolean; order: number;
};
export type Review = {
  id: string; quote: string; name: string; company?: string; badge?: string;
  platform?: string; period?: string; image?: string; order: number;
};
export type Faq = { question: string; answer: string; order: number };
export type Work = { id: string; title: string; category: string; image: string; services: string[]; order: number };
export type Video = { id: string; title: string; src: string; poster?: string; services: string[]; order: number };
export type LiveSite = { name: string; note: string; url: string; order: number };
export type Content = { settings: Settings; services: Service[]; projects: Project[]; reviews: Review[]; faqs: Faq[]; works: Work[]; videos: Video[]; liveSites: LiveSite[] };
