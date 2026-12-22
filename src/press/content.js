export const pressName = "Red Print Press";
export const pressDescription = "A publishing house for artificial intelligence, computing, robotics, and the engineering behind them.";

export const subjects = [
  { slug: "artificial-intelligence", title: "Artificial intelligence", short: "AI & learning", symbol: "AI", description: "Machine learning, neural networks, reasoning, and the discipline of evaluating what models can do.", icon: "solar:cpu-linear", image: "/images/skill-covers/operational-enterprise-ai.webp" },
  { slug: "computing", title: "Computer science", short: "Computer science", symbol: "CS", description: "Algorithms, programming languages, software architecture, and the systems that make computation reliable.", icon: "solar:code-square-linear", image: "/images/skill-covers/technical-wireframe-info-layout.webp" },
  { slug: "robotics", title: "Robotics & autonomy", short: "Robotics", symbol: "RA", description: "How machines sense, plan, and act in the physical world, from computer vision to feedback and control.", icon: "solar:settings-linear", image: "/images/skill-covers/cinematic-gsap-lenis-motion-system.webp" },
  { slug: "agents", title: "Agents & automation", short: "Agents", symbol: "AG", description: "Tool use, workflow design, human oversight, and the limits of delegating work to software.", icon: "solar:branching-paths-up-linear", image: "/images/skill-covers/background-grid-webgl.webp" },
  { slug: "hardware", title: "Hardware & architecture", short: "Hardware", symbol: "HW", description: "Accelerators, memory, computer architecture, and the engineering trade-offs behind modern infrastructure.", icon: "solar:server-2-linear", image: "/images/skill-covers/variants/tech-green-dark-mode-modern-800w.webp" },
  { slug: "emerging-technology", title: "Emerging technology", short: "Research frontiers", symbol: "ET", description: "Data-intensive research, computational engineering, and new technologies examined through evidence and working examples.", icon: "solar:telescope-linear", image: "/images/skill-covers/variants/threejs-800w.webp" },
];

export const latestBooks = [
  { slug: "artificial-intelligence", title: "The AI Con", short: "AI & learning", symbol: "AI", metaLabel: "Latest book", description: "How modern language models actually work, the hidden labor behind automation, and how to separate real capability from hype.", icon: "solar:cpu-linear", image: "/images/skill-covers/operational-enterprise-ai.webp" },
  { slug: "computing", title: "Reliable Systems", short: "Computer science", symbol: "CS", metaLabel: "Technical book", description: "Algorithms, software architecture, and the failure-first engineering practices that keep distributed computation dependable.", icon: "solar:code-square-linear", image: "/images/skill-covers/technical-wireframe-info-layout.webp" },
  { slug: "robotics", title: "Embodied Control", short: "Robotics", symbol: "RA", metaLabel: "Technical book", description: "Perception, planning, and feedback loops—how autonomous machines estimate a noisy world and act in physical space.", icon: "solar:settings-linear", image: "/images/skill-covers/cinematic-gsap-lenis-motion-system.webp" },
  { slug: "agents", title: "Designing AI Agents", short: "Agents", symbol: "AG", metaLabel: "Field guide", description: "Tool use, workflow boundaries, human oversight, and the real limits of delegating consequential work to software.", icon: "solar:branching-paths-up-linear", image: "/images/skill-covers/background-grid-webgl.webp" },
  { slug: "hardware", title: "Machines That Think Fast", short: "Hardware", symbol: "HW", metaLabel: "Technical book", description: "Accelerators, memory hierarchies, and the architecture trade-offs behind modern AI and computing infrastructure.", icon: "solar:server-2-linear", image: "/images/skill-covers/variants/tech-green-dark-mode-modern-800w.webp" },
  { slug: "emerging-technology", title: "Evidence at the Frontier", short: "Research frontiers", symbol: "ET", metaLabel: "Field guide", description: "Data-intensive research and emerging technologies examined through reproducible benchmarks, working examples, and clear limits.", icon: "solar:telescope-linear", image: "/images/skill-covers/variants/threejs-800w.webp" },
];

export const formats = [
  { title: "Technical books", description: "Sustained explanations of a subject, with examples that connect principles to implementation.", points: ["Explicit prerequisites", "Worked examples", "References for deeper study"] },
  { title: "Field guides", description: "Focused treatments of a system or practice, organized around decisions readers need to make.", points: ["A defined problem", "Practical trade-offs", "Failure cases and limits"] },
  { title: "Editorial essays", description: "Short pieces that make a technical question precise enough to investigate.", points: ["One clear question", "A grounded argument", "A useful route into the literature"] },
];

export const sampleTestimonials = [
  {
    role: "Machine learning engineer",
    company: "AI evaluation",
    companyIcon: "solar:cpu-linear",
    quote: "The evaluation chapter gave me a way to turn the failures we were seeing into test cases. We could finally compare models against the same baseline.",
  },
  {
    role: "Software architect",
    company: "Distributed systems",
    companyIcon: "solar:code-square-linear",
    quote: "I brought the failure diagrams to a design review. Walking through what happens when a dependency goes offline made the trade-offs easier to explain.",
  },
  {
    role: "Robotics engineer",
    company: "Robotics & autonomy",
    companyIcon: "solar:settings-linear",
    quote: "The examples connected the control theory to what I actually see on the robot. That helped me decide what to log before the next field test.",
  },
  {
    role: "Automation lead",
    company: "Agents & workflows",
    companyIcon: "solar:branching-paths-up-linear",
    quote: "The field guide helped our team pin down where an agent needed approval, and what it should hand back to a person when a step failed.",
  },
  {
    role: "Infrastructure engineer",
    company: "Hardware & architecture",
    companyIcon: "solar:server-2-linear",
    quote: "I ran the benchmark on our own workload. That made it much easier to tell whether we were waiting on compute or moving data.",
  },
  {
    role: "Applied researcher",
    company: "Research & development",
    companyIcon: "solar:telescope-linear",
    quote: "The references took me straight to the original research. The worked example gave me a starting point for checking which assumptions held on my data.",
  },
  {
    role: "Software engineer",
    company: "Algorithms",
    companyIcon: "solar:code-square-linear",
    quote: "I used the examples to compare two approaches with our own data. The chapter made it clear what to measure and where the simpler implementation would hold up.",
  },
  {
    role: "Technical product lead",
    company: "AI product development",
    companyIcon: "solar:checklist-linear",
    quote: "I used the limitations in the book to write the success criteria for our pilot. We had a clear way to decide whether it was ready to go further.",
  },
  {
    role: "Engineering manager",
    company: "Team onboarding",
    companyIcon: "solar:book-bookmark-linear",
    quote: "We paired a chapter with a walkthrough of our own system. It gave new engineers a way to connect the concepts with what they saw in the codebase.",
  },
  {
    role: "Reliability engineer",
    company: "Performance & reliability",
    companyIcon: "solar:chart-linear",
    quote: "The profiling walkthrough helped me separate time spent queueing from time spent doing the work. That changed where I looked for the slowdown.",
  },
].map((testimonial) => ({ ...testimonial, name: "Sample testimonial" }));

export const sampleTestimonialHighlights = sampleTestimonials.slice(0, 6).map((testimonial) => ({
  name: testimonial.company,
  icon: testimonial.companyIcon,
  quote: testimonial.quote,
  quoteAuthor: `Sample · ${testimonial.role}`,
}));

export const stages = [
  { title: "Credible authors", detail: "Every volume is written by practitioners, researchers, and engineers who build and study the systems they explain—not commentators summarizing secondhand headlines.", outputs: ["Verified expertise", "Active practitioners", "Published credentials"] },
  { title: "Evidence & review", detail: "Technical claims, working examples, and benchmarks are checked independently against real workloads and primary research before a manuscript goes to press.", outputs: ["Independent review", "Reproducible examples", "Primary sources"] },
  { title: "Honest trade-offs", detail: "We never publish hype. Every book lays out its assumptions, operating costs, limitations, and failure modes right beside what works.", outputs: ["Failure cases shown", "Zero vendor fluff", "Explicit prerequisites"] },
  { title: "Built to endure", detail: "Each title is edited for lasting clarity—with clean diagrams, precise definitions, and thoughtful production meant to outlive a single news cycle.", outputs: ["Lasting depth", "Edited for clarity", "Archival production"] },
];

export const pressPassPerks = [
  { id: "neural-networks", name: "Neural Networks", icon: "solar:cpu-linear", offer: "Architectures, training, and evaluation", value: "AI", claimLabel: "Explore" },
  { id: "algorithms", name: "Algorithms", icon: "solar:code-square-linear", offer: "Data structures, complexity, and proofs", value: "CS", claimLabel: "Explore" },
  { id: "distributed", name: "Distributed Systems", icon: "solar:server-2-linear", offer: "Consensus, latency, and fault tolerance", value: "Systems", claimLabel: "Explore" },
  { id: "vision", name: "Computer Vision", icon: "solar:eye-linear", offer: "Perception, geometry, and visual models", value: "Robotics", claimLabel: "Explore" },
  { id: "control", name: "Control & Feedback", icon: "solar:settings-linear", offer: "Stability, estimation, and actuation", value: "Robotics", claimLabel: "Explore" },
  { id: "ai-agents", name: "AI Agents", icon: "solar:branching-paths-up-linear", offer: "Tool use, planning, and human oversight", value: "Agents", claimLabel: "Explore" },
  { id: "hardware", name: "Compute Hardware", icon: "solar:cpu-bolt-linear", offer: "Accelerators, memory, and trade-offs", value: "Hardware", claimLabel: "Explore" },
  { id: "data", name: "Data Engineering", icon: "solar:layers-minimalistic-linear", offer: "Pipelines, storage, and reproducibility", value: "Systems", claimLabel: "Explore" },
  { id: "methods", name: "Research Methods", icon: "solar:document-text-linear", offer: "Benchmarks, ablation, and error analysis", value: "Frontiers", claimLabel: "Explore" },
];

export const editionCards = [
  {
    label: "Free",
    name: "Editorial Essays",
    description: "Read short technical essays, reading notes, and sample excerpts openly on the site.",
    cta: "Read the journal",
    href: "/articles",
    points: [
      "Open journal essays",
      "Sample book excerpts",
      "Subject browsing",
      "No account required",
    ],
  },
  {
    label: "Books",
    name: "Technical Books",
    description: "Sustained, full-length volumes connecting foundational principles to real working systems.",
    cta: "Browse books",
    href: "/books",
    featured: true,
    points: [
      "Explicit prerequisites",
      "Worked examples",
      "Architecture diagrams",
      "Primary references",
      "Failure modes and limits",
      "Edition updates noted",
    ],
  },
  {
    label: "Guides",
    name: "Field Guides",
    description: "Focused references organized around concrete engineering decisions and trade-offs.",
    cta: "Proposal guide",
    href: "/submissions",
    points: [
      "Single-problem scope",
      "Practical trade-offs",
      "Evaluation checklists",
      "Built for quick reference",
    ],
  },
];

export const readingResources = [
  {
    slug: "avoid-ai-slop-vibe-coded-landing-pages",
    title: "How to Avoid AI Slop in Vibe-Coded Landing Pages",
    image: "/articles/avoid-ai-slop-vibe-coded-landing-pages/hero-1920x1080.jpg",
  },
  {
    slug: "resources-i-keep-coming-back-to",
    title: "The Resources I Keep Coming Back To",
    image: "/articles/resources-i-keep-coming-back-to/hero-1920x1080.jpg",
  },
  {
    slug: "sakura-river-scroll-recreation-prompt",
    title: "Sakura River Scroll Recreation Prompt",
    image: "/articles/sakura-river-scroll-recreation-prompt/hero-1920x1080.jpg",
  },
];

export const stackPhases = [
  {
    key: "skills",
    number: "01",
    title: "Explore our books",
    description: "Start with a subject and find the right kind of read for what you want to learn.",
    navigationLabel: "Book subjects",
    items: subjects.slice(0, 3).map(({ slug, title, image }) => ({
      id: slug,
      title,
      eyebrow: "Book subject",
      image,
      alt: "",
      href: `/books#${slug}`,
    })),
  },
  {
    key: "prompts",
    number: "02",
    title: "Find where to buy",
    description: "Check the Books page for editions, availability, and retailer links as titles are released.",
    navigationLabel: "Book and retailer information",
    items: [
      { id: "technical-books", title: "Technical books", image: subjects[3].image, href: "/books#formats" },
      { id: "field-guides", title: "Field guides", image: subjects[4].image, href: "/books#formats" },
      { id: "retailers", title: "Retailer links", image: subjects[5].image, href: "/books#ordering" },
    ].map((card) => ({ ...card, eyebrow: "Books", alt: "" })),
  },
  {
    key: "templates",
    number: "03",
    title: "Place your order",
    description: "Choose your edition, review delivery options, and order through the listed retailer when a title is available.",
    navigationLabel: "Ordering guide",
    items: [
      { id: "availability", title: "Check availability", image: subjects[0].image },
      { id: "delivery", title: "Review delivery options", image: subjects[1].image },
      { id: "ordering", title: "Order from the retailer", image: subjects[2].image },
    ].map((card) => ({ ...card, eyebrow: "Ordering", kind: "template", alt: "", href: "/books#ordering" })),
  },
];

export function getPressMetadata(pathname) {
  const [, page] = pathname.split("/");
  if (page && page !== "submissions" && page !== "books") return null;
  const title = page === "books" ? "Books" : page === "submissions" ? "Proposal guide" : "AI, Computing & Robotics Publishing";
  return { title: `${title} | ${pressName}`, description: pressDescription };
}
