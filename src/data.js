import aiRecruiter from "./Images/ai-recruiter.webp";
import examMonitor from "./Images/exam-monitor.webp";
import farmchops from "./Images/farmchops.webp";
import movieCommunity from "./Images/movie-community.webp";

export const EMAIL = "adetayoayodeji7@gmail.com";
export const PHONE = "+234 814 657 3494";
export const RESUME_URL = `${process.env.PUBLIC_URL}/Adetayo-Ayodeji-Resume.pdf`;

export const socials = [
  { name: "GitHub", url: "https://github.com/dejidev" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/adetayo-ayodeji" },
  { name: "Twitter", url: "https://twitter.com/dejidv" },
];

// "color", "dark" (for dark mode) and "text" style each card.
export const projects = [
  {
    title: "Exam Monitor",
    image: examMonitor,
    color: "#F9E4E9",
    dark: "#3A2129",
    summary:
      "AI that watches an exam hall from one ordinary computer. It flags phones, turned heads and talking, then saves evidence for a person to judge.",
    proof: "Caught 74 of 97 staged violations in classroom tests",
    stack: "Python, YOLO12, ByteTrack, MediaPipe",
    links: [
      ["Try the demo", "https://exam-hall-detection-system-docs.vercel.app/demo"],
      ["Case study", "https://exam-hall-detection-system-docs.vercel.app/case-study"],
      ["Code", "https://github.com/dejidev/Exam-Hall-Detection-System"],
    ],
  },
  {
    title: "AI Recruiter",
    image: aiRecruiter,
    color: "#E4E7F6",
    dark: "#1D2244",
    summary:
      "My startup in the making: a free job board for Nigeria, with AI that will score each CV against the job and explain why. People will make every hiring decision.",
    proof: "Being built now: 18 of 40 backend milestones done",
    stack: "Next.js, TypeScript, Express, PostgreSQL, Prisma",
    links: [["Follow the build", "https://github.com/dejidev/AI-RECRUITER-Backend"]],
  },
  {
    title: "FarmChops",
    image: farmchops,
    color: "#E3EDD9",
    dark: "#26331F",
    summary:
      "An online store for farm produce, rebuilt from the ground up. I worked on sign-in, the catalogue, cart and checkout, and designed Pay Later, which splits a grocery bill into instalments.",
    proof: "Live at farmchops.com",
    stack: "React, TypeScript, Tailwind CSS",
    links: [
      ["Visit site", "https://farmchops.com"],
      ["Code", "https://github.com/Farmchops/FarmChops-Frontend"],
    ],
  },
  {
    title: "Movie Community",
    image: movieCommunity,
    color: "#191714",
    dark: "#25211C",
    text: "#F6F1E7",
    summary:
      "Discover films, find where to stream them, and talk about every twist with spoilers hidden. The community's own votes decide what gets recommended.",
    proof: "Live and free to join",
    stack: "TypeScript, JavaScript, TMDB API",
    links: [
      ["Visit site", "https://movie-comm-system.vercel.app/"],
      ["Code", "https://github.com/dejidev/Movie-Recommendation-System-Frontend"],
    ],
  },
];

export const jobs = [
  {
    role: "Software Engineer",
    place: "NITDA IT Hub",
    dates: "Apr 2025 to Mar 2026",
    text: "Co-built the official platform for the MIRG-ICAIR 2025 conference with one other engineer and a designer. It ran registration, schedules and attendance for 1,000+ people over three live days. I also built the frontend of an AI recruitment platform and a form builder for events.",
  },
  {
    role: "Software Engineer",
    place: "FarmChops",
    dates: "Jun to Dec 2025",
    text: "Rebuilt the online store from the ground up: sign-in, catalogue, cart, checkout and the admin dashboard. Designed the Pay Later and Pay for Me features.",
  },
  {
    role: "Frontend Engineering Intern",
    place: "Resavation",
    dates: "Jun to Nov 2023",
    text: "Built sign-up, profiles and the preference questionnaire for an apartment rental platform.",
  },
  {
    role: "Systems Support Technician",
    place: "DEBASCO Technologies",
    dates: "2022",
    text: "Installed solar and inverter systems for homes and small businesses, and maintained CCTV systems.",
  },
];
