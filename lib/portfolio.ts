export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  services: string[];
  year: string;
  client: string;
  caseStudy: { title: string; paragraphs: string[] };
  solutions: string[];
  images?: { cover: string; gallery: string[] };
};
// PLACEHOLDER DATA — replace with real projects.
export const projects: Project[] = [
  {
    slug: "indo-tunas-inti",
    title: "Indo Tunas Inti",
    description: "Company website for a design & printing business.",
    category: "Web Development",
    services: ["UI / UX Design", "Web Development"],
    year: "2026",
    client: "CV. Indo Tunas Inti",
    caseStudy: {
      title: "Design & Printing Support for Growing Businesses",
      paragraphs: [
        "Businesses that need both visual assets and physical print materials often have to coordinate separate designers and print vendors, which can slow down timelines and create inconsistent color or layout results. Through CV. Indo Tunas Inti, clients can connect design needs and production in one place while keeping communication responsive (Chat Sekarang / Konsultasi Gratis).",
      ],
    },
    solutions: [
      "We provide end-to-end design and printing solutions focused on sharp color reproduction, precise detail, and dependable turnaround times across business and promotional needs. Whether you are preparing everyday operational materials or campaign print runs, the workflow is built around clear guidance and consistent production standards.",
      "Our service approach emphasizes responsive support, competitive pricing aligned with production quality, and flexible service hours (Senin - Jum'at: 08.00 - 00.00, Sabtu - Minggu: 08.00 - 20.00, including national holidays) from our Tangerang base.",
    ],
    images: {
      cover: "/images/services/indotunas/indotunas-hero.jpeg",
      gallery: [
        "/images/services/indotunas/indotunas1.jpeg",
        "/images/services/indotunas/indotunas2.webp",
      ],
    },
  },
  {
    slug: "finora",
    title: "Finora",
    description: "Mobile financial experience.",
    category: "Mobile App",
    services: ["UI / UX Design", "Mobile App Development"],
    year: "2026",
    client: "Placeholder client",
    caseStudy: {
      title: "A calmer way to manage money",
      paragraphs: ["People found existing money-management tools confusing."],
    },
    solutions: [
      "We focused on the few tasks users do daily, then prototyped and tested core flows before a cross-platform mobile build (placeholder).",
      "A calmer, more legible financial app. Replace with real outcomes.",
    ],
  },
  {
    slug: "atlas-dashboard",
    title: "Atlas Dashboard",
    description: "Business management dashboard.",
    category: "UI / UX",
    services: ["UI / UX Design", "Web Development", "IT Consultant"],
    year: "2025",
    client: "Placeholder client",
    caseStudy: {
      title: "One workspace for scattered tools",
      paragraphs: ["Teams juggled scattered tools and unclear data."],
    },
    solutions: [
      "We mapped workflows and data sources, designed role-based views, and built a React front end with API integration (placeholder).",
      "One connected workspace. Replace with real outcomes.",
    ],
  },
  {
    slug: "vanta-studio",
    title: "Vanta Studio",
    description: "Brand identity and digital presence.",
    category: "Graphic Design",
    services: ["Graphic Design", "Web Development"],
    year: "2025",
    client: "Placeholder client",
    caseStudy: {
      title: "A consistent identity for a young studio",
      paragraphs: ["A young studio lacked a consistent identity."],
    },
    solutions: [
      "We defined positioning and tone, planned a simple site structure, and shipped a lightweight marketing site (placeholder).",
      "A recognizable, consistent brand. Replace with real outcomes.",
    ],
  },
];
export const getProject = (s: string) => projects.find((p) => p.slug === s);
