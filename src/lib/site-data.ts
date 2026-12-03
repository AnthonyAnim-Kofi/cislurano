import aiImage from "@/assets/service-artificial-intelligence.jpg";
import softwareImage from "@/assets/service-software-engineering.jpg";
import cloudImage from "@/assets/service-cloud-infrastructure.jpg";
import automationImage from "@/assets/service-intelligent-automation.jpg";
import analyticsImage from "@/assets/service-data-analytics.jpg";
import cybersecurityImage from "@/assets/service-cybersecurity.jpg";

export const services = [
  {
    title: "Artificial Intelligence",
    text: "Custom machine learning, computer vision and language tools that turn your data into useful decisions.",
    image: aiImage,
    alt: "Engineer working with an artificial intelligence visualisation",
    deliverables: ["AI opportunity assessment", "Custom model development", "Responsible AI integration"],
  },
  {
    title: "Software Engineering",
    text: "Dependable web, mobile and enterprise platforms built around the way your organisation actually works.",
    image: softwareImage,
    alt: "Two software developers collaborating at a workstation",
    deliverables: ["Web and mobile applications", "Enterprise systems", "Product maintenance"],
  },
  {
    title: "Cloud & Infrastructure",
    text: "Secure, resilient cloud architecture and migrations that give your team room to grow without disruption.",
    image: cloudImage,
    alt: "Infrastructure engineer working in a modern server room",
    deliverables: ["Cloud architecture", "Migration and DevOps", "Performance and reliability"],
  },
  {
    title: "Intelligent Automation",
    text: "Thoughtful automation for repetitive work, giving your people more time for customers and complex problems.",
    image: automationImage,
    alt: "Specialists reviewing an automated operational workflow",
    deliverables: ["Workflow mapping", "Business process automation", "Systems integration"],
  },
  {
    title: "Data & Analytics",
    text: "Clear dashboards, reliable pipelines and practical reporting that help you understand what drives growth.",
    image: analyticsImage,
    alt: "Analyst presenting business data to colleagues",
    deliverables: ["Data pipelines", "Business dashboards", "Decision support"],
  },
  {
    title: "Cybersecurity",
    text: "Practical security reviews, system hardening and monitoring to protect your operations and customer trust.",
    image: cybersecurityImage,
    alt: "Cybersecurity specialist monitoring a security dashboard",
    deliverables: ["Security assessments", "System hardening", "Monitoring and response"],
  },
] as const;

export const processSteps = [
  { title: "Listen and define", text: "We learn how your organisation works and agree on the problem worth solving." },
  { title: "Design the system", text: "We map the experience, architecture, delivery plan and measures of success." },
  { title: "Build and test", text: "We work in clear milestones, sharing progress and testing with real users." },
  { title: "Launch and improve", text: "We deploy carefully, support your team and keep improving as needs change." },
] as const;
