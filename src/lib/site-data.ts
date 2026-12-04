import {
  BarChart3,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  LifeBuoy,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import aiImage from "@/assets/service-artificial-intelligence.jpg";
import softwareImage from "@/assets/service-software-engineering.jpg";
import cloudImage from "@/assets/service-cloud-infrastructure.jpg";
import automationImage from "@/assets/service-intelligent-automation.jpg";
import analyticsImage from "@/assets/service-data-analytics.jpg";
import cybersecurityImage from "@/assets/service-cybersecurity.jpg";

/* ------------------------------------------------------------------ */
/* Company details — change these once and they update site-wide.     */
/* ------------------------------------------------------------------ */
export const company = {
  name: "CIS Lurano Technologies",
  shortName: "CIS Lurano",
  motto: "Intelligence, Engineered.",
  descriptor: "Cognitive Intelligent Systems",
  email: "Luranoinc@gmail.com",
  phoneDisplay: "+233 50 640 0127",
  phoneHref: "tel:+233506400127",
  location: "Accra, Ghana",
  /** WhatsApp chat link (same number as the phone line). */
  whatsappHref: "https://wa.me/233506400127",
} as const;

export const navigation = [
  { label: "Work", to: "/partners" },
  { label: "What we build", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Home page content. Items marked TODO still need real copy/images.  */
/* To add a screenshot: import it at the top of this file and set     */
/* `image`. Until then a labelled placeholder box is shown.           */
/* ------------------------------------------------------------------ */

/** "Systems that are live and in use" — real clients, running today. */
export const work: { name: string; line: string; url?: string; image?: string }[] = [
  { name: "LEMS", line: "TODO: one line on what it replaced" },
  {
    name: "Elite College",
    line: "School website, Kumasi",
    url: "https://www.elitecollegeghana.com/",
  },
  {
    name: "Lydscorn",
    line: "Business client, Koforidua",
    url: "https://www.lydscornexecutivelodge.com/",
  },
  { name: "Lifevox", line: "Business client, Accra", url: "https://www.lifevoxllc.com/" },
];

/** "Four things we do well". */
export const capabilities = [
  {
    title: "Management systems",
    text: "Schools, colleges and organisations: records, payments, results, staff and student portals. This is where we started.",
  },
  {
    title: "Business software",
    text: "Internal tools, dashboards and websites for companies that have outgrown spreadsheets.",
  },
  {
    title: "Web and mobile apps",
    text: "Apps built around how your customers actually use their phones in Ghana.",
  },
  {
    title: "AI features",
    text: "Search, assistants and automation added to a product you already run.",
  },
] as const;

/** Founder block on the home page. */
export const founder: {
  quote: string;
  name: string;
  title: string;
  started: string;
  image?: string;
} = {
  quote:
    "TODO: two or three sentences in Kankam's own words — why he started, what the first system was, what the team will and will not take on.",
  name: "Kankam",
  title: "Founder",
  started: "TODO: month, year",
};

type Service = {
  slug: string;
  title: string;
  short: string;
  text: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  deliverables: readonly string[];
};

export const services: readonly Service[] = [
  {
    slug: "web-mobile-development",
    title: "Web & Mobile Development",
    short:
      "Fast, dependable web apps and iOS / Android apps built around how your organisation works.",
    text: "From responsive websites to full web platforms and native-quality mobile apps, we design and build products that look great, perform well and scale with you. Every build includes search-friendly structure and user-centred design from wireframe to launch.",
    icon: Code2,
    image: softwareImage,
    alt: "Two software developers collaborating at a workstation",
    deliverables: [
      "Websites & web applications",
      "iOS and Android apps",
      "SEO & performance optimisation",
      "Ongoing support and maintenance",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "AI Integration",
    short:
      "Chatbots, predictive models and intelligent automation woven into your existing workflows.",
    text: "We help you put AI to work where it genuinely helps — natural language processing, computer vision, recommendation engines and predictive modelling — integrated carefully into the tools your team already uses.",
    icon: BrainCircuit,
    image: aiImage,
    alt: "Engineer working with an artificial intelligence visualisation",
    deliverables: [
      "AI opportunity assessment",
      "Chatbots & assistants",
      "Custom model development",
      "Responsible AI integration",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    short: "Turn raw data into clear dashboards and decisions you can act on with confidence.",
    text: "Our analysts build reliable data pipelines and practical reporting that reveal trends, optimise operations and support better decisions — while handling your sensitive information with the utmost care.",
    icon: BarChart3,
    image: analyticsImage,
    alt: "Analyst presenting business data to colleagues",
    deliverables: [
      "Data pipelines",
      "Business dashboards",
      "Forecasting & insights",
      "Data governance",
    ],
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    short: "Secure, resilient cloud architecture and migrations that give you room to grow.",
    text: "We design, migrate and run cloud environments that are cost-aware, observable and resilient, so your systems stay fast and available as demand grows.",
    icon: Cloud,
    image: cloudImage,
    alt: "Infrastructure engineer working in a modern server room",
    deliverables: [
      "Cloud architecture",
      "Migration and DevOps",
      "Performance and reliability",
      "Cost optimisation",
    ],
  },
  {
    slug: "intelligent-automation",
    title: "Intelligent Automation",
    short: "Automate repetitive work so your people can focus on customers and complex problems.",
    text: "We map your processes, find the bottlenecks and automate them thoughtfully — connecting the systems you already rely on instead of replacing them.",
    icon: Workflow,
    image: automationImage,
    alt: "Specialists reviewing an automated operational workflow",
    deliverables: [
      "Workflow mapping",
      "Business process automation",
      "Systems integration",
      "Staff training",
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short:
      "Practical security reviews, hardening and monitoring that protect your customers' trust.",
    text: "We assess where you are exposed, fix what matters most first and put monitoring in place so issues are caught early — explained in plain language, without the jargon.",
    icon: ShieldCheck,
    image: cybersecurityImage,
    alt: "Cybersecurity specialist monitoring a security dashboard",
    deliverables: [
      "Security assessments",
      "System hardening",
      "Monitoring and response",
      "Security awareness",
    ],
  },
];

export const reasons = [
  {
    title: "Let's scale your business together",
    text: "A skilled team of developers and strategists offering software engineering and expert product management. Our commitment goes beyond code — it's about building lasting partnerships.",
  },
  {
    title: "A relentless passion for excellence",
    text: "We turn your aspirations into achievements, delivering innovation, affordability and top-tier product management so your organisation reaches new heights.",
  },
  {
    title: "Your dedicated partner in success",
    text: "We are more than a software provider. You get clear communication, honest advice and a team that is invested in your results long after launch.",
  },
] as const;

export const processSteps = [
  {
    title: "Listen and define",
    text: "We learn how your organisation works and agree on the problem worth solving.",
  },
  {
    title: "Design the system",
    text: "We map the experience, architecture, delivery plan and measures of success.",
  },
  {
    title: "Build and test",
    text: "We work in clear milestones, sharing progress and testing with real users.",
  },
  {
    title: "Launch and improve",
    text: "We deploy carefully, support your team and keep improving as needs change.",
  },
] as const;

/**
 * Partners shown on the Overview and Partners pages.
 * To show a logo, import the image at the top of this file and set `logo`.
 */
export const partners: { name: string; location: string; url: string; logo?: string }[] = [
  { name: "Elite College", location: "Kumasi, Ghana", url: "https://www.elitecollegeghana.com/" },
  {
    name: "Lydscorn Executive Lodge",
    location: "Koforidua, Ghana",
    url: "https://www.lydscornexecutivelodge.com/",
  },
  { name: "Lifevox LLC", location: "Accra, Ghana", url: "https://www.lifevoxllc.com/" },
];

/** Sectors shown on the Overview page. Edit freely. */
export const industries: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: GraduationCap,
    title: "Education",
    text: "School portals, admissions, e-learning and student records.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    text: "Booking engines, guest experiences and property websites.",
  },
  {
    icon: Landmark,
    title: "Finance",
    text: "Secure dashboards, reporting and process automation.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    text: "Patient records, scheduling and data-driven operations.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & Commerce",
    text: "Online stores, inventory and customer insights.",
  },
  {
    icon: Building2,
    title: "Public & Non-profit",
    text: "Digital services that reach more people, more efficiently.",
  },
];

/** Ways clients can work with us. */
export const engagementModels: {
  icon: LucideIcon;
  title: string;
  text: string;
  points: readonly string[];
}[] = [
  {
    icon: Rocket,
    title: "Project delivery",
    text: "A defined scope, timeline and budget — we take your idea from discovery to launch.",
    points: ["Fixed milestones", "Dedicated project lead", "Launch support"],
  },
  {
    icon: Users,
    title: "Dedicated team",
    text: "An embedded team of engineers, designers and analysts working as an extension of yours.",
    points: ["Flexible capacity", "Your priorities, our expertise", "Weekly reporting"],
  },
  {
    icon: LifeBuoy,
    title: "Managed support",
    text: "Ongoing care for the systems you rely on — monitoring, updates and continuous improvement.",
    points: ["Proactive maintenance", "Security updates", "Ongoing improvements"],
  },
];

/** Technologies shown in the strip on the Overview page. */
export const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Flutter",
  "Swift",
  "Kotlin",
  "PostgreSQL",
  "AWS",
  "Azure",
  "Google Cloud",
  "TensorFlow",
  "Power BI",
  "Docker",
] as const;
