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
    summary: "In a training lab, I used SQL injection in a login form and gained access to a different account.",
    mediaNote: "Redacted lab screenshot pending.",
    story: [
      {
        title: "Security impact",
        body: "The same flaw in a live application could expose someone else’s data or let a visitor act as that user.",
      },
      {
        title: "How to prevent it",
        body: "Use parameterized database queries for authentication and verify that attempts to sign in with invalid credentials never create a session.",
      },
    ],
  },
  {
    slug: "cybers-studio-advert",
    title: "Cyber’s Studio Advert",
    discipline: "AI video production",
    summary: "An AI video advert created for Cyber’s Studio.",
    mediaNote: "Frame from the finished advert pending.",
    story: [],
  },
];

export const contact = {
  email: "ezekielgodwin2403@gmail.com",
  linkedin: "https://www.linkedin.com/in/cyberstar2403/",
  x: "https://x.com/cyberstar2403",
  whatsapp: "https://wa.me/2347078342750",
  profiles: [
    { id: "github", name: "GitHub", handle: "@cyberstar2403", action: "Browse repositories", href: "https://github.com/cyberstar2403" },
    { id: "youtube", name: "YouTube", handle: "@SituationZeroFilms", action: "Watch on YouTube", href: "https://www.youtube.com/@SituationZeroFilms" },
    { id: "facebook", name: "Facebook", handle: "@cyberstar2403", action: "Visit my page", href: "https://www.facebook.com/cyberstar2403/" },
  ],
};

export const experience = [
  { organization: "Sandlip Technologies", role: "SIWES placement" },
  { organization: "KORNECT Academy", role: "Training" },
];

export const technologies = [
  { group: "Web Development", tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Supabase", "Git"] },
  { group: "Pentesting", tools: ["Burp Suite", "Linux"] },
  { group: "AI Video", tools: ["Google Flow", "CapCut"] },
];
