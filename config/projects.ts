export interface Project {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  techStack: string[];
  links: {
    github: string;
    live: string;
  };
  content: string[];
  features?: string[];
}

export const projects: Project[] = [
  {
    slug: "lumina-analytics",
    title: "Lumina Analytics",
    description: "A real-time data visualization platform for monitoring complex system metrics with sub-second latency.",
    imageSrc: "/globe.svg",
    techStack: ["Next.js 16", "Redis", "TypeScript", "Tailwind 4"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "A high-performance data visualization platform designed for real-time monitoring of distributed infrastructure. Built to handle millions of events with sub-second latency and precision rendering.",
      "Modern infrastructure generates vast amounts of telemetry data that traditional dashboards fail to visualize in real-time. The challenge was to create a system that can aggregate, process, and render this data with minimal overhead and maximum clarity.",
    ],
    features: [
      "Real-time event streaming with WebSocket integration",
      "Advanced SVG-based data visualization engine",
      "Serverless edge processing for global low-latency",
      "Automated alerting and anomaly detection",
    ],
  },
  {
    slug: "aura-commerce",
    title: "Aura Commerce",
    description: "Modern headless e-commerce solution featuring AI-driven product recommendations and seamless checkout.",
    imageSrc: "/window.svg",
    techStack: ["React 19", "Tailwind 4", "Node.js"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "Aura Commerce is a next-generation headless e-commerce platform built for speed and flexibility. It leverages AI to provide personalized shopping experiences and a streamlined checkout process.",
    ],
  },
  {
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description: "Centralized command center for managing multi-cloud infrastructure and serverless workloads.",
    imageSrc: "/next.svg",
    techStack: ["TypeScript", "Vercel Edge", "Prisma"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "Nexus Dashboard provides a unified interface for managing complex cloud environments. It integrates with major cloud providers to give you real-time visibility into your infrastructure.",
    ],
  },
  {
    slug: "pulse-social",
    title: "Pulse Social",
    description: "Privacy-focused social networking platform built with decentralized protocols and end-to-end encryption.",
    imageSrc: "/file.svg",
    techStack: ["Next.js", "Zustand", "PostgreSQL"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "Pulse Social is a decentralized social platform where users own their data. Built with end-to-end encryption and privacy-first protocols.",
    ],
  },
];
