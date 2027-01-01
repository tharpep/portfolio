import { boardMap } from "@/data/board-map";
import { claudeMap } from "@/data/claude-map";
import { harnessMap } from "@/data/harness-map";
import { kelsierMap } from "@/data/kelsier-map";
import { knowledgeMap } from "@/data/knowledge-map";
import { sazedMap } from "@/data/sazed-map";
import { vaultMap } from "@/data/vault-map";
import { workerMap } from "@/data/worker-map";
import { isYearMonth, type DateRange } from "./dates";
import type { SystemMap } from "./systemMap";

export interface ProjectImage {
  path: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  dates: DateRange;
  status: 'completed' | 'in-progress' | 'planned';
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  paperUrl?: string;
  hidden?: boolean;
  images?: ProjectImage[];
  challenge?: string;
  solution?: string[];
  result?: string;
  systemMap?: SystemMap;
  note?: string;
}

export interface ProjectGroup {
  id: string;
  name: string;
  projects: Project[];
}

const projects: Project[] = [
  {
    slug: "vault",
    title: "Vault",
    description: "My notes at home, shared with my agents. They can read all of it, and only write where I let them.",
    technologies: ["Markdown", "Git", "Obsidian", "MCP", "Python"],
    dates: { start: "2026-11", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "My notes and what my AI agents learned were in different places. I wanted one memory that we all use, without losing track of who wrote what.",
    solution: [
      "Made one way in, so my console, Sazed and Claude Code all work on the same copy",
      "Gave agents their own folder to write in. They can tag and link my notes but can't change the words",
      "Saved every change as a Git commit, so nothing an agent does is permanent",
      "Had Sazed file new notes by topic and show its reason",
      "Let notes come back on a date I pick, for things I want to see again"
    ],
    result: "In daily use, by me and by my Claude Code sessions.",
    systemMap: vaultMap,
    images: [{ path: "sazed-notes.jpg", caption: "The notes page, with sample data" }],
  },
  {
    slug: "agents-and-worker",
    title: "Agents and Worker",
    description: "Runs research and code jobs on my server. Code waits for my approval and comes back as a pull request.",
    technologies: ["Python", "Claude Code", "Gemini", "Linux", "bubblewrap", "GitHub Apps"],
    dates: { start: "2026-10", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted agents to keep working when I'm away from my desk, without handing them my accounts or my server.",
    solution: [
      "Split deciding from doing: Sazed holds the queue, limits and approvals, and the worker only runs the job it's given",
      "Ran each agent as its own user that can't read the worker's keys",
      "Ran the repo's tests in a sandbox with no internet, because they run code an agent just wrote",
      "Counted a test failure only if the agent's change caused it, then gave it one round to fix it",
      "Kept every push out of the worker. Sazed opens the pull request after the checks"
    ],
    result: "It runs research, reviews and code changes, and the code comes back as pull requests to review.",
    githubUrl: "https://github.com/tharpep/sazed-worker",
    systemMap: workerMap,
  },
  {
    slug: "sazed-board",
    title: "The Board",
    description: "Where my projects, plans and tasks live. Agents keep it up to date as they work, and I decide what goes ahead.",
    technologies: ["FastAPI", "PostgreSQL", "React", "TypeScript", "MCP"],
    dates: { start: "2026-10", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "With several agents working across my projects, I lost track of what was planned, what was running and what was waiting on me.",
    solution: [
      "Had each agent take a card before it starts and report when it stops, so the board fills itself in",
      "Drew every project as a map of its parts, with the open work on the part it changes",
      "Put what needs me first: plans to approve, questions to answer and pull requests to review",
      "Left the decisions to me. An agent can suggest work, but it can't approve its own"
    ],
    result: "It's how I run all of my projects now, including this site.",
    systemMap: boardMap,
    images: [{ path: "sazed-board.jpg", caption: "A project's map on the board, with sample data" }],
  },
  {
    slug: "claude-setup",
    title: "Claude Code Setup",
    description: "The rules, skills, hooks and agents I've built around Claude Code. It's how I'm learning AI engineering.",
    technologies: ["Claude Code", "Python", "Bash", "MCP", "Evals", "Gemini"],
    dates: { start: "2026-08", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "Claude Code is good on its own, but every session started from zero. I wanted it to work the way I do, and I wanted to learn what makes an agent reliable.",
    solution: [
      "Sorted what it knows by when it's needed: rules every time, skills for a kind of job, memory when it's relevant, and the vault when it looks",
      "Turned the rules that matter most into hooks, because a model can forget an instruction but can't skip a script",
      "Gave each kind of job its own agent, so the one that reviews the work isn't the one that wrote it",
      "Brought in Gemini for a second opinion on bigger decisions",
      "Wrote evals, which are tests for the instructions themselves"
    ],
    result: "I use it every day, and I keep changing it as I learn what works.",
    systemMap: claudeMap,
  },
  {
    slug: "personal-api-gateway",
    title: "API Gateway",
    description: "One way in to Google, GitHub, AI models and my own services, so the keys live in one place.",
    technologies: ["FastAPI", "Python", "Google OAuth", "Docker", "Anthropic API", "OpenRouter"],
    dates: { start: "2025-01", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "Managing authentication and API calls across multiple services (Google Calendar, Gmail, Tasks, AI providers) was becoming repetitive across projects, with scattered credentials and inconsistent patterns.",
    solution: [
      "Built a centralized FastAPI gateway with unified authentication via API keys",
      "Implemented Google OAuth 2.0 with automatic token refresh for all Google services",
      "Created OpenAI-compatible AI routing supporting Claude and OpenRouter providers",
      "First deployed to GCP Cloud Run, now running on my server at home"
    ],
    result: "Single endpoint powers the Sazed agent, automations platform, and knowledge base service. Clean separation of auth logic from application code, with consistent rate limiting and error handling across all consumers.",
    githubUrl: "https://github.com/tharpep/api-gateway",
  },
  {
    slug: "personal-automations",
    title: "Personal Automations Platform",
    description: "Automation platform organized by trigger type with YAML-driven configuration.",
    technologies: ["Python", "Docker", "Pushover", "Prompt Engineering"],
    dates: { start: "2025-01", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted a simple way to deploy personal automations without repeating infrastructure setup for each new task. It should write the logic and let the platform handle scheduling and deployment.",
    solution: [
      "Organized automations into trigger-type folders (scheduled/triggered/manual) with a YAML config system for schedules and settings",
      "Integrated with my Personal API Gateway for access to Google services (Calendar, Gmail, Tasks)",
      "Designed for extensibility—adding a new automation is just adding a Python file with YAML config",
      "Currently running daily and weekly AI context briefings as the first automations on the platform"
    ],
    result: "A personal automation framework where new scheduled tasks can be deployed by writing a single Python file. Currently powers AI-generated briefings, with more automations planned.",
    githubUrl: "https://github.com/tharpep/automations",
  },
  {
    slug: "azure-etl-pipeline",
    title: "Azure ETL Pipeline",
    description: "Automated Azure financial cost analysis pipeline using Microsoft Fabric and SQL.",
    technologies: ["Microsoft Fabric", "Azure Data Factory", "SQL", "Azure Functions", "Python", "Power BI"],
    dates: { start: "2025-05", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "A 13-step monthly Azure cost analysis process took managers 2-3 hours of manual work, with risk of errors and inconsistent results.",
    solution: [
      "Built automated ETL pipeline using Microsoft Fabric and Azure Data Factory",
      "Implemented fault-tolerant processing with error recovery and monitoring",
      "Created Power BI dashboards for automated financial reporting"
    ],
    result: "Reduced processing time by 95% (2-3 hours to 5-10 minutes), delivering reliable, repeatable results for financial analysis.",
  },
  {
    slug: "devops-scorecard",
    title: "Azure DevOps Sprint Scorecard",
    description: "Azure DevOps extension providing sprint health and status visibility.",
    technologies: ["React", "Next.js", "Node.js", "Azure DevOps Extension SDK", "VSIX", "Vite", "TypeScript"],
    dates: { start: "2025-06", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "Stakeholders lacked real-time visibility into sprint health and status within Azure DevOps, requiring manual status updates.",
    solution: [
      "Built Azure DevOps extension with embedded Next.js dashboard",
      "Integrated with Azure DevOps REST API for real-time sprint data",
      "Mentored high school intern in backend development"
    ],
    result: "Extension currently rolling out to project teams. Also mentored a high school intern on backend work during development.",
  },
  {
    slug: "python-spotify-manager",
    title: "Python Spotify Data Manager",
    description: "Python-based tools for Spotify data manipulation and visualization using RESTful API integration.",
    technologies: ["Python", "Spotify API", "Pandas", "RESTful APIs", "OAuth", "Data Visualization", "JSON"],
    dates: { start: "2024-01", end: "present" },
    status: "in-progress",
    highlights: [
      "Built API integration with Spotify's OAuth authentication system",
      "Implemented data analysis and visualization pipelines",
      "Created automated playlist management and music data insights",
      "Introduced me to personal projects, API consumption, and OAuth workflows"
    ],
    hidden: true
  },
  {
    slug: "dj-pete-beat-sequencer",
    title: "DJ Pete Beat Sequencer",
    description: "Embedded firmware with a STM32 microcontroller for interactive music production.",
    technologies: ["STM32", "C", "I2C", "DMA", "DAC", "SPI", "Adafruit NeoTrellis", "Embedded Systems"],
    dates: { start: "2024" },
    status: "completed",
    highlights: [],
    challenge: "For the Purdue Spark Challenge, I wanted to build something that combined my embedded systems coursework with music production.",
    solution: [
      "Implemented multiple communication protocols (I2C, DMA, DAC, SPI) on STM32 microcontroller",
      "Integrated Adafruit NeoTrellis RGB keypads for visual feedback and user interaction",
      "Developed real-time audio processing with low-latency performance"
    ],
    result: "Presented the working beat sequencer at the Spark Challenge. Good hands-on experience with low-level protocols and real-time audio.",
    images: [{ path: "djpete.jpg", caption: "Beat sequencer with NeoTrellis RGB keypad interface" }],
  },
  {
    slug: "kelsier",
    title: "Kelsier",
    description: "Terminal workspace for running several coding agents at once and seeing which one is waiting on me.",
    technologies: ["Bash", "Go", "tmux", "Claude Code hooks", "fzf", "jq", "GitHub Actions"],
    dates: { start: "2026-08", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "Running several coding agents at once is easy to start and hard to keep track of: which terminal holds which task, which branch it's on, and which one is waiting on me.",
    solution: [
      "Kept the agent untouched: tmux runs Claude Code in its own terminal, and kel only does the bookkeeping",
      "Used Claude Code's hooks and status line to report each agent's state, context use and cost, with no polling or background process",
      "Put a sidebar in every window that lists every agent, and a board that shows them all as tiles",
      "Added one key that jumps to the next agent waiting on me",
      "Made panes easy to arrange, with layouts I can save by name",
      "Shows what each branch still needs (commit, push, PR) from plain git",
      "Wrote it in Go and Bash, with tests that run on Linux and macOS on every push"
    ],
    result: "Version 0.12 is out. Next is making it easy for other people to install.",
    images: [{ path: "kelsier-tiles.jpg", caption: "The board, with sample data" }],
    systemMap: kelsierMap,
    githubUrl: "https://github.com/tharpep/kelsier"
  },
  {
    slug: "local-harness",
    title: "Local Harness",
    description: "An assistant that runs on AI models on my own PC, started with one command.",
    technologies: ["JavaScript", "llama.cpp", "Pi", "Qwen", "WSL2"],
    dates: { start: "2026-12", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted an everyday assistant that runs on models on my own PC.",
    solution: [
      "One command starts the model server and the assistant together, and stops the server when the last session closes",
      "Three profiles: a small model, an everyday one and a larger one for coding",
      "Built Agent Box alongside it: a sandbox where an agent's commands can only write to their own folder, can't read my files, and have no internet unless I allow a site"
    ],
    result: "An early prototype that runs on my PC. A laptop and a handheld are next.",
    systemMap: harnessMap,
    images: [{ path: "local-harness.jpg", caption: "A 9B model on my PC answering a question about sample notes" }],
  },
  {
    slug: "carousel-studio",
    title: "Carousel Studio",
    description: "A browser editor for multi-slide photo and video posts.",
    technologies: ["TypeScript", "React", "Vite"],
    dates: { start: "2026-11", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted to lay out multi-slide posts from my own photos and videos in the browser.",
    solution: [
      "Slides sit side by side on one canvas, so a photo can run across two of them",
      "Works with both photos and video"
    ],
    result: "Still in progress.",
    images: [{ path: "carousel-studio.jpg", caption: "A post made from my Japan photos" }],
  },
  {
    slug: "ai-system-prompt",
    title: "AI System Prompt Framework",
    description: "IDE prompt that aims to standardize AI-assisted coding workflows across engineering teams.",
    technologies: ["OpenAI API", "Prompt Engineering", "Cursor IDE", "Windsurf IDE", "Python", "Custom GPTs"],
    dates: { start: "2025-08", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "Engineering teams needed consistent AI-assisted coding workflows across multiple IDEs, with varying levels of AI experience among developers.",
    solution: [
      "Co-developed master IDE prompt standardizing AI workflows across Cursor, Windsurf, and VS Code",
      "Led 2 company-wide lunch and learns on ChatGPT setup and prompt usage",
      "Conducted 17 group/individual AI check-ins and mentored an intern"
    ],
    result: "Established AI standards and best practices across engineering departments, improving team comfort and productivity with AI tools.",
  },
  {
    slug: "custom-gpts",
    title: "Custom GPTs",
    description: "Custom GPTs for enterprise and personal use, including a system prompt builder and student career archivist.",
    technologies: ["OpenAI GPT", "Custom GPT Development", "Prompt Engineering", "API Integration", "Workflow Automation"],
    dates: { start: "2024-01", end: "present" },
    status: "completed",
    highlights: [
      "Built system prompt builder for all skill levels",
      "Developed student career archivist GPT adopted internally",
      "Focused on prompt engineering and user experience",
      "Integrated OpenAI tools into productivity workflows"
    ],
    hidden: true
  },
  {
    slug: "fm-radio-research",
    title: "FM Radio Detection & Demodulation",
    description: "Research project engineering automated FM radio signal detection using USRP software-defined radio and GNU Radio.",
    technologies: ["USRP", "GNU Radio", "Signal Processing", "Python", "Software-Defined Radio", "RF Engineering"],
    dates: { start: "2024" },
    status: "completed",
    highlights: [],
    challenge: "For an ECE research project, I worked on automating FM signal detection using software-defined radio.",
    solution: [
      "Engineered automated FM detection system using USRP and GNU Radio",
      "Implemented signal processing algorithms for demodulation",
      "Built Python automation scripts for signal analysis workflows"
    ],
    result: "Built a working FM detection and demodulation system. Learned a lot about RF engineering and signal processing in practice.",
  },
  {
    slug: "knowledge-base",
    title: "Knowledge Base",
    description: "Searches my own documents, by meaning and by exact words. It stays in sync with Google Drive.",
    technologies: ["FastAPI", "Python", "PostgreSQL", "pgvector", "Voyage AI", "Google Drive API", "Docker", "Poetry"],
    dates: { start: "2025-08", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted a private, searchable knowledge base backed by my own documents — Google Docs, PDFs, spreadsheets — with retrieval quality beyond basic keyword or single-vector search.",
    solution: [
      "Built hybrid retrieval pipeline combining dense vector search (pgvector) with PostgreSQL full-text search, fused via Reciprocal Rank Fusion (RRF)",
      "Applied Voyage AI reranking as a final stage to maximize result relevance",
      "Implemented incremental Google Drive sync with folder change detection and category-based document filtering",
      "Exposed an OpenAI-compatible chat completions endpoint with RAG injection",
      "First deployed to GCP Cloud Run, now running on my server at home"
    ],
    result: "Deployed and in active use. Powers document retrieval for the Sazed agent.",
    systemMap: knowledgeMap,
    githubUrl: "https://github.com/tharpep/knowledge-base",
  },
  {
    slug: "sazed",
    title: "Sazed",
    description: "My home lab, and the AI that runs on it. The server is the body and Sazed is the mind: it chats, remembers and runs other agents.",
    technologies: ["Python", "FastAPI", "Anthropic SDK", "React 19", "TypeScript", "Tauri", "Vite", "Zustand", "FastMCP", "PostgreSQL", "Docker", "Poetry"],
    dates: { start: "2025-01", end: "present" },
    status: "in-progress",
    highlights: [],
    challenge: "I wanted an AI that knew my context, could act on it and remembered it later, from any of my devices. It started as a chat agent and grew into the whole system at home.",
    solution: [
      "Built a FastAPI agent service using the Anthropic SDK with a multi-turn agentic loop",
      "Implemented 20+ tools covering Google Calendar, Tasks, Gmail, Drive, knowledge base search, and Pushover notifications — all routed through the Personal API Gateway",
      "Designed persistent agent memory with post-session fact extraction and summarization using Claude Haiku",
      "Built a cross-platform desktop and web frontend with React 19, Vite, and Tauri featuring real-time SSE streaming and tool call visualization",
      "Created a FastMCP bridge exposing Sazed to Claude Desktop via stdio MCP transport as a single ask_sazed tool"
    ],
    result: "In daily use. It runs on a server at home, with a web console and a desktop app.",
    githubUrl: "https://github.com/tharpep/sazed",
    systemMap: sazedMap,
    images: [{ path: "sazed-home.jpg", caption: "The home screen, with sample data" }],
    note: "A lot of Sazed is an experiment. I like ideating, and building it is fun, so I'm always adding and removing things to test what would actually be practical. Some of it may never end up being used.",
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    description: "Portfolio website with Next.js 15 App Router.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Vercel", "GitHub Actions", "Python", "Spotify API"],
    dates: { start: "2025-05", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "Needed a portfolio site to showcase my work. Used it as a chance to learn Next.js 15 and set up some automation.",
    solution: [
      "Built with Next.js 15 App Router and React 19 Server Components",
      "Wrote Python scripts, run by GitHub Actions, that fetched my top songs from Spotify",
      "Configured auto-deployment on Vercel with preview URLs per PR"
    ],
    result: "Live at pryce-tharpe.dev.",
    githubUrl: "https://github.com/tharpep/portfolio",
    demoUrl: "https://pryce-tharpe.dev"
  },
  {
    slug: "photography-portfolio",
    title: "Photography Portfolio",
    description: "Photography portfolio with auto-discovered collections from Cloudinary, AI-generated titles, and camera details for each photo.",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Cloudinary", "Anthropic SDK", "View Transitions API"],
    dates: { start: "2025-05", end: "present" },
    status: "completed",
    highlights: [],
    challenge: "Wanted a photography site that required zero code changes to add new content — just upload a folder to Cloudinary and it appears automatically with a proper title and description.",
    solution: [
      "Built zero-config collection discovery from Cloudinary folder structure via the Admin API",
      "Integrated Claude Haiku to generate collection titles and descriptions at request time, cached with ISR",
      "Implemented EXIF metadata extraction pipeline from Cloudinary and blur-up placeholder generation with aggressive caching",
      "Used the View Transitions API for smooth page-to-page navigation as a progressive enhancement"
    ],
    result: "Adding a new collection is just uploading a folder to Cloudinary — no code changes, no config files, no redeployment.",
    githubUrl: "https://github.com/tharpep/portfolio",
    demoUrl: "https://pryce-tharpe.dev/photography"
  },
  {
    slug: "simrag-reproduction",
    title: "SimRAG Reproduction Study",
    description: "Reproduction study of a paper implementing similarity-based RAG with two-stage fine-tuning on consumer hardware.",
    technologies: ["Python", "RAG", "Qdrant", "Sentence Transformers", "Ollama", "Purdue GenAI API", "PyTorch", "Docker", "Poetry"],
    dates: { start: "2025-08", end: "2025-12" },
    status: "completed",
    highlights: [],
    challenge: "Reproduce and understand the SimRAG paper's similarity-based RAG techniques, implementing on consumer hardware to learn RAG fundamentals.",
    solution: [
      "Built provider-agnostic interface supporting local (Ollama) and cloud LLMs",
      "Implemented two-stage fine-tuning: instruction following, then domain adaptation",
      "Created test suite with mocked dependencies for reproducible testing"
    ],
    result: "Successfully trained and tested on consumer hardware (RTX 3080). Fine-tuning showed limited improvement because the 1.5B model I used was smaller than the paper's 8B/27B models, highlighting the importance of model capacity in RAG systems.",
    githubUrl: "https://github.com/tharpep/SimRAG-Reproduction",
    paperUrl: "/papers/SimRAG_Reproduction.pdf"
  },
  {
    slug: "ece461-model-registry",
    title: "Trustworthy Model Registry",
    description: "Group project building a model registry with AWS deployment.",
    technologies: ["AWS ECS", "AWS Fargate", "Python", "FastAPI", "React", "Next.js", "Docker", "GitHub Actions"],
    dates: { start: "2025-08", end: "2025-12" },
    status: "completed",
    highlights: [],
    challenge: "For ECE 46100 (Software Engineering), my team built a model registry in sprints, set up like a real software job. I led the AWS infrastructure and implemented the trustworthiness metrics.",
    solution: [
      "Designed and deployed AWS ECS/Fargate infrastructure for containerized hosting",
      "Implemented three evaluation metrics: Reproducibility, Reviewedness, and Treescore",
      "Built React frontend with Next.js and FastAPI backend"
    ],
    result: "Shipped a working registry on AWS, with a milestone every week.",
    images: [{ path: "trustedmodelregistry_healthboard.png", caption: "System health monitoring dashboard" }],
    githubUrl: "https://github.com/Anjali-Vanamala/ECE461_Part2"
  },
  {
    slug: "team35-seniordesign",
    title: "Senior Design GenAI Subsystem",
    description: "Built the generative AI subsystem for a multi-platform cognitive coaching application.",
    technologies: ["Python", "FastAPI", "RAG", "Qdrant", "Ollama", "Purdue GenAI API", "Typer CLI", "Docker"],
    dates: { start: "2025-08", end: "2025-12" },
    status: "completed",
    highlights: [],
    challenge: "For Senior Design, I built the GenAI subsystem for a cognitive coaching app. My part handled artifact generation and the RAG-powered chat.",
    solution: [
      "Architected RAG system with Qdrant vector storage and document ingestion pipeline",
      "Built artifact generation (flashcards, MCQ, insights) with schema validation",
      "Developed interactive chat with three-layer context (RAG + Summary + Recent messages)"
    ],
    result: "Delivered working subsystem that integrated with the team's mobile and web frontends.",
    images: [{ path: "genai_diagram.png", caption: "GenAI subsystem architecture" }],
    githubUrl: "https://github.com/tharpep/team35-seniordesign"
  },
  {
    slug: "tradingcard-collection-manager",
    title: "Trading Card Collection Manager",
    description: "Full-stack web application for managing trading card collections with multi-user authentication.",
    technologies: ["React", "TypeScript", "FastAPI", "Supabase", "PostgreSQL", "Row Level Security", "Shadcn UI", "Vite"],
    dates: { start: "2025-08", end: "2025-12" },
    status: "in-progress",
    highlights: [],
    hidden: true,
    challenge: "Side project to learn authentication and database security. Building a multi-user app with Supabase.",
    solution: [
      "Implemented Supabase Auth with JWT token management",
      "Built Row Level Security (RLS) policies for data isolation",
      "Created responsive React frontend with Shadcn UI and admin CLI"
    ],
    result: "Completed core authentication and user management. Currently on pause while focusing on other projects.",
    githubUrl: "https://github.com/tharpep/tradingcard_project"
  }
];

// Helper to get visible projects only
const visibleProjects = projects.filter(p => !p.hidden);

export const projectStatusLabel = (status: Project["status"]) =>
  status === "completed" ? "Completed" : status === "in-progress" ? "In Progress" : "Planned";

// Content checks. Cards reserve three lines for the description (about 140
// characters at every screen width), so longer text gets cut off. These warn in
// the dev server and build logs rather than failing the build.
const DESCRIPTION_MAX = 140;
for (const p of visibleProjects) {
  if (p.description.length > DESCRIPTION_MAX) {
    console.warn(`[projects] "${p.slug}" description is ${p.description.length} characters; cards show about ${DESCRIPTION_MAX}.`);
  }
  if (!isYearMonth(p.dates.start) || (p.dates.end && p.dates.end !== "present" && !isYearMonth(p.dates.end))) {
    console.warn(`[projects] "${p.slug}" dates must be "YYYY-MM" or "YYYY" (end may be "present").`);
  }
}

const bySlugs = (slugs: string[]): Project[] =>
  slugs
    .map(slug => visibleProjects.find(p => p.slug === slug))
    .filter((p): p is Project => p !== undefined);

const projectGroups: ProjectGroup[] = [
  {
    id: "building",
    name: "What I'm Building",
    projects: bySlugs(["sazed", "claude-setup", "kelsier", "local-harness", "carousel-studio"])
  },
  {
    id: "purdue",
    name: "At Purdue",
    projects: bySlugs(["simrag-reproduction", "ece461-model-registry", "team35-seniordesign", "dj-pete-beat-sequencer", "fm-radio-research"])
  },
  {
    id: "other",
    name: "Also Built",
    projects: bySlugs(["ai-system-prompt", "azure-etl-pipeline", "devops-scorecard", "portfolio", "photography-portfolio"])
  }
];

const sazedParts = bySlugs(["vault", "agents-and-worker", "sazed-board", "knowledge-base", "personal-api-gateway"]);
const sazedPages = [...sazedParts, ...bySlugs(["personal-automations"])];

export const getProjectGroups = (): ProjectGroup[] => projectGroups;

export const getFeaturedProjects = (): Project[] => projectGroups[0].projects;

export const getListedCount = (): number =>
  projectGroups.reduce((total, group) => total + group.projects.length, 0);

export const getAllProjects = (): Project[] => {
  return visibleProjects;
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(p => p.slug === slug);
};

export const getParentProject = (slug: string): Project | undefined =>
  sazedPages.some(p => p.slug === slug) ? getProjectBySlug("sazed") : undefined;

export const getParts = (slug: string): Project[] => (slug === "sazed" ? sazedParts : []);

for (const p of visibleProjects) {
  if (![...projectGroups.flatMap(g => g.projects), ...sazedPages].includes(p)) {
    console.warn(`[projects] "${p.slug}" is in no group, so no page lists it.`);
  }
}

const neighbour = (slug: string, step: 1 | -1): Project | undefined => {
  const siblings = [...projectGroups.map(g => g.projects), sazedPages].find(list => list.some(p => p.slug === slug));
  if (!siblings) return undefined;
  const index = siblings.findIndex(p => p.slug === slug);
  return siblings[(index + step + siblings.length) % siblings.length];
};

export const getNextProject = (slug: string): Project | undefined => neighbour(slug, 1);

export const getPreviousProject = (slug: string): Project | undefined => neighbour(slug, -1);
