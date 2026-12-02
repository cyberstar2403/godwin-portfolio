import type { StaticImageData } from "next/image";
import campusnestCapture from "@/assets/image/campusnest.webp";
import campusnestMobileCapture from "@/assets/image/campusnest-mobile.webp";

export type Project = {
  slug: string;
  title: string;
  discipline: string;
  summary: string;
  stack?: readonly string[];
  image?: { src: StaticImageData; mobile?: StaticImageData; alt: string; caption: string };
  mediaNote?: string;
  links?: readonly { label: string; href: string }[];
  story: readonly { title: string; body: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "campusnest",
    title: "CampusNest",
    discipline: "Full-stack development",
    summary: "A student housing platform for finding accommodation near Federal University Wukari.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    image: {
      src: campusnestCapture,
      mobile: campusnestMobileCapture,
      alt: "The CampusNest homepage with accommodation filters for area, property type, and annual rent",
      caption: "The public CampusNest homepage and housing search filters.",
    },
    links: [
      { label: "Open live site", href: "https://campus-nest-alpha-two.vercel.app" },
      { label: "View source", href: "https://github.com/cyberstar2403/CampusNest" },
    ],
    story: [
      {
        title: "Finding a place near campus",
        body: "CampusNest gives Federal University Wukari students one place to look for nearby housing. Students can browse without an account and narrow their search by area, property type, and maximum annual rent.",
      },
      {
        title: "Seeing the details before a viewing",
        body: "Listing pages bring photos, prices, and property details together. Signed-in students can save listings, contact an agent, or report suspicious listings. Students arrange inspections and negotiate rent directly with the agent.",
      },
      {
        title: "Reviewing agents and listings",
        body: "Agents manage properties in their own dashboard. Administrators verify agents before granting publishing access and review reports from students.",
      },
    ],
  },
  {
    slug: "sql-injection-training-lab",
    title: "SQL Injection Training Lab",
    discipline: "Application security",
    summary: "A hands-on training project about SQL injection and safer database access.",
    mediaNote: "Lab screenshots, a demo link, and a walkthrough are pending.",
    story: [],
  },
  {
    slug: "cybers-studio-advert",
    title: "Cyber’s Studio Advert",
    discipline: "AI video production",
    summary: "An AI video advert created for Cyber’s Studio.",
    mediaNote: "The finished advert, a poster frame, and production notes are pending.",
    story: [],
  },
];

export const contact = {
  email: "ezekielgodwin2403@email.com",
  github: "https://github.com/cyberstar2403",
  social: "https://x.com/cyberstar2024",
};

export const experience = [
  { year: "2026", title: "Backend development", detail: "Started building full-stack applications with Node.js, Express, and MongoDB." },
  { year: "2025", title: "Frontend development", detail: "Built responsive websites and personal projects." },
  { year: "2024", title: "Programming foundations", detail: "Started with HTML, CSS, and the fundamentals of web development." },
];

export const technologies = [
  { group: "Frontend", tools: "HTML · CSS · JavaScript · TypeScript · React · Tailwind CSS" },
  { group: "Backend & data", tools: "Node.js · Express · MongoDB · Supabase" },
  { group: "Tools", tools: "Git · Linux" },
];
