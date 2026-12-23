const experiences = [
  {
    id: "kairos",
    title: "Lead Software Engineer & Co-creator",
    company: "Kairos",
    period: "2026",
    overview: "I co-created Kairos, an open-source, self-hosted memory service that lets AI agents share knowledge and track how facts change over time.",
    description: [
      "Built REST APIs for ingesting and searching temporal knowledge graphs and extended the Python SDK with graph management and recovery tools.",
      "Used idempotency keys and PostgreSQL advisory locks to prevent duplicate writes when clients retried requests or submitted them concurrently.",
      "Designed recovery workflows that reconnect saved records in PostgreSQL to existing Neo4j data after a partial failure, avoiding repeat ingestion.",
      "Enforced graph-level permissions across the API and Model Context Protocol (MCP) server so agents could only read or write authorized graphs.",
      "Built a reusable memory skill for Claude Code and OpenAI Codex that lets agents save and recall project decisions across sessions through MCP.",
      "Configured HTTPS routing through Caddy for authenticated API requests and developer invitations as part of the AWS deployment.",
    ],
    skills: ["Python", "FastAPI", "PostgreSQL", "Neo4j", "Graphiti", "MCP", "React", "TypeScript", "AWS", "Docker", "Caddy"],
    website: "https://kairos-memory.github.io/kairos-site/",
    links: [{ label: "Kairos case study", url: "https://kairos-memory.github.io/kairos-site/#/case-study" }],
  },
  {
    id: "open-source",
    title: "Software Engineer",
    company: "Open source & freelance",
    period: "2025 - Present",
    overview: "I contribute to open-source projects like Basketcase and Crumbs and build websites for clients including Signature Nails Boutique.",
    description: [
      "For Basketcase, I connected the React interface to FastAPI and wrote the logic that routes incoming HTTP requests to the right basket.",
      "For Crumbs, I built the recipe retrieval pipeline behind Bitesize, including bulk recipe imports and support for vector and graph search.",
      "As a freelancer, I worked with Signature Nails Boutique to design and build a responsive React site that showcases the salon’s services and helps local customers find it.",
    ],
    skills: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "MongoDB", "SEO"],
    links: [
      { label: "Basketcase", url: "https://github.com/QuackOverflow/basketcase" },
      { label: "Crumbs", url: "https://github.com/christinelinster/crumbs" },
      { label: "Signature Nails Boutique", url: "https://signaturenailsboutique.vercel.app" },
    ],
  },
  {
    id: "rediron",
    title: "Oracle Practice Lead",
    company: "RedIron Technologies",
    period: "2021 - 2025",
    overview: "As Oracle Practice Lead, I served as both product manager and project manager. I worked alongside engineers to launch three SaaS products across eight multinational retailers.",
    description: [
      "I established the Oracle Cloud partnership and worked with engineers to set the product roadmap, prioritize the backlog, and plan releases.",
      "I coordinated RedIron and Oracle teams on the RI Commerce rollout to 855 stores, securing $800K in annual recurring revenue.",
      "I ran sprints for RI Transact, translating retailer needs into user stories and coordinating testing with engineers before deployment.",
      "I wrote the technical documentation and product positioning for Pulse, formerly Enterprise X-Ray, helping secure a 500-store pilot and rollout.",
    ],
    skills: ["Product Management", "Project Management", "Roadmap Planning", "Agile (Jira)", "Oracle Cloud", "Technical Documentation"],
    links: [

      { label: "X-Ray Listing", url: "https://cloudmarketplace.oracle.com/marketplace/en_US/listing/154048406" },
      { label: "RI Commerce Listing", url: "https://cloudmarketplace.oracle.com/marketplace/en_US/adf.task-flow?tabName=O&adf.tfDoc=%2FWEB-INF%2Ftaskflow%2Fadhtf.xml&application_id=125302027&adf.tfId=adhtf" },
      { label: "Press Release", url: "https://www.prnewswire.com/news-releases/redirons-cloud-based-retail-solution-now-powered-by-oracle-cloud-infrastructure-ri-commerce-now-available-in-the-oracle-cloud-marketplace-301567907.html" },
      { label: "Reference Arch", url: "https://docs.oracle.com/en/solutions/rediron-on-oci/index.html#GUID-479C4A62-8DFD-4D53-B63C-13CFDCA01D81" }
    ],
    website: "https://redirontech.com/"
  },

];

export default experiences;