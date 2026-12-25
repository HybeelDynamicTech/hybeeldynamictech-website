// Edit public content here. Keep secrets in your hosting environment.
export const site = {
  get auditMessage() {
    return "Hi! I’d like the free " + this.audit + ". My website is ";
  },
  get solutionTitle() {
    return "The " + this.name + " solution";
  },
  ui: {
    toggle: "Toggle navigation",
    close: "Close",
    contact: "Contact",
    all: "All",
    reset: "Start over",
    back: "Back",
    nextFlow: "Next workflow",
    play: "Play demo",
    pause: "Pause demo",
    step: "Step",
    select: "Select one",
    next: "Continue",
    sending: "Sending…",
    send: "Send inquiry",
    consent:
      "We’ll use these details to reply to your inquiry. Leave out passwords and payment information.",
    phoneError: "Enter a WhatsApp number with 7 to 15 digits.",
    linkError: "Use a full link beginning with https://",
    serviceError: "Select at least one service.",
    fieldError: "Please check this field — ",
    retry: "Check your details and try again.",
    workflow: "AI workflow",
    demo: "Demo",
    blueprints: "Solution blueprints",
    servicesTitle: "Our services",
    caseCTA: "Explore blueprint",
    challenge: "The challenge",
    tech: "Tech stack used",
    impact: "Projected impact",
    external: "Visit project",
    commit: "Our commitment",
    processLabel: "Our process",
    processTitle: "From brief to launch.",
    finderLabel: "AI ROI & solution finder",
    finderCopy:
      "Three questions. A recommended package and an estimate of the time you could reclaim.",
    recommend: "Recommended package",
    free: "Free for founders",
    chatSummary: "Send a short summary directly to our team.",
    fallback: "Use Jotform instead",
    openForm: "Open Jotform",
    serviceCTA: "Discuss this service",
    projectCTA: "Plan a similar project",
  },
  selected: "Preselected for you. You can change services in step 3.",
  estimate: (hours: number, rate: number, fraction: number) =>
    "Recovering " +
    Math.round(fraction * 100) +
    "% of " +
    hours +
    " hours a week at $" +
    rate +
    "/hour would free up about $" +
    Math.round((hours * rate * fraction * 52) / 12) +
    " per month in team capacity, before costs. This is an estimate.",
  name: "HybeelDynamicTech",
  tagline: "BUILD. AUTOMATE. GROW.",
  pillars: ["AI", "Digital", "Software", "Electronics", "Technology"],
  logo: "/images/logo.svg",
  banner: "/images/banner.png",
  nav: [
    ["Home", "/"],
    ["Services", "/services"],
    ["Portfolio", "/portfolio"],
    ["About & Process", "/about"],
  ],
  start: "Start a Project",
  work: "View Portfolio",
  contact: "Quick connect",
  intro:
    "Losing sales to a slow website or hours to manual follow-up? One team builds your website, software and AI workflows, then runs the marketing that brings customers back.",
  note: "No budget finalized yet? Tell us your idea—let’s build.",
  emails: ["hybeeldynamictech@gmail.com", "hybeelin@gmail.com"],
  phones: [
    ["Nigeria / International", "+234 701 202 6666"],
    ["US Line", "+1 (307) 441-8113"],
  ],
  telegram: "HybeelDynamicTech",
  jotform: "https://form.jotform.com/263343145815052",
  social: {
    YouTube: "https://www.youtube.com/@HybeelDynamicTech",
    Instagram: "https://www.instagram.com/hybeeldynamictech?gwpx=OW1zenRlZXR0djQ1",
    TikTok: "https://www.tiktok.com/@hybeeldynamictech?_r=1&_t=ZS-9CTNAJ2MYQY",
    X: "https://www.x.com/HybeelTech",
    Threads: "https://www.threads.com/@hybeeldynamictech",
    Facebook: "https://www.facebook.com/profile.php?id=61595738477541",
    Telegram: "https://www.t.me/HybeelDynamicTech",
    Whop: "https://www.whop.com/@hybeeldynamictech",
  },
  tools: [
    "OpenAI",
    "Next.js",
    "Shopify",
    "Make",
    "Figma",
    "Zapier",
    "Stripe",
    "HubSpot",
    "Vercel",
    "WordPress",
  ],
  flows: [
    ["Lead captured", "AI qualifies", "CRM updated"],
    ["Order placed", "AI checks", "Team notified"],
    ["Ticket opened", "AI triage", "Reply drafted"],
  ],
  audit: "AI & Digital Growth Audit + 3-Step Automation Blueprint",
  auditCopy:
    "Share your website and one task that keeps slowing you down. We’ll identify a missed opportunity and map out three steps to fix it.",
  auditCTA: "Get my free audit",
  serviceHeading: "What can we build for you?",
  portfolioHeading: "See the plan behind the build.",
  portfolioNote:
    "Explore sample projects. Each projection is a planning scenario, not a verified client result.",
  trustHeading: "Why Top Brands & Founders Choose Us",
  trust: [
    "24/7 messaging across US & Africa time zones",
    "One team for code, design and marketing",
    "Fast turnaround on focused releases",
    "Clear milestones with your approval",
  ],
  about: "One team from first sketch to first sale.",
  story:
    "At HybeelDynamicTech, we start with what happens after a customer clicks. We trace the steps from that first visit to a purchase or booking, then design the website, software and follow-up around the gaps. You get one point of contact and a clear view of what ships next.",
  // Replace the placeholder name, bio and photo below. Put photos in
  // public/images/team/ and set photo to e.g. "/images/team/founder.jpg".
  // Leave photo empty to show initials instead. Add more people to the list as the team grows.
  team: {
    label: "The people behind the work",
    heading: "You work directly with the founder.",
    intro:
      "No account managers or hand-offs. The person who scopes your project is the person who builds it and answers your messages.",
    members: [
      {
        name: "Founder Name",
        role: "Founder & Lead Engineer",
        location: "Lagos, Nigeria · Serving US & Africa",
        bio: "Write two or three sentences here about your background: where you trained, what you built before starting HybeelDynamicTech, and the kind of problems you enjoy solving for clients.",
        photo: "",
        links: [
          ["LinkedIn", ""],
          ["X", "https://www.x.com/HybeelTech"],
        ],
      },
    ],
  },
  process: [
    [
      "Discover",
      "Bring us one problem and the tools you already use. We’ll trace the customer journey and agree on a measurable goal.",
    ],
    [
      "Plan",
      "Review a working outline with scope, cost and delivery dates for each milestone before development begins.",
    ],
    [
      "Build",
      "Try the first version on your own device. We refine the design, connect your systems and test the full customer journey.",
    ],
    [
      "Launch",
      "Approve the final checks, receive your files and walkthrough, then use the agreed metrics to decide what to improve.",
    ],
  ],
  finder: "Find your next investment.",
  questions: [
    "What is your biggest bottleneck right now?",
    "How many hours does it cost you each week?",
    "What is an hour of your team’s time worth?",
  ],
  hours: [2, 5, 10, 20],
  rates: [10, 25, 50, 100],
  recovery: 0.3,
  formTitle: "Tell us about your project.",
  formIntro:
    "A rough idea is enough. We’ll use your brief to suggest a scope, a timeline and the next step.",
  steps: ["Your details", "Your business", "Project scope", "Budget & timing"],
  labels: {
    name: "Full name",
    email: "Email address",
    phone: "WhatsApp number",
    country: "Country",
    brand: "Business / brand name",
    industry: "Industry",
    link: "Website or social link (optional)",
    stage: "Business stage",
    services: "Services needed",
    goals: "What do you want this project to achieve?",
    budget: "Estimated budget",
    readiness: "Readiness level",
    timeline: "Target start",
  },
  options: {
    industry: [
      "Retail & e-commerce",
      "Technology",
      "Education",
      "Health & wellness",
      "Real estate",
      "Travel",
      "Finance",
      "Professional services",
      "Media",
      "Other",
    ],
    stage: ["Idea", "Pre-launch", "Operating", "Scaling"],
    budget: [
      "$100–$300",
      "$301–$500",
      "$501–$999",
      "$1,000+",
      "Still deciding",
    ],
    readiness: ["Ready to hire", "Comparing quotes", "Exploring ideas"],
    timeline: [
      "Immediately",
      "Within 2 weeks",
      "Within a month",
      "In 1–3 months",
      "Flexible",
    ],
  },
  sent: "Your brief is in. Let’s talk.",
  failure:
    "We couldn’t confirm delivery. Your answers are still here. Retry or send your summary directly.",
};
export const services = [
  {
    id: "ai",
    category: "Automation",
    title: "AI Services & Automation",
    problem: "Repetitive admin",
    pack: "AI workflow sprint",
    outcome: "Route new leads before the next one lands.",
    items: [
      "Custom AI agents",
      "ChatGPT and LLM workflows",
      "CRM and business process automation",
    ],
  },
  {
    id: "web",
    category: "Development",
    title: "Programming, Web & App Development",
    problem: "A slow site or missing app",
    pack: "Web & product launch",
    outcome: "Make buying or booking simple on every screen.",
    items: [
      "Custom websites and SaaS platforms",
      "Mobile and web apps",
      "Shopify and e-commerce builds",
    ],
  },
  {
    id: "growth",
    category: "Growth",
    title: "Digital Marketing & Lead Generation",
    problem: "Too few qualified leads",
    pack: "Lead generation sprint",
    outcome: "See which campaigns turn interest into paid work.",
    items: [
      "Sales funnels and paid ads",
      "SEO and email automation",
      "Conversion testing and analytics",
    ],
  },
  {
    id: "video",
    category: "Creative",
    title: "Video, Animation & Audio Production",
    problem: "Videos that lose attention",
    pack: "Campaign video kit",
    outcome: "Show the value of your product in the opening seconds.",
    items: [
      "AI promotional videos",
      "Storyboards and motion graphics",
      "Voiceovers and audio editing",
    ],
  },
  {
    id: "design",
    category: "Creative",
    title: "Graphics, Branding & UI/UX Design",
    problem: "Inconsistent branding",
    pack: "Brand & interface kit",
    outcome: "Make your brand recognizable from the ad to checkout.",
    items: [
      "Brand identity and guidelines",
      "Social templates",
      "Landing page UI and prototypes",
    ],
  },
  {
    id: "strategy",
    category: "Strategy",
    title: "Writing, Translation & Consulting",
    problem: "An unclear message or tech plan",
    pack: "Strategy & localization review",
    outcome: "Explain technical products in language buyers understand.",
    items: [
      "Conversion copywriting",
      "Multilingual localization",
      "Digital strategy and electronics consulting",
    ],
  },
];
export const projects = [
  {
    title: "AI intake desk",
    category: "Automation",
    service: "ai",
    challenge:
      "A busy consultancy copies inquiries from three inboxes into a CRM. Priority leads wait overnight.",
    solution:
      "Extract the brief, merge duplicates and route high-intent messages to a human. Queue low-confidence matches for review.",
    stack: "Make • OpenAI • HubSpot",
    impact:
      "10 hours saved per week if 120 inquiries need five fewer minutes each.",
    diagram: "routing",
    image: "",
    url: "",
  },
  {
    title: "Mobile storefront redesign",
    category: "Commerce",
    service: "web",
    challenge:
      "Shoppers struggle to find sizing and delivery costs before checkout.",
    solution:
      "Surface fit guidance, shipping estimates and a sticky add-to-cart control. Compare checkout completion by device.",
    stack: "Shopify • Liquid • GA4",
    impact:
      "20 additional orders per 10,000 visits if conversion rises from 1.6% to 1.8%.",
    diagram: "shop",
    image: "",
    url: "",
  },
  {
    title: "SaaS client workspace",
    category: "Software",
    service: "web",
    challenge:
      "Project approvals are buried in chat threads and conflicting spreadsheets.",
    solution:
      "Build a role-based portal with version history, approval requests and a weekly digest for each account.",
    stack: "Next.js • Supabase • Resend",
    impact:
      "Five hours recovered each month if 30 clients each avoid a ten-minute status call.",
    diagram: "portal",
    image: "",
    url: "",
  },
  {
    title: "AI video campaign",
    category: "Creative",
    service: "video",
    challenge:
      "A product launch needs shareable short videos before the first media buy.",
    solution:
      "Pair one product demonstration with three AI-assisted opening sequences and two calls to action. Test all six cuts against the same audience.",
    stack: "After Effects • CapCut • Meta Ads",
    impact:
      "1,000 more three-second views per 20,000 impressions if retention increases by five points.",
    diagram: "film",
    image: "",
    url: "",
  },
  {
    title: "Consultation booking funnel",
    category: "Growth",
    service: "growth",
    challenge: "Webinar signups rarely make it to a discovery call.",
    solution:
      "Match the landing page to the ad, qualify registrants and trigger a booking reminder based on attendance.",
    stack: "GoHighLevel • Calendly • Zapier",
    impact:
      "12 extra calls per 400 registrations if booking rises from 5% to 8%.",
    diagram: "funnel",
    image: "",
    url: "",
  },
  {
    title: "Brand identity system",
    category: "Creative",
    service: "design",
    challenge:
      "A small editorial team rebuilds layouts for every channel and every launch.",
    solution:
      "Create a scalable wordmark, type scale, accessible palette and reusable layouts for social, email and web.",
    stack: "Figma • Illustrator • Canva",
    impact:
      "Six design hours saved per month if each of 24 assets takes 15 fewer minutes.",
    diagram: "brand",
    image: "",
    url: "",
  },
];
