/* ============================================================
   RM. HERO CONFIG  -  shob text, link, image ekhan theke bodlao.
   Save kore browser-e refresh dilei hoye jabe.
   ============================================================ */
window.SITE = {
  brand: "RM", // logo text (dot auto-add hoy)
  pageTitle: "Md. Roni Mahabub — AI Engineer | AI Automation Engineer",

  giantWord: "AI ENGINEER", // pichoner boro word

  headlineHTML: '<span class="sr-only">Md. Roni Mahabub — AI Engineer and AI Automation Engineer in Bangladesh. </span>Building the future <em>with</em> AI.', // <em> = orange italic

  timeline: [
    // left-er 3-ta item
    "AI Engineer & AI Automation Engineer",
    "Customer-support agents for e-commerce",
    "300+ students trained as an AI Trainer",
  ],

  exploreLink: { text: "Explore Projects", href: "#work" },
  navCta: { text: "Let\u2019s Work Together", href: "#contact" },

  nav: [
    // top menu (scroll korle active link-er niche line ashe)
    ["Work", "#work"],
    ["Services", "#services"],
    ["About", "#about"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ],

  social: [
    // right-er Follow me
    { label: "GH", name: "GitHub", href: "https://github.com/ronimahabub2021" },
    {
      label: "in",
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ronimahabub",
    },
    {
      label: "K",
      name: "Kaggle",
      href: "https://www.kaggle.com/ronimahabub21",
    },
  ],

  chips: [
    // floating glass chips (max 3 dekhabe)
    { title: "Agents", sub: "Tool-using, multi-step" },
    { title: "LangGraph + FastAPI", sub: "Agent backends & APIs" },
    { title: "Automation", sub: "n8n + FastAPI workflows" },
  ],

  images: {
    cutout: "", // transparent PNG thakle ekhane "hero-cutout.png" dao (best result); khali thakle photo use hobe
    photo: "assets/creator-hero.webp", // optimized hero photo (original JPG-o assets folder-e ache)
    fallback: "assets/creator-hero.jpg", // webp load na hole original JPG
    robot: "assets/robot-hero.webp", // OPTIONAL: robot image (hero photo-r sathe same size/framing). Khali thakle built-in robot dekhabe
  },

  apple: { x: 0.429, y: 0.594 }, // photo-r upor Apple logo-r jaygay (0 theke 1). Click korle video ring khule
  ringRepeat: 2, // projects list ringe koybar repeat hobe (ring bhora dekhate)

  // Click korle video ring-e ei project gulo ghurbe. video/github/demo apnar real file/link dile boshabe.
  // video path rm-hero folder-er bhitore.
  projects: [
    { tag:"AUTOMATION", title:"AI Business Automation Platform", desc:"n8n lead/order workflows + FastAPI backend, human-approval queue, execution logs. Demo/sample data.", video:"videos/project-1.mp4", poster:"assets/posters/project-1.webp", github:"https://github.com/ronimahabub2021/ai-business-automation-platform", demo:"https://ai-business-automation-platform-rmqc.onrender.com" },
    { tag:"RAG", title:"Enterprise RAG Knowledge Assistant", desc:"Document Q&A with citations and honest refusal. Local TF-IDF lexical retrieval, demo documents.", video:"videos/project-2.mp4", poster:"assets/posters/project-2.webp", github:"https://github.com/ronimahabub2021/enterprise-rag-knowledge-assistant", demo:"https://enterprise-rag-knowledge-assistant-qxzh.onrender.com" },
    { tag:"SUPPORT AGENT", title:"ShopBD AI Support", desc:"Full-stack e-commerce support: grounded Gemini chat, orders, human handoff, admin. Demo/sample data.", video:"videos/project-5.mp4", poster:"assets/posters/project-5.webp", github:"https://github.com/ronimahabub2021/customer-support-agent", demo:"https://shopbd-frontend.onrender.com" },
    { tag:"VOICE AGENT", title:"Bangla AI Voice Agent", desc:"Bangla/Banglish/English browser voice support demo with Web Speech STT/TTS. Demo/sample data.", video:"videos/project-3.mp4", poster:"assets/posters/project-3.webp", github:"https://github.com/ronimahabub2021/bangla-ai-voice-agent", demo:"https://bangla-ai-voice-agent.onrender.com" },
    { tag:"DATA AGENT", title:"AI Business Data Analyst", desc:"CSV/Excel KPIs, charts, cleaning, forecast and report export. Sample data labelled.", video:"videos/project-4.mp4", poster:"assets/posters/project-4.webp", github:"https://github.com/ronimahabub2021/ai-business-data-analyst", demo:"https://ai-business-data-analyst.onrender.com" },
  ],

  // Section 02: "Watch first. Hire second." (showreel)
  showreel: {
    eyebrow: ["02", "SHOWREEL"],
    headline: ["Watch first.", "~Hire second."], // "~" = orange
    copy: "Give this demo one minute before you send a brief. It shows how I build agentic AI systems and put them to work.",
    video: "videos/showreel.mp4", // 68s AI Automation promo (web version)
    youtube: "", // YouTube video ID, jemon "dQw4w9WgXcQ"
    poster: "assets/posters/showreel.webp",
    playLabel: "PLAY REEL",
    posterTitle: ["AI AGENT", "DEMO REEL"],
    posterTag: "Building Intelligent Systems. Automating the Future.",
    features: [
      ["</>", "Agentic AI"],
      ["\u27f3", "Automation"],
      ["\u2726", "Chatbots"],
    ],
  },

  // Counter gulo scroll-er sathe gonbe. Shudhu real number dao.
  stats: [
    { value: 300, suffix: "+", label: "Students trained" },
    { value: 5, suffix: "", label: "Live AI demos" },
    { value: 1, suffix: "", label: "Govt. training project (BDSET)" },
  ],

  // Section 03: My Story
  story: {
    eyebrow: ["03", "MY STORY"],
    headline: ["The story", "behind my", "~AI journey"],
    video: "videos/my-story.mp4", // Personal story, Roni-r nijer voice (web version)
    youtube: "",
    poster: "assets/posters/my-story-v2.webp",
    playLabel: "WATCH MY STORY",
    posterTitle: "THE JOURNEY",
    steps: [
      ["Varendra University", "BSc in Computer Science & Engineering"],
      [
        "Prime Tech Solutions Ltd",
        "Data Science Trainer & ML Analyst",
      ],
      ["e-Learning & Earning Ltd.", "AI Trainer \u00b7 BDSET project"],
    ],
  },

  // Section 04: Work. Category-r bhitore items boshao: { title, video / youtube, poster, desc, github, demo }
  // ratio: "land" (16:9) ba "port" (9:16 reels). items khali thakle placeholder card dekhabe.
  work: {
    eyebrow: "04",
    title: "Work",
    categories: [
      {
        title: "AI Business Automation Platform",
        short: "Automation",
        icon: "</>",
        ratio: "land",
        items: [{ title:"AI Business Automation Platform", desc:"n8n + FastAPI lead/order automation with human approval. Demo/sample data.", poster:"assets/posters/project-1.webp", video:"videos/project-1.mp4", github:"https://github.com/ronimahabub2021/ai-business-automation-platform", demo:"https://ai-business-automation-platform-rmqc.onrender.com" }],
      },
      {
        title: "Enterprise RAG Knowledge Assistant",
        short: "RAG",
        icon: "\u25ce",
        ratio: "land",
        items: [{ title:"Enterprise RAG Knowledge Assistant", desc:"Cited document Q&A, TF-IDF lexical retrieval, honest refusal.", poster:"assets/posters/project-2.webp", video:"videos/project-2.mp4", github:"https://github.com/ronimahabub2021/enterprise-rag-knowledge-assistant", demo:"https://enterprise-rag-knowledge-assistant-qxzh.onrender.com" }],
      },
      {
        title: "ShopBD AI Support",
        short: "Support Agent",
        icon: "\u2709",
        ratio: "land",
        items: [{ title:"ShopBD AI Support", desc:"Grounded support chat, orders, human handoff. Demo/sample data.", poster:"assets/posters/project-5.webp", video:"videos/project-5.mp4", github:"https://github.com/ronimahabub2021/customer-support-agent", demo:"https://shopbd-frontend.onrender.com" }],
      },
      {
        title: "Bangla AI Voice Agent",
        short: "Voice Agent",
        icon: "\u2318",
        ratio: "land",
        items: [{ title:"Bangla AI Voice Agent", desc:"Bangla/Banglish/English voice support demo.", poster:"assets/posters/project-3.webp", video:"videos/project-3.mp4", github:"https://github.com/ronimahabub2021/bangla-ai-voice-agent", demo:"https://bangla-ai-voice-agent.onrender.com" }],
      },
      {
        title: "AI Business Data Analyst",
        short: "Data Analyst",
        icon: "\u25a6",
        ratio: "land",
        items: [{ title:"AI Business Data Analyst", desc:"KPIs, charts, forecast, reports. Sample data.", poster:"assets/posters/project-4.webp", video:"videos/project-4.mp4", github:"https://github.com/ronimahabub2021/ai-business-data-analyst", demo:"https://ai-business-data-analyst.onrender.com" }],
      },
    ],
  },

  // Section 05: Before & After. before/after e screenshot dile oi image use hobe, na dile built-in concept mock.
  beforeAfter: {
    eyebrow: ["05", "BEFORE & AFTER"],
    title: "Before & ~After",
    items: [
      { mock: "chat", before: "", after: "", video: "" }, // E-commerce support agent
      { mock: "data", before: "", after: "", video: "" }, // AI Data Analyst
    ],
  },

  // Section 06: Services. chips: [text, link] (#cat0 = Work-er prothom category)
  services: {
    eyebrow: ["06", "SERVICES"],
    title: ["What I ~do best"],
    copy: "Open to AI Automation Engineer / AI Engineer roles and automation projects — remote or Bangladesh-based. From agentic AI systems to hands-on training, I build and teach intelligent solutions that automate real work.",
    cards: [
      {
        icon: "</>",
        title: "Agentic AI Systems",
        chips: [
          ["Support Agents", "#cat2"],
          ["Voice Agents", "#cat3"],
          ["Deep Research", "https://github.com/ronimahabub2021/Deep-Research-AI"],
        ],
      },
      {
        icon: "\u2709",
        title: "Chatbots & Automation",
        chips: [
          ["E-commerce Support", "#cat2"],
          ["n8n Automation", "#cat0"],
          ["Data Analyst", "#cat4"],
        ],
      },
      {
        icon: "\u2726",
        title: "AI Training",
        chips: [
          ["AI Trainer", "#about"],
          ["Data Science", "#about"],
          ["300+ Students", "#about"],
        ],
      },
    ],
  },

  // Section 07: Feedback. items: { image, name, text }. Khali thakle placeholder card dekhabe.
  feedback: {
    eyebrow: ["07", "CLIENT FEEDBACK"],
    title: ["Real ~feedback"],
    copy: "Messages and screenshots from the students and clients I have worked with.",
    items: [],
  },

  // Section 08: About. **text** = orange bold
  about: {
    eyebrow: ["08", "ABOUT"],
    title: ["About ~me"],
    lead: "AI Engineer & AI Automation Engineer, building intelligent systems and training **300+ students** across AI, data science and automation.",
    card: {
      icon: "\u2605",
      title: "AI Trainer \u00b7 e-Learning & Earning Ltd.",
      lines: [
        "Training students in AI, data science and automation (300+ trained).",
        "Previously Data Science Trainer & ML Analyst at Prime Tech Solutions Ltd. (BDSET). B.Sc. CSE, Varendra University.",
      ],
    },
    toolsLabel: "TOOLS I USE",
    tools: [
      ["Py", "Python"],
      ["Fa", "FastAPI"],
      ["Lg", "LangGraph"],
      ["n8", "n8n"],
      ["Ge", "Gemini"],
      ["Gi", "Git"],
    ],
    photo: "assets/hero-rm.webp", // About section-er portrait photo (optimized)
    focus: "50% 30%", // photo-r kon ongsho frame-er majhe thakbe (x y). Nijer photo dile eta bodlao
    chips: [
      "AI Automation Engineer",
      "300+ students trained",
      "FastAPI \u00b7 LangGraph",
    ],
    caption: "Md. Roni Mahabub",
  },

  // Section 09: Our Solution
  solution: {
    eyebrow: ["09", "MY SOLUTION"],
    title: ["Why most AI projects", "~never ship"],
    problemLabel: "THE PROBLEM",
    solutionLabel: "MY SOLUTION",
    problems: [
      "Manual support eats your team\u2019s time",
      "Data is scattered and hard to use",
      "Chatbots that only repeat scripts",
      "AI demos that never reach production",
      "No one to train the team to use it",
    ],
    solutions: [
      "Agents that handle order tracking and product questions",
      "AI analysts that turn raw data into answers",
      "Chatbots grounded in your business knowledge",
      "Tested backends with live demos (FastAPI + LangGraph)",
      "Hands-on training for your team",
    ],
  },

  // Section 10: FAQ. Prottek question/answer tomar nijer moto bodlao.
  faq: {
    eyebrow: ["10", "FAQ"],
    title: ["Got questions?", "~I have answers"],
    copy: "Straightforward, no-fluff answers to help you feel confident about working with me.",
    items: [
      {
        q: "What kind of AI projects do you build?",
        a: "Agentic AI systems, customer-support agents, chatbots grounded in your business knowledge, research and voice agents, and data-analysis assistants, built with Python, FastAPI and LangGraph.",
      },
      {
        q: "Do you train teams and students?",
        a: "Yes. I work as an AI Trainer at e-Learning & Earning Ltd. and have trained 300+ students, including under the BDSET project.",
      },
      {
        q: "How do we start a project?",
        a: "Send me a short brief by email or LinkedIn. We talk through your goals, data and timeline, then agree on a plan before any build starts.",
      },
      {
        q: "Do I need to provide data or documents?",
        a: "For chatbots and analysts, yes: product info, FAQs or datasets. After the first call I will tell you exactly what is needed.",
      },
      {
        q: "What if it does not work the way I expected?",
        a: "We review the work in stages, so changes are caught early and I keep improving it with you instead of leaving problems for the end.",
      },
    ],
  },

  // Section 11: Contact + footer
  contact: {
    eyebrow: ["11", "CONTACT"],
    title: ["Let\u2019s", "~Talk"],
    bookLabel: "Start a project conversation",
    bookUrl: "", // calendar link (Calendly etc.). Khali thakle email khule
    emailLabel: "Prefer to Email?",
    email: "ronimahabub2021@gmail.com",
    whatsappNumber: "8801305826058", // WhatsApp number country code shoho, jemon "8801XXXXXXXXX" — bosale floating button + contact link auto dekhabe
    topics: [
      "AI Project Inquiry",
      "Need a Chatbot or Agent",
      "Training for My Team",
      "Long-Term Collaboration",
    ],
    tagline: "Building intelligent systems. Automating the future.",
    copyright: "\u00a9 2026 Md. Roni Mahabub",
  },

  alt: "Md. Roni Mahabub, AI Engineer",
};
