// Site content that is shared between pages. Copy matches the Figma page frames.

export const SITE = {
  name: "Standen",
  origin: "https://www.standen.io",
  email: "tomas@standen.io",
  linkedin: "https://www.linkedin.com/in/tomas-jones1/",
  calendar: "https://calendly.com/standen/discovery-call",
  tagline: "Independent product engineering.",
  entity:
    "Standen is an independent product engineering company founded by Tomas Jones. It builds proprietary software for B2B businesses: proprietary products, data and intelligence systems, applied AI and ongoing product development. Clients own the custom software and source code. Standen is based in the UK.",
  founderBio: "Founder of Standen. A British software entrepreneur who built and sold his first B2B software business at seventeen.",
};

export const NAV = [
  ["Work", "/work"],
  ["What we build", "/what-we-build"],
  ["Approach", "/approach"],
  ["About", "/about"],
  ["Insights", "/insights"],
];

export const PRINCIPLES = [
  ["Commercial understanding", "We start with how your business sells and delivers its services, then decide what the software should do."],
  ["Direct collaboration", "You work with the people building your product, alongside your founders and product leads, not at arm’s length."],
  ["Software you own", "Custom software and source code are yours, subject to agreed contractual terms and third-party licensing."],
];

export const STATEMENT = ["Your expertise deserves its own technology.", " When off-the-shelf software no longer reflects the way you work, Standen provides the engineering to move your ideas forward."];

export const STEPS = [
  ["Understand", "Establish the commercial objective, existing workflows and product requirements."],
  ["Build", "Develop a focused, dependable solution with regular communication and clear milestones."],
  ["Evolve", "Continue improving the software as the business, its customers and its ambitions develop."],
];

export const TYPICAL = [
  "Buyer and contact intelligence platforms",
  "AI-powered content personalisation",
  "Data enrichment and processing tools",
  "Client-facing platforms and portals",
  "Internal campaign management systems",
  "Workflow automation and integrations",
  "Improvements to existing products",
];

export const FAQS = {
  priced: ["How is a project priced?", "We agree the scope and provide a fixed quote before work begins. Initial builds are billed 50% upfront and 50% on delivery; ongoing work is a monthly retainer scoped around your product."],
  long: ["How long does a build take?", "An agreed-scope build takes 14 days from a ready-to-build start: the scope is confirmed, the deposit is paid and the necessary access and materials are supplied. Client delays extend the delivery date. Larger products have a timeline agreed for their scope."],
  existing: ["Can you build on what we already have?", "Yes. We review the existing product and codebase before scoping an extension or rebuild. We can also work alongside your developers on an agreed part of the product."],
  own: ["Will we own the code?", "Yes. At handover, you receive the source code, deployment access and information needed to run and develop your product."],
  after: ["What happens after launch?", "Optional ongoing support is available through a monthly retainer, priced around your product and the support required. Larger additions and new features are scoped separately."],
  first: ["What happens on the first call?", "We talk through your idea or existing product, what you need built and your intended timing. From there, we agree the next step towards a scope and quote."],
  conditions: ["Are there any conditions on ownership?", "Custom software and source code are yours, subject to agreed contractual terms and third-party licensing."],
};
export const HOME_FAQS = ["priced", "long", "existing", "own", "after", "first"];
export const FAQ_GROUPS = [
  ["Pricing and timing", ["priced", "long"]],
  ["Working together", ["first", "existing", "after"]],
  ["Ownership", ["own", "conditions"]],
];

export const SERVICES = [
  {
    slug: "proprietary-products", name: "Proprietary products", h1: "Proprietary software products",
    title: "Proprietary software development | Standen",
    description: "Software that becomes part of your service offering. Products you own, built around how you sell and deliver your services.",
    lead: "Develop software that becomes part of your service offering and gives your business greater control over its capabilities.",
    answer: "Standen designs and builds proprietary software for B2B businesses: products you own, built around how you sell and deliver your services. Suitable, agreed-scope builds are delivered in 14 days, and the custom software and source code are yours.",
    covers: ["Client-facing platforms and portals", "Internal campaign management systems", "SaaS products, from first version to launch", "Tools that replace manual steps in client delivery"],
    related: ["ohmypod", "shelfexact"],
    faqs: [
      ["What is proprietary software?", "Software built for and owned by one business, rather than licensed from a vendor. It is shaped around your own workflows, data and customers, so competitors cannot simply buy the same thing."],
      ["When does it make sense to build rather than buy?", "When the workflow, data model or customer experience is the thing you compete on. If a mature product already does the job and it is not where you differentiate, buying is usually the right call."],
      ["Will we own the code?", "Yes. At handover, you receive the source code, deployment access and information needed to run and develop your product."],
    ],
  },
  {
    slug: "intelligence-and-data", name: "Intelligence and data", h1: "Data and intelligence systems",
    title: "Data and intelligence systems | Standen",
    description: "Systems that collect, enrich and connect business data, making it more useful to your team and your customers.",
    lead: "Build systems that collect, process and connect information, making it more useful to your team and your customers.",
    answer: "Standen builds systems that collect, enrich and connect business data, such as contact intelligence platforms and data processing tools. The result is information your team and customers can act on, inside software you own.",
    covers: ["Buyer and contact intelligence platforms", "Data enrichment and processing tools", "Research and reporting dashboards", "Pipelines that connect the data sources you already have"],
    related: ["scrapr-io", "fx-quant-research-platform"],
    faqs: [
      ["What kinds of data systems do you build?", "Platforms that collect, enrich and connect information: contact intelligence, data enrichment and processing tools, and dashboards that make large datasets easier to inspect, compare and act on."],
      ["Can you work with the data and tools we already have?", "Yes. We review the existing product and codebase before scoping an extension or rebuild. We can also work alongside your developers on an agreed part of the product."],
      ["How long does a build take?", "An agreed-scope build takes 14 days from a ready-to-build start: the scope is confirmed, the deposit is paid and the necessary access and materials are supplied. Larger products have a timeline agreed for their scope."],
    ],
  },
  {
    slug: "applied-ai", name: "Applied AI", h1: "Applied AI for commercial workflows",
    title: "Applied AI for commercial workflows | Standen",
    description: "AI integrated into specific commercial workflows where it delivers practical, measurable value, starting from the commercial objective.",
    lead: "Integrate artificial intelligence into specific commercial workflows where it can deliver practical, measurable value.",
    answer: "Standen integrates AI into specific commercial workflows rather than adding it for its own sake. We start with the workflow and the commercial objective, then implement AI where it delivers practical, measurable value.",
    covers: ["AI-powered content personalisation", "Workflow automation and integrations", "AI features inside the products you already run", "Filtering and classifying information at volume"],
    related: ["fx-quant-research-platform", "scrapr-io"],
    faqs: [
      ["What does applied AI mean?", "Using artificial intelligence inside a specific business workflow, such as personalising content or automating a repeated step, where its value can be measured. It is the opposite of adding AI as a general feature with no defined job."],
      ["Where do you start?", "With the commercial objective and the existing workflow. We establish what the software should do before deciding where AI belongs in it."],
      ["Do we own what you build?", "Custom software and source code are yours, subject to agreed contractual terms and third-party licensing."],
    ],
  },
  {
    slug: "product-development", name: "Product development", h1: "Product development for existing software",
    title: "Product development and engineering partner | Standen",
    description: "Feature development, roadmap execution, integrations and maintenance for your existing software, on a monthly retainer.",
    lead: "Extend your existing technology, introduce new features and work through your roadmap with a dependable engineering partner.",
    answer: "Standen works alongside your product team as an ongoing engineering partner: feature development and roadmap execution, technical architecture and integrations, and maintenance, monitoring and performance, on a monthly retainer scoped around your product.",
    covers: ["Feature development and roadmap execution", "Technical architecture and integrations", "Improvements to existing products", "Maintenance, monitoring and performance"],
    related: ["shelfexact", "ohmypod"],
    faqs: [
      ["Can you build on what we already have?", "Yes. We review the existing product and codebase before scoping an extension or rebuild. We can also work alongside your developers on an agreed part of the product."],
      ["How is ongoing work priced?", "Through a monthly retainer, priced around your product and the support required. Larger additions and new features are scoped separately."],
      ["Can you work alongside our developers?", "Yes. We can own the build or work alongside your developers on an agreed part of the product."],
    ],
  },
];

const TOM_QUOTE = "“Huge credit to Tomas Jones for moving fast, keeping scope tight, and building properly from day one.”";

export const CASES = [
  {
    slug: "ohmypod", name: "OhMyPod", category: "Client product",
    title: "OhMyPod case study: podcast SaaS built in 21 days | Standen",
    description: "How Standen took OhMyPod from an idea to a live, owned podcast SaaS in 21 days, with a fixed quote and full source-code handover.",
    lead: "A platform helping podcast hosts and guests find each other, arrange appearances and keep track of requests.",
    summary: "A platform helping podcast hosts and guests find each other, arrange appearances and keep track of requests. Built for Tom Sargent, from initial scope through to launch.",
    logo: "ohmypod.svg",
    quote: { short: TOM_QUOTE, long: "“Huge credit to Tomas Jones for moving fast, keeping scope tight, and building properly from day one. No fluff. Just execution.”", name: "Tom Sargent", role: "Founder, OhMyPod", img: "tom-sargent.webp" },
    facts: [["Client", "Tom Sargent"], ["Type", "Podcast SaaS"], ["Timeline", "21 days"], ["Services", "SaaS MVP / Product strategy"]],
    challenge: "Tom had a clear idea for a custom SaaS, but it needed to become a buildable product without drifting into unnecessary complexity. The important work was deciding what the software actually needed to do, what counted as MVP, and what could wait until the next phase.",
    delivered: "We built the core journey from creating a host or guest profile through to finding a match and arranging a podcast appearance. The product included availability and scheduling, requests and confirmations, onboarding and a dashboard for tracking the pipeline. Tom could review the product on a private live link while it was being built. Once complete, hosting, database and source code were transferred so he owned the software.",
    results: ["Live SaaS product in 21 days", "Fixed quote and clear feature list before build", "Private live link available from day one", "Hosting, database, and source code fully transferred"],
    involved: ["Product scoping", "Full-stack web app", "Authentication", "Database", "Deployment", "Source-code handover"],
  },
  {
    slug: "shelfexact", name: "ShelfExact", category: "Client product",
    title: "ShelfExact case study: inventory SaaS | Standen",
    description: "Inventory SaaS across web, iOS and Android, giving growing businesses one place to scan, receive, move, track and audit stock.",
    lead: "Inventory SaaS across web, iOS and Android, giving growing businesses one place to scan, receive, move, track and audit inventory across multiple locations.",
    summary: "Inventory SaaS across web, iOS and Android. Built with Gabor to give growing businesses one place to scan, receive, move, track and audit inventory across multiple locations.",
    shot: { name: "shelfexact", widths: [640, 1024], w: 1024, h: 588, alt: "ShelfExact inventory dashboard" },
    facts: [["Client", "Gabor"], ["Type", "Inventory SaaS"], ["Timeline", "To be confirmed"], ["Services", "Web, iOS and Android apps"]],
    challenge: "Growing businesses holding stock in more than one location need a single place to scan, receive, move, track and audit it.",
    delivered: "We built ShelfExact with Gabor as an inventory SaaS across web, iOS and Android, giving teams one place to scan, receive, move, track and audit inventory across multiple locations.",
    results: ["One product across web, iOS and Android", "Scan, receive, move, track and audit in one place", "Built for inventory across multiple locations"],
    involved: ["Web app", "iOS app", "Android app", "Inventory tracking", "Multi-location stock"],
  },
  {
    slug: "fx-quant-research-platform", name: "FX Quant", category: "Client product",
    title: "FX Quant case study: forex research platform | Standen",
    description: "A forex research platform with market data views, automated backtesting and predictive analytics, delivered in 12 days.",
    lead: "A complete forex research platform for exploring price data, testing strategies, and turning market information into usable insight.",
    summary: "A complete forex research platform for exploring price data, testing strategies, and turning market information into usable insight.",
    shot: { name: "fx-quant", widths: [800, 1600], w: 1600, h: 849, alt: "FX Quant research platform dashboard" },
    facts: [["Client", "Custom project"], ["Type", "Forex research platform"], ["Timeline", "12 days"], ["Services", "Financial tech / Research dashboard"]],
    challenge: "The client needed a unified research environment for forex analysis. Market data, backtesting, and predictive signals were scattered, making it difficult to move from raw information to confident decisions.",
    delivered: "We built a full-stack platform with market data views, automated backtesting, predictive analytics, and clean dashboard interfaces. The system made complex financial datasets easier to inspect, compare, and act on.",
    results: ["Delivered in 12 days", "Real-time data feeds centralised", "Backtesting and analytics in one interface", "Designed for fast research workflows"],
    involved: ["Dashboard UI", "Data visualisation", "Backtesting logic", "Predictive analytics", "Market data pipeline"],
  },
  {
    slug: "scrapr-io", name: "Scrapr", category: "Our own product",
    title: "Scrapr case study: lead-generation SaaS | Standen",
    description: "Scrapr brings lead collection, enrichment and export into one workflow. Built and developed as Standen’s own SaaS product.",
    lead: "A lead-generation platform bringing lead collection, enrichment and export into one workflow. Built and developed by Tomas.",
    summary: "A lead-generation platform bringing lead collection, enrichment and export into one workflow. Built and developed by Tomas.",
    short: "A lead-generation platform bringing lead collection, enrichment and export into one workflow.",
    shot: { name: "scrapr", widths: [800, 1600], w: 1600, h: 854, alt: "Scrapr lead-generation dashboard, with lead data redacted" },
    facts: [["Client", "Standen (our own product)"], ["Type", "Lead-generation SaaS"], ["Timeline", "Ongoing product"], ["Services", "Lead generation / SaaS"]],
    challenge: "Sales teams need qualified lead data quickly, but manual prospecting is slow and generic databases are often stale or incomplete.",
    delivered: "Scrapr packages lead scraping, enrichment, storage, and export workflows into a fast SaaS dashboard. It gives users real email addresses and phone numbers for decision-makers without forcing them through manual research.",
    results: ["Lead collection, enrichment and export in one workflow", "Decision-maker contact data", "Built and developed as Standen’s own SaaS product"],
    involved: ["SaaS dashboard", "Lead scraping", "Data enrichment", "Background jobs", "Exports"],
  },
];

// Case studies from the previous site that have no page in the new design.
export const RETIRED_CASES = ["crypto-news-scraper", "instagram-lead-scraper", "lead-magnet-generator", "real-estate-property-prediction", "rethink-demand"];

export const LEGAL = {
  privacy: {
    h1: "Privacy policy", title: "Privacy policy | Standen", updated: "January 2026",
    description: "How Standen collects, uses and protects personal data when you use our website or services.",
    intro: "Standen is committed to protecting your privacy. This policy explains how we collect, use and protect your personal data when you use our website or services.",
    sections: [
      ["Information we collect", "We may collect: (1) information you provide when you contact us (name, email, company, message); (2) usage data such as IP address, browser type and pages visited; (3) cookies and similar technologies as described in our cookie notice."],
      ["How we use it", "We use your data to respond to enquiries, deliver our services, improve our website and comply with legal obligations. We do not sell your data to third parties."],
      ["Legal basis", "We process personal data where necessary for contract performance, legitimate interests (e.g. improving our services) or with your consent where required."],
      ["Retention and security", "We retain data only as long as needed for the purposes above or as required by law. We use appropriate technical and organisational measures to protect your data."],
      ["Your rights", "You have the right to access, rectify, erase, restrict processing, object and data portability where applicable. You may lodge a complaint with a supervisory authority. To exercise your rights, contact us at the details on our website."],
      ["Contact", "For privacy enquiries, email <a href=\"mailto:tomas@standen.io\">tomas@standen.io</a>."],
    ],
  },
  terms: {
    h1: "Terms of use", title: "Terms of use | Standen", updated: "January 2026",
    description: "The terms that govern use of the Standen website and any services we provide.",
    intro: "These terms govern your use of the Standen website and any services we provide. By using our site or services you agree to these terms.",
    sections: [
      ["Services", "Standen provides custom software, SaaS development, MVP development and related services. Specific deliverables, timelines and fees are set out in separate agreements or statements of work."],
      ["Use of the website", "You may use our website for lawful purposes only. You must not attempt to gain unauthorised access to our systems, transmit harmful code or use the site in a way that could damage or impair it."],
      ["Intellectual property", "Content on this website (text, design, logos) is owned by Standen or licensed to us. You may not copy, modify or distribute it without our prior written consent. Work we create for you is governed by the terms of your project agreement."],
      ["Limitation of liability", "To the fullest extent permitted by law, we exclude liability for indirect, consequential or special loss arising from your use of the website or our services. Our total liability in connection with any contract shall not exceed the fees paid by you for the relevant project."],
      ["Changes", "We may update these terms from time to time. The last updated date at the top indicates when they were last revised. Continued use of the site after changes constitutes acceptance."],
      ["Contact", "For questions about these terms, email <a href=\"mailto:tomas@standen.io\">tomas@standen.io</a>."],
    ],
  },
};

// The two Insights pages designed in full in Figma. Everything else in Insights is
// carried over from the previous site (site/content/insights.json).
export const FEATURED_ARTICLE = {
  type: "article", slug: "when-to-build-custom-software-vs-saas", url: "/blog/when-to-build-custom-software-vs-saas",
  title: "When to build custom software vs use existing SaaS", date: "2024-12-18",
  excerpt: "Deciding between bespoke build and off-the-shelf tools? We break down the trade-offs so you can choose with confidence.",
  takeaways: [
    "Buy off-the-shelf when the workflow is industry-standard and your edge lies elsewhere.",
    "Build when the software is the product you sell, or the workflow is where you compete.",
    "Most companies combine both: commodity tools around a custom core.",
  ],
  intro: "Not every problem needs custom software. Some need a better process inside tools you already pay for. This guide helps founders decide when to buy, when to build, and when to combine both.",
  sections: [
    { h: "Use off-the-shelf SaaS when", list: ["The workflow is industry-standard (email, accounting, generic CRM).", "Mature products exist and your edge is not in that workflow.", "Time to value matters more than perfect fit.", "Your team is small and admin overhead must stay low."] },
    { h: "Build custom software when", list: ["Your product is the software you sell.", "Internal ops are your bottleneck and spreadsheets are failing.", "Integrations between five tools cost more than one owned system.", "Data model, permissions or compliance do not fit vendor shapes.", "You need 100% code ownership for investors or acquirers."] },
    { h: "The hybrid pattern", p: "Most companies use HubSpot or similar for marketing, Stripe for payments, and custom software for the core workflow. Draw a line: generic commodity vs competitive advantage. Build the second category." },
    { h: "Score it in 20 minutes", p: "Use our <a href=\"/guides/build-vs-buy-scorecard\">build vs buy scorecard</a>: score fit, repetition, integration pain, ownership and glue work. Same sheet every time you evaluate a vendor." },
    { h: "Cost framing", p: "SaaS seat fees scale with headcount. Custom software has upfront build cost but flat maintenance. When seat fees exceed build ROI inside 12 to 18 months, custom often wins for internal ops." },
    { h: "Common mistakes", list: ["Building because a demo was exciting, not because the workflow repeats weekly.", "Buying enterprise SaaS that requires a full-time admin.", "Starting custom without acceptance criteria."] },
  ],
  related: ["custom-build-vs-off-the-shelf", "build-vs-buy-scorecard", "ownership-model"],
};

export const FEATURED_COMPARISON = {
  type: "comparison", slug: "custom-build-vs-off-the-shelf", url: "/compare/custom-build-vs-off-the-shelf",
  title: "Custom build vs off-the-shelf software", updated: "May 2026",
  excerpt: "Off-the-shelf tools win when the job is standard. Custom wins when your workflow, data model or customer experience is the thing you compete on.",
  answer: "Off-the-shelf tools win when the job is standard. Custom wins when your workflow, data model or customer experience is the thing you compete on, and you want to own it.",
  cols: ["Off-the-shelf software", "Custom build"],
  rows: [
    ["Best when", "The job is standard and not where you differentiate", "The workflow, data model or customer experience is what you compete on"],
    ["Upfront cost", "Lower", "Higher, with a fixed quote agreed before work begins"],
    ["Time to start", "Fastest: sign up and configure", "14 days for suitable, agreed-scope builds"],
    ["Fit", "You adapt your process to the product", "Built around how your business works"],
    ["Maintenance", "Included in the subscription", "Yours to run, or covered by a monthly retainer"],
    ["Ownership", "Rented: access ends when the subscription lapses", "You keep the custom software and source code"],
  ],
  sections: [
    ["When off-the-shelf tools are the right call", "If a mature product already does the job and it is not where you differentiate, buy it. You move faster, pay less upfront and get maintenance for free. Most marketing, comms, accounting and scheduling needs are solved this way, and a custom build there is wasted budget."],
    ["When a custom build pays for itself", "Build when five tools still need manual glue, when approvals, pricing or reporting fit no product on the market, or when you are renting the workflow logic that defines how your business runs. An owned system removes recurring copy-paste and does not disappear when a subscription lapses or a connector breaks."],
    ["How Standen scopes a build vs buy decision", "We map the workflow, score repetition, integration depth and ownership risk, then scope the smallest useful build."],
  ],
  faqs: [
    ["Is custom software more expensive than SaaS?", "Upfront, usually yes. Over two to three years a fixed-scope build often costs less than stacked subscriptions plus the manual work they leave behind, and you own the asset instead of renting it."],
    ["Can we start with tools and build later?", "Yes. Many teams buy off-the-shelf to start, then build the one workflow that becomes a bottleneck. We scope that first build around the highest-friction handoff."],
    ["What do we own at the end?", "Everything: source code, deployment access and documentation. No licence lock-in and no platform dependency."],
  ],
};

// Order of the first cards on the Insights hub, as laid out in Figma.
export const INSIGHTS_ORDER = [
  "custom-build-vs-off-the-shelf", "how-to-scope-a-saas-mvp", "build-vs-buy-scorecard",
  "ownership-model", "rapid-delivery-without-cutting-corners", "handover-checklist",
  "custom-crm-vs-spreadsheet", "14-day-build", "saas-mvp-architecture",
];
