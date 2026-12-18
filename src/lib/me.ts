interface LinkItem {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  links?: LinkItem[];
  tech: string[];
}

interface Education {
  degree: string;
  institution: string;
  period: string;
}

interface VolunteerRole {
  title: string;
  org: string;
  period: string;
}

export const projects: Project[] = [
  {
    name: "Huia",
    description:
      "Event registration and ticketing for organisations, bringing branded public pages, Stripe checkout, waitlists, email campaigns, badge printing and QR check-in into one place.",
    links: [
      {
        label: "Website",
        href: "https://huia.app",
      },
      {
        label: "Source",
        href: "https://github.com/blairlabs/huia",
      },
    ],
    tech: [
      "TypeScript",
      "TanStack Start",
      "Convex",
      "Better Auth",
      "Stripe",
      "Resend",
      "Docker",
    ],
  },
  {
    name: "Verbs",
    description:
      "Broker and SDK for connecting AI assistants and scripts to Linux desktop apps with type-safe actions. It prompts you before an assistant connects or runs anything high-risk.",
    links: [
      {
        label: "Website",
        href: "https://verbs.blair.nz",
      },
      {
        label: "Source",
        href: "https://git.blair.nz/jamesblair/verbs",
      },
    ],
    tech: ["Rust", "TypeScript", "D-Bus", "GTK 4", "MCP"],
  },
  {
    name: "WaiMUN",
    description:
      "Website and registration for Interschool MUN, handling delegate sign-ups and payments alongside tooling for event badges and personalised allocation emails.",
    links: [
      {
        label: "Website",
        href: "https://waimun.org",
      },
      {
        label: "Source",
        href: "https://github.com/waimun-org/waimun",
      },
    ],
    tech: [
      "Astro",
      "Sanity CMS",
      "Airtable",
      "Stripe",
      "TypeScript",
      "React Email",
    ],
  },
  {
    name: "TimeTree",
    description:
      "Decision-mapping app built for the UOACS × DEVS hackathon, where I led development. It lays out choices as branching pathways so you can see how outcomes unfold.",
    links: [
      {
        label: "Source",
        href: "https://github.com/jameblai/uoacs-devs-hackathon",
      },
      {
        label: "Demo",
        href: "https://blairshare.s3.us-east-1.amazonaws.com/Cap+2026-07-19+at+22.03.49_4x.mp4",
      },
    ],
    tech: ["Next.js", "TypeScript", "Convex", "Clerk", "AI SDK", "React Flow"],
  },
  {
    name: "Saku",
    description:
      "Discord-hosted coding agent and harness for working on codebases away from the terminal, with threaded conversations, file and shell tools, web search and a memory system.",
    links: [
      {
        label: "Source",
        href: "https://github.com/jameblai/saku",
      },
    ],
    tech: ["Rust", "Serenity", "Codex", "Exa"],
  },
  {
    name: "Alien Helpdesk",
    description:
      "Helpdesk simulator game where you answer alien tickets, with replies graded by AI.",
    links: [
      {
        label: "Demo",
        href: "https://helpdesk.blair.nz/",
      },
      {
        label: "Source",
        href: "https://github.com/jameblai/helpdesk",
      },
    ],
    tech: ["Next.js", "TypeScript", "Zustand", "AI SDK", "Base UI"],
  },
  {
    name: "AnkAI",
    description:
      "Study app that turns messy notes into structured Anki-style decks, pairing a collaborative realtime editor with AI flashcard generation.",
    links: [
      {
        label: "Source",
        href: "https://github.com/gitgooduoa/ankai",
      },
    ],
    tech: ["Next.js", "TypeScript", "Convex", "Clerk", "Tiptap", "OpenRouter"],
  },
  {
    name: "Homelab",
    description:
      "Self-hosted infrastructure spanning servers, containers, reverse proxies, backups and home networking, run to practise production-style operations.",
    tech: [
      "NixOS",
      "Docker",
      "Nginx",
      "Tailscale",
      "Forgejo",
      "Restic",
      "SOPS",
      "UniFi",
    ],
  },
  {
    name: "Bridging Plugin",
    description:
      "Multiplayer game server plugin with a session replay system, packet-level NMS hooks and an asynchronous database layer using coroutines.",
    tech: ["Kotlin", "Spigot", "Exposed", "MariaDB"],
  },
  {
    name: "PaperSpigot Patch",
    description:
      "Custom fork fixing a state desync bug where rejected out-of-range block placements left ghost blocks. It issues the missing update packets to keep the client in sync.",
    tech: ["Java", "PaperSpigot", "Minecraft", "NMS"],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science",
    institution: "University of Auckland",
    period: "2026 — 2028 (expected)",
  },
];

export const volunteering: VolunteerRole[] = [
  {
    title: "Head of Operations",
    org: "WaiMUN",
    period: "2024 — 2025",
  },
];

export const links: LinkItem[] = [
  { label: "Email", href: "mailto:james@blair.nz" },
  { label: "Twitter", href: "https://x.com/refrainsclub" },
  { label: "GitHub", href: "https://github.com/jameblai" },
  { label: "Forgejo", href: "https://git.blair.nz/jamesblair" },
];
