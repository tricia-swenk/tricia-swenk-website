/**
 * ALL OF THE WEBSITE'S TEXT LIVES IN THIS FILE.
 * To change wording, edit the text between the quotes and save.
 */

export const site = {
  name: "Tricia Swenk",
  title: "Tricia Swenk | Customer Experience & AI-Assisted Builder",
  description:
    "Customer experience and technical support professional with 5+ years in digital health, now building with AI, APIs and modern web tools. Open to remote roles.",
  email: "tricia.swenk@gmail.com",
  linkedin: "https://www.linkedin.com/in/tricia-swenk-40369b258",
  resume: "/Tricia-Swenk-Resume.pdf",
};

export const hero = {
  headline: "I solve customer problems, and now I build the tools to do it.",
  subheadline:
    "5+ years helping customers navigate complex technology in fast-paced digital health. Now building with AI, APIs and modern web tools.",
  smallLine: "Huntsville, AL · Open to remote roles",
};

export const about = [
  "I've spent my career where customers meet technology: in digital health, supporting 600+ members at a time through platforms, prescriptions, insurance systems and everything in between. Along the way, I found I'm the person who notices why things break. I'll spot the outdated onboarding message, the workflow gap or the signup step that's quietly driving cancellations.",
  "Now I'm turning that instinct into building. I'm learning to create my own tools with AI-assisted development, working with REST APIs, databases and modern web platforms, so I can solve problems end to end instead of just reporting them.",
  "I have a B.S. in Psychology, I'm a National Board Certified Health & Wellness Coach, and I'm a big believer that great customer experience is part empathy, part systems thinking.",
];

export const skills = [
  {
    icon: "heart",
    title: "Customer experience",
    text: "High-volume, high-touch support, retention and making complex things simple",
  },
  {
    icon: "search",
    title: "Troubleshooting",
    text: "Working across interconnected platforms to find the real cause of the problem",
  },
  {
    icon: "lightbulb",
    title: "Product insight",
    text: "Spotting usability gaps and turning them into clear feedback for teams",
  },
  {
    icon: "code",
    title: "Technical skills",
    text: "REST APIs, JSON, Postman, AI-assisted development, Next.js, Supabase and Vercel",
  },
  {
    icon: "workflow",
    title: "Operations",
    text: "Workflow design, process documentation and cross-functional coordination",
  },
] as const;

export const experience = [
  {
    role: "Senior Care Coordinator",
    company: "Weekend Health · WeightWatchers Med+",
    dates: "Dec 2023 – Present",
    text: "Manage 600+ members with a 97% performance rating. Flagged onboarding and EMR workflow issues, identified a signup friction pattern behind early cancellations, and tested an internal AI tool.",
  },
  {
    role: "Health & Wellness Consultant · Operations & Customer Experience",
    company: "Wellgevity",
    dates: "2025 – Oct 2026",
    text: "Designed intake and prescription refill workflows for a new digital health service.",
  },
  {
    role: "Health Coach",
    company: "Noom",
    dates: "Nov 2020 – Jan 2023",
    text: "Remote, tech-driven coaching focused on engagement and retention.",
  },
];

/**
 * PROJECTS
 * To add a new project, copy everything from one "{" to its matching "},"
 * paste it right below, and change the text. Leave out a link if you don't have one.
 */
export const projects = [
  {
    title: "Mini Help Desk",
    description:
      "A customer support ticketing app with a customer request form, a team dashboard and a secure team login. Built with Next.js, Supabase and Vercel using AI-assisted development.",
    tags: ["Next.js", "Supabase", "REST API", "Authentication", "Claude Code"],
    liveUrl: "https://support-ticket-app-sngw.vercel.app",
    codeUrl: "https://github.com/tricia-swenk/support-ticket-app",
  },
];

export const contact = {
  heading: "Let's talk.",
  text: "I'm looking for customer experience, technical support and customer-facing roles at tech companies.",
};
