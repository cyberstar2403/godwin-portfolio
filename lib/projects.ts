import type { StaticImageData } from "next/image";
import campusnestCapture from "@/assets/image/campusnest.webp";
import campusnestMobileCapture from "@/assets/image/campusnest-mobile.webp";

export type Project = {
  slug: string;
  title: string;
  tabLabel: string;
  name?: string;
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
    title: "Finding a room near campus",
    tabLabel: "Student housing",
    name: "CampusNest",
    summary: "Students at Federal University Wukari can compare rooms by location, room type, and rent before contacting an agent.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    image: {
      src: campusnestCapture,
      mobile: campusnestMobileCapture,
      alt: "The CampusNest homepage with accommodation filters for area, property type, and annual rent",
      caption: "The public CampusNest homepage and housing search filters.",
    },
    links: [
      { label: "Try the website", href: "https://campus-nest-alpha-two.vercel.app" },
      { label: "View the code", href: "https://github.com/cyberstar2403/CampusNest" },
    ],
    story: [
      {
        title: "The problem",
        body: "Looking for a room means comparing prices, locations, and different types of housing. CampusNest gives students one place to search without creating an account.",
      },
      {
        title: "What students can do",
        body: "Listing pages bring photos, prices, and property details together. Signed-in students can save listings, contact an agent, or report suspicious listings. Students arrange inspections and negotiate rent directly with the agent.",
      },
      {
        title: "How listings are reviewed",
        body: "Agents can manage their own listings after their identity has been checked. The team can also review reports that students send in.",
      },
    ],
  },
  {
    slug: "sql-injection-training-lab",
    title: "When a login fails",
    tabLabel: "Website safety",
    summary: "In a practice exercise, I found a sign-in flaw that let me open a different account.",
    mediaNote: "A screenshot from the exercise is pending.",
    story: [
      {
        title: "Why it matters",
        body: "On a real website, a flaw like this could let someone read private information or act as another person.",
      },
      {
        title: "How to prevent it",
        body: "Treat everything typed into the sign-in form as data. Check that the site always rejects wrong usernames and passwords.",
      },
    ],
  },
  {
    slug: "cybers-studio-advert",
    title: "A short advert for Cyber’s Studio",
    tabLabel: "Short video",
    summary: "I used AI to make a short promotional video for Cyber’s Studio.",
    mediaNote: "The video isn’t available here yet.",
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
  { organization: "Sandlip Technologies", role: "Student work placement (SIWES)" },
  { organization: "KORNECT Academy", role: "Training" },
];

export const technologies = [
  { group: "Build a website", description: "Make a site people can use on a phone or computer to find information or get something done.", tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Supabase", "Git"] },
  { group: "Check a website’s security", description: "Look for problems that could expose private information or let someone sign in as another person.", tools: ["Burp Suite", "Linux"] },
  { group: "Make a short video", description: "Create scenes with AI and edit them into a short advert or story.", tools: ["Google Flow", "CapCut"] },
];
