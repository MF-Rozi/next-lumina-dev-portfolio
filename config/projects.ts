export interface Project {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  techStack: string[];
  /** Prioritize this project on the Home page when projects exceed `featuredProjectsLimit`. */
  featured?: boolean;
  links: {
    github: string;
    live: string;
  };
  content: string[];
  features?: string[];
}

export const projects: Project[] = [
  {
    slug: "uptime-monitor",
    title: "Uptime Monitor",
    description:
      "HTTP status checker and latency logger for personal servers, with webhook alerts when endpoints time out.",
    imageSrc: "/projects/uptime-monitor.svg",
    techStack: ["Next.js 16", "Redis", "TypeScript", "Tailwind 4"],
    featured: true,
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "Uptime Monitor runs periodic HTTP checks against a list of self-hosted services and records response status codes and round-trip times.",
      "It was built as a lightweight alternative to hosted monitoring suites, keeping check history in Redis with a compact status UI and Discord/Slack webhook alerts on consecutive failures.",
    ],
    features: [
      "Scheduled HTTP HEAD/GET checks with configurable timeouts",
      "Rolling 24-hour uptime bars and response-time chart",
      "Webhook notifications on state transitions (up to down, down to up)",
      "Public read-only status route for embedding in other sites",
    ],
  },
  {
    slug: "cartkit-storefront",
    title: "CartKit Storefront",
    description:
      "Headless shop starter built around typed product schemas, URL-synced filters, and Stripe webhook fulfillment.",
    imageSrc: "/projects/cartkit-storefront.svg",
    techStack: ["React 19", "Tailwind 4", "Node.js", "PostgreSQL"],
    featured: true,
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "CartKit is a minimal storefront template that keeps catalog queries, cart state, and order records strictly typed end to end.",
      "Filter state lives in URL search parameters so filtered product views are shareable and server-rendered without client-side waterfalls.",
    ],
    features: [
      "Server-rendered catalog with URL-driven category and price filters",
      "Idempotent Stripe webhook handler for order creation",
      "Inventory reservation checks before checkout session creation",
    ],
  },
  {
    slug: "env-vault",
    title: "EnvVault",
    description:
      "CLI and web dashboard for syncing encrypted environment variables across local machines and CI pipelines.",
    imageSrc: "/projects/env-vault.svg",
    techStack: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
    featured: true,
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "EnvVault replaces ad-hoc .env file sharing with per-environment secret namespaces that pull directly into local development or GitHub Actions.",
      "Every change records who updated a key and when, making rollbacks straightforward when a bad configuration breaks staging.",
    ],
    features: [
      "Per-environment namespaces (development, staging, production)",
      "Audit log tracking key additions, edits, and deletions",
      "CLI pull/diff commands with non-zero exit on missing required keys",
    ],
  },
  {
    slug: "note-graph",
    title: "NoteGraph",
    description:
      "Local-first Markdown notebook with bidirectional backlinks, full-text search, and keyboard-only navigation.",
    imageSrc: "/projects/note-graph.svg",
    techStack: ["Next.js", "TypeScript", "Tailwind 4"],
    featured: true,
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "NoteGraph organizes plain Markdown notes into a searchable workspace with automatic wiki-link indexing and a lightweight connection graph.",
      "All notes stay portable as standard files with YAML frontmatter so nothing is locked into a proprietary database.",
    ],
    features: [
      "Instant client-side full-text search with keyboard command palette",
      "Automatic backlink panel showing referencing notes",
      "Plain Markdown import/export with frontmatter preservation",
    ],
  },
  {
    slug: "chronicle-cli",
    title: "Chronicle CLI",
    description:
      "Release script that reads conventional commits, validates workspace versions, and writes plain Markdown changelogs.",
    imageSrc: "/projects/chronicle-cli.svg",
    techStack: ["TypeScript", "Node.js", "Git"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "Chronicle CLI automates release preparation for multi-package repositories by parsing commit history since the last git tag and grouping entries by scope.",
    ],
    features: [
      "Conventional commit parser with configurable section headings",
      "Dry-run diff preview before tagging or bumping package versions",
      "CI-ready JSON and Markdown output modes",
    ],
  },
  {
    slug: "rate-guard",
    title: "RateGuard Proxy",
    description:
      "Reverse proxy middleware implementing sliding-window rate limits and structured request logs for public APIs.",
    imageSrc: "/projects/rate-guard.svg",
    techStack: ["TypeScript", "Redis", "Docker"],
    links: {
      github: "#",
      live: "#",
    },
    content: [
      "RateGuard sits in front of public HTTP services to enforce per-key and per-IP sliding-window quotas backed by Redis Lua scripts.",
    ],
    features: [
      "Atomic sliding-window counter in Redis with standard Retry-After headers",
      "Configurable route rules reloadable without dropping connections",
      "JSON request logs and Prometheus-compatible metrics endpoint",
    ],
  },
];
