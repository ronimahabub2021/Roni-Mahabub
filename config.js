/* ============================================================
   RM. HERO CONFIG  -  shob text, link, image ekhan theke bodlao.
   Save kore browser-e refresh dilei hoye jabe.
   ============================================================ */
window.SITE = {
  brand: "RM", // logo text (dot auto-add hoy)
  pageTitle: "Md. Roni Mahabub | AI Automation Engineer in Bangladesh",
  giantWord: "AI ENGINEER", // pichoner boro word
  headlineHTML: '<span class="sr-only">Md. Roni Mahabub — AI Engineer and AI Automation Engineer in Bangladesh. </span>Building the future <em>with</em> AI.', // <em> = orange italic
  timeline: [
    "AI Engineer & AI Automation Engineer",
    "Customer-support agents for e-commerce",
    "300+ students trained as an AI Trainer",
  ],
  exploreLink: { text: "Explore Projects", href: "#work" },
  navCta: { text: "Start a Project", href: "#contact" },
  nav: [
    ["Work", "#work"],
    ["Services", "#services"],
    ["About", "#about"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ],
  social: [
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
    { title: "Agents", sub: "Tool-using, multi-step" },
    { title: "Hybrid RAG", sub: "Retrieval + LLM evals" },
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
  projects: [
    { tag:"AUTOMATION", title:"AI Business Automation Platform", desc:"n8n lead/order workflows + FastAPI backend, human-approval queue, execution logs. Demo/sample data.", video:"videos/project-1.mp4", poster:"assets/posters/project-1.webp", github:"https://github.com/ronimahabub2021/ai-business-automation-platform", demo:"https://ai-business-automation-platform-rmqc.onrender.com" },
    { tag:"RAG", title:"Enterprise RAG Knowledge Assistant", desc:"Document Q&A with citations and honest refusal. Local TF-IDF lexical retrieval, demo documents.", video:"videos/project-2.mp4", poster:"assets/posters/project-2.webp", github:"https://github.com/ronimahabub2021/enterprise-rag-knowledge-assistant", demo:"https://enterprise-rag-knowledge-assistant-qxzh.onrender.com" },
    { tag:"SUPPORT AGENT", title:"ShopBD AI Support", desc:"Full-stack e-commerce support: grounded Gemini chat, orders, human handoff, admin. Demo/sample data.", video:"videos/project-5.mp4", poster:"assets/posters/project-5.webp", github:"https://github.com/ronimahabub2021/customer-support-agent", demo:"https://shopbd-frontend.onrender.com" },
    { tag:"VOICE AGENT", title:"Bangla AI Voice Agent", desc:"Bangla/Banglish/English browser voice support demo with Web Speech STT/TTS. Demo/sample data.", video:"videos/project-3.mp4", poster:"assets/posters/project-3.webp", github:"https://github.com/ronimahabub2021/bangla-ai-voice-agent", demo:"https://bangla-ai-voice-agent.onrender.com" },
    { tag:"DATA AGENT", title:"AI Business Data Analyst", desc:"CSV/Excel KPIs, charts, cleaning, forecast and report export. Sample data labelled.", video:"videos/project-4.mp4", poster:"assets/posters/project-4.webp", github:"https://github.com/ronimahabub2021/ai-business-data-analyst", demo:"https://ai-business-data-analyst.onrender.com" },
  ],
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
  stats: [
    { value: 300, suffix: "+", label: "Students trained" },
    { value: 5, suffix: "", label: "Live AI demos" },
    { value: 1, suffix: "", label: "Govt. training project (BDSET)" },
  ],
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
        "AI Trainer",
      ],
      ["e-Learning & Earning Ltd.", "AI Trainer \u00b7 BDSET project"],
    ],
  },
  work: {
    eyebrow: "04",
    title: "Work",
    categories: [
      {
        title: "AI Business Automation Platform",
        short: "Automation",
        icon: "</>",
        ratio: "land",
        items: [{ title:"AI Business Automation Platform", desc:"n8n + FastAPI lead/order automation with human approval. Demo/sample data.", outcome:"Outcome: lead/order intake with scoring, human approval and logs — demo/sample data.", tech:"Tech: n8n · FastAPI · Python", poster:"assets/posters/project-1.webp", video:"videos/project-1.mp4", github:"https://github.com/ronimahabub2021/ai-business-automation-platform", demo:"https://ai-business-automation-platform-rmqc.onrender.com" }],
      },
      {
        title: "Enterprise RAG Knowledge Assistant",
        short: "RAG",
        icon: "\u25ce",
        ratio: "land",
        items: [{ title:"Enterprise RAG Knowledge Assistant", desc:"Cited document Q&A, TF-IDF lexical retrieval, honest refusal.", outcome:"Outcome: cited answers from uploaded documents, honest refusal when not found.", tech:"Tech: Python · TF-IDF retrieval · FastAPI", poster:"assets/posters/project-2.webp", video:"videos/project-2.mp4", github:"https://github.com/ronimahabub2021/enterprise-rag-knowledge-assistant", demo:"https://enterprise-rag-knowledge-assistant-qxzh.onrender.com" }],
      },
      {
        title: "ShopBD AI Support",
        short: "Support Agent",
        icon: "\u2709",
        ratio: "land",
        items: [{ title:"ShopBD AI Support", desc:"Grounded support chat, orders, human handoff. Demo/sample data.", outcome:"Outcome: grounded support chat with orders, human handoff and admin — demo/sample data.", tech:"Tech: FastAPI · React · Gemini chat", poster:"assets/posters/project-5.webp", video:"videos/project-5.mp4", github:"https://github.com/ronimahabub2021/customer-support-agent", demo:"https://shopbd-frontend.onrender.com" }],
      },
      {
        title: "Bangla AI Voice Agent",
        short: "Voice Agent",
        icon: "\u2318",
        ratio: "land",
        items: [{ title:"Bangla AI Voice Agent", desc:"Bangla/Banglish/English voice support demo.", outcome:"Outcome: Bangla/Banglish/English voice support demo in the browser.", tech:"Tech: Web Speech STT/TTS · FastAPI", poster:"assets/posters/project-3.webp", video:"videos/project-3.mp4", github:"https://github.com/ronimahabub2021/bangla-ai-voice-agent", demo:"https://bangla-ai-voice-agent.onrender.com" }],
      },
      {
        title: "AI Business Data Analyst",
        short: "Data Analyst",
        icon: "\u25a6",
        ratio: "land",
        items: [{ title:"AI Business Data Analyst", desc:"KPIs, charts, forecast, reports. Sample data.", outcome:"Outcome: KPIs, charts, cleaning, forecast and report export — sample data labelled.", tech:"Tech: Python · CSV/Excel · Charts", poster:"assets/posters/project-4.webp", video:"videos/project-4.mp4", github:"https://github.com/ronimahabub2021/ai-business-data-analyst", demo:"https://ai-business-data-analyst.onrender.com" }],
      },
    ],
  },
  beforeAfter: {
    eyebrow: ["05", "BEFORE & AFTER"],
    title: "Problem \u2192 ~Result",
    copy: "Five demo projects, shown honestly: the problem each one tackles and what the working demo does today. Demo/sample data throughout \u2014 no client metrics claimed.",
    label: "DEMO PROJECT \u00b7 SAMPLE DATA",
    items: [
      {
        tab: "Automation", title: "AI Business Automation Platform", poster: "assets/posters/project-1.webp",
        problem: "Leads and orders arrive scattered across channels, with manual follow-up, no scoring and no record of what was sent or approved.",
        result: "One intake flow: Bangla + English intent detection, BD phone validation, lead scoring, a human-approval queue and execution logs on a dashboard. Telegram/email notifications connect to your own accounts during setup, with keys kept in your server settings.",
        tech: "n8n \u00b7 FastAPI \u00b7 Python",
        demo: "https://ai-business-automation-platform-rmqc.onrender.com",
        github: "https://github.com/ronimahabub2021/ai-business-automation-platform",
      },
      {
        tab: "RAG", title: "Enterprise RAG Knowledge Assistant", poster: "assets/posters/project-2.webp",
        problem: "Answers are buried inside PDFs and documents, and a plain chatbot can reply without showing where the answer came from.",
        result: "Upload PDF/TXT/MD and ask questions: answers cite the source chunks, and when the documents do not contain the answer it honestly says so instead of guessing. Retrieval is local TF-IDF (lexical), not semantic embeddings.",
        tech: "Python \u00b7 TF-IDF retrieval \u00b7 FastAPI",
        demo: "https://enterprise-rag-knowledge-assistant-qxzh.onrender.com",
        github: "https://github.com/ronimahabub2021/enterprise-rag-knowledge-assistant",
      },
      {
        tab: "Support Agent", title: "ShopBD AI Support", poster: "assets/posters/project-5.webp",
        problem: "The same order, tracking and refund questions repeat all day, and a scripted bot cannot hand over to a person when it should.",
        result: "Grounded support chat over the shop\u2019s own business document, with orders, human handoff and an admin panel \u2014 a full-stack demo on sample shop data, not vector RAG.",
        tech: "FastAPI \u00b7 React \u00b7 Gemini chat",
        demo: "https://shopbd-frontend.onrender.com",
        github: "https://github.com/ronimahabub2021/customer-support-agent",
      },
      {
        tab: "Voice Agent", title: "Bangla AI Voice Agent", poster: "assets/posters/project-3.webp",
        problem: "Typing long support questions is a barrier for many Bangla-speaking users, and most voice demos only work in English.",
        result: "Talk in the browser in Bangla, Banglish or English: Web Speech recognition and speech replies with a FastAPI rule-based brain, on clearly labelled demo data.",
        tech: "Web Speech STT/TTS \u00b7 FastAPI",
        demo: "https://bangla-ai-voice-agent.onrender.com",
        github: "https://github.com/ronimahabub2021/bangla-ai-voice-agent",
      },
      {
        tab: "Data Analyst", title: "AI Business Data Analyst", poster: "assets/posters/project-4.webp",
        problem: "A raw CSV or Excel file does not explain itself \u2014 KPIs, cleaning and charts take manual spreadsheet work every time.",
        result: "Upload CSV/XLSX for a data profile, KPIs, charts, cleaning suggestions, plain-language answers, a caveated linear-regression forecast and a Markdown report \u2014 on labelled sample data.",
        tech: "Python \u00b7 CSV/Excel \u00b7 Charts",
        demo: "https://ai-business-data-analyst.onrender.com",
        github: "https://github.com/ronimahabub2021/ai-business-data-analyst",
      },
    ],
  },
  services: {
    eyebrow: ["06", "SERVICES"],
    title: ["What I ~do best"],
    copy: "Pick a starting point below — every package is scoped and quoted after a short brief, so you only pay for what your project actually needs. Open to automation projects and AI Engineer / AI Automation Engineer roles, remote or Bangladesh-based.",
    cards: [
      {
        icon: "</>",
        title: "Agentic AI Systems",
        package: "PACKAGE 01 \u00b7 BUILD",
        bestFor: "Best for: support, research or voice agents grounded in your own business knowledge.",
        cta: "Start with an agent",
        desc: "Custom agents for support, research and voice — grounded in your business knowledge, with human handoff where it matters.",
        deliverables: ["Working agent with live demo", "Backend API + admin/handoff flow", "Setup guide for your team"],
        process: "Brief → prototype → staged review → handover",
        timeline: "Timeline agreed after the brief, reviewed in stages",
        pricing: "Contact for pricing — quote depends on scope",
        chips: [
          ["Support Agents", "#cat2"],
          ["Voice Agents", "#cat3"],
          ["Deep Research", "https://github.com/ronimahabub2021/Deep-Research-AI"],
        ],
      },
      {
        icon: "\u2709",
        title: "Chatbots & Automation",
        package: "PACKAGE 02 \u00b7 AUTOMATE",
        bestFor: "Best for: repetitive support, lead and order tasks you want handled automatically.",
        cta: "Automate my workflow",
        desc: "Chatbots and n8n workflows that handle repetitive support, lead and order tasks — tested before they go live.",
        deliverables: ["Chatbot / n8n workflow build", "Integration with your tools", "Testing + go-live support"],
        process: "Brief → workflow map → build → test → launch",
        timeline: "Timeline agreed after the brief, reviewed in stages",
        pricing: "Contact for pricing — quote depends on scope",
        chips: [
          ["E-commerce Support", "#cat2"],
          ["n8n Automation", "#cat0"],
          ["Data Analyst", "#cat4"],
        ],
      },
      {
        icon: "\u2726",
        title: "AI Training",
        package: "PACKAGE 03 \u00b7 TRAIN",
        bestFor: "Best for: students and teams who need practical, hands-on AI skills.",
        cta: "Book training",
        desc: "Hands-on AI, data science and automation training for students and teams — practical, project-based sessions.",
        deliverables: ["Structured class sessions", "Hands-on practice materials", "Project guidance + Q&A"],
        process: "Needs discussion → session plan → classes → feedback",
        timeline: "Schedule agreed with your team or institute",
        pricing: "Contact for pricing — quote depends on scope",
        chips: [
          ["AI Trainer", "#about"],
          ["Data Science", "#about"],
          ["300+ Students", "#about"],
        ],
      },
    ],
    trust: [
      ["5", "live AI demos you can open now", "#work"],
      ["4", "LinkedIn recommendations", "#about"],
      ["3", "real student feedback screenshots", "#feedback"],
      ["300+", "students trained", "#about"],
      ["GitHub", "source code for every demo", "https://github.com/ronimahabub2021"],
    ],
    processTitle: "How we work together",
    process: [
      ["01", "Short brief", "Send the problem on WhatsApp or email — no long form, no obligation."],
      ["02", "Scope & quote", "We agree deliverables, timeline and price in writing before any build starts."],
      ["03", "Build in stages", "You review a working version early and give feedback while it is easy to change."],
      ["04", "Handover", "Setup guide, walkthrough and agreed go-live support so your team can run it."],
    ],
  },
  feedback: {
    eyebrow: ["07", "STUDENT FEEDBACK"],
    title: ["Real ~feedback"],
    copy: "Real WhatsApp messages from students I have trained, with English translations. Use the arrows or tap + to read each screenshot full size.",
    items: [
      { image: "assets/feedback/feedback-1.webp", name: "Student", role: "AI Automation student", text: "You don\u2019t filter your knowledge and give 100% to your students. You pushed us to do the advance part so that we can compete globally and nationally." },
      { image: "assets/feedback/feedback-2.webp", name: "Naeem", role: "Student", text: "Jotil bisoy gulao onek shohoj kore bujhiye den example diye. n8n niye age voy chilo, ekhon nije nije practice korte pari.", en: "You explain even complex topics very simply, with examples. I used to be afraid of n8n; now I can practise on my own." },
      { image: "assets/feedback/feedback-3.webp", name: "MD Takrim Ul Alam", role: "Graduate Student and Researcher, University of Rajshahi", text: "আপনার নোলেজ আর প্রেজেন্টেশন স্কিল দুইটাই টপনচ।", en: "Both your knowledge and your presentation skills are top-notch." },
    ],
  },
  about: {
    eyebrow: ["08", "ABOUT"],
    title: ["About ~me"],
    lead: "AI Engineer & AI Automation Engineer, building intelligent systems and training **300+ students** across AI, data science and automation.",
    card: {
      icon: "\u2605",
      title: "AI Trainer \u00b7 e-Learning & Earning Ltd.",
      lines: [
        "Training students in AI, data science and automation (300+ trained).",
        "Previously AI Trainer at Prime Tech Solutions Ltd. (BDSET), Jun 2024 \u2014 Jun 2026. B.Sc. CSE, Varendra University.",
      ],
    },
    toolsLabel: "TOOLS I USE",
    tools: [
      ["Py", "Python"],
      ["Fa", "FastAPI"],
      ["HR", "Hybrid RAG"], ["Ev", "LLM evals"],
      ["n8", "n8n"],
      ["Ge", "Gemini"],
      ["Gi", "Git"],
    ],
    photo: "assets/hero-rm.webp", // About section-er portrait photo (optimized)
    focus: "50% 30%", // photo-r kon ongsho frame-er majhe thakbe (x y). Nijer photo dile eta bodlao
    chips: [
      "AI Automation Engineer",
      "300+ students trained",
      "FastAPI \u00b7 Hybrid RAG \u00b7 LLM evals",
    ],
    caption: "Md. Roni Mahabub",
  },
  career: {
    experienceLabel: "EXPERIENCE",
    experienceTitle: "Experience ~timeline",
    experience: [
      { role: "AI Engineer & AI Trainer", org: "E-Learning & Earning Ltd.", period: "Sep 2026 \u2014 Present" },
      { role: "AI Trainer", org: "Prime Tech Solutions Ltd.", period: "Jun 2024 \u2014 Jun 2026" },
      { role: "Mentor", org: "Rajshahi University Research Society (RURS)", period: "Aug 2025 \u2014 Nov 2025" },
      { role: "Instructor", org: "ICT Division", period: "Jan 2024 \u2014 May 2024" },
      { role: "AI Engineer & Instructor", org: "Core Campus", period: "Jan 2023 \u2014 Dec 2023" },
      { role: "Machine Learning Engineer", org: "Freelance", period: "Jul 2022 \u2014 Oct 2023" },
      { role: "Junior Python Developer", org: "MateRoyal IT", period: "Jan 2019 \u2014 Jun 2022" },
    ],
    education: {
      label: "EDUCATION",
      degree: "B.Sc. in Computer Science and Engineering",
      school: "Varendra University",
      period: "2018 \u2014 2023",
    },
    recommendations: [
      {
        name: "Al-Amin Islam",
        role: "General Secretary, RURS",
        quote: "I highly recommend Md. Roni Mahabub for his expertise and dedication as a Machine Learning Trainer. He has a strong understanding of machine learning concepts and an excellent ability to explain complex topics in a clear, structured, and practical manner.",
      },
      { name: "Ratul Islam", role: "Junior ML Engineer", quote: "He is a knowledgeable, supportive, and dedicated teacher who explains complex concepts in a clear and understandable way." },
      { name: "Shahanaz Islam", role: "AI Enthusiast \u00b7 CSE Graduate", quote: "He explains complex concepts in a clear, practical, and beginner-friendly way. His hands-on teaching approach helps learners build real projects and gain confidence quickly." },
      { name: "Anjuman Ara", role: "Senior Executive, Software \u00b7 E-Learning & Earning Ltd.", quote: "He has deep knowledge of AI concepts and a remarkable ability to explain complex topics in a simple, practical, and engaging way." },
    ],
    recommendationHref: "https://www.linkedin.com/in/ronimahabub",
  },
  achievements: {
    label: "ACHIEVEMENTS",
    title: "Certifications & ~achievements",
    stats: [
      ["300+", "students trained"],
      ["4", "LinkedIn recommendations"],
    ],
    certifications: [
      { name: "AI in Immersive Technology – Level 6", issuer: "NSDA", date: "Jun 2026" },
      { name: "Web Design and Development for Freelancing – Level 3", issuer: "NSDA", date: "May 2025" },
      { name: "Introduction to Generative AI Concepts", issuer: "Microsoft Learn", date: "Jun 2025" },
      { name: "Data Analysis with Python", issuer: "IBM", date: "Jun 2025" },
    ],
    photos: [
      { src: "assets/achievements/rurs-crest.webp", alt: "Md. Roni Mahabub receiving a crest at a Rajshahi University Research Society event", caption: "RURS crest of honour", sub: "Rajshahi University Research Society (RURS)", href: "https://www.facebook.com/groups/1507933816241382/posts/2530278387340248/", linkLabel: "View on Facebook \u2197" },
      { src: "assets/achievements/rurs-python-class.webp", alt: "RURS Certification Course on Python class poster with Md. Roni Mahabub", caption: "RURS Python class", sub: "Python Data Analysis, Visualisation & Interpretation \u00b7 3 Aug 2025", href: "https://www.linkedin.com/posts/ronimahabub_rurs-python-dataanalysis-ugcPost-7402423216235061248-o2wC/", linkLabel: "View on LinkedIn \u2197" },
      { src: "assets/achievements/nsda-level-3.webp", alt: "Md. Roni Mahabub NSDA competent, Web Design and Development for Freelancing Level 3", caption: "NSDA Level 3 \u2014 Competent", sub: "Web Design & Development for Freelancing \u00b7 NSDA", href: "https://www.linkedin.com/posts/ronimahabub_nsda-certification-webdevelopment-share-7340512225830326272-fo3n/", linkLabel: "View on LinkedIn \u2197" },
    ],
    skillsLabel: "TOP SKILLS",
    skills: ["Python", "FastAPI", "n8n", "Hybrid RAG", "LLM evals", "LLM Agents", "RAG", "Machine Learning", "Data Analysis"],
    href: "https://www.linkedin.com/in/ronimahabub",
  },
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
      "Tested backends with live demos (FastAPI, hybrid RAG, LLM evals)",
      "Hands-on training for your team",
    ],
  },
  faq: {
    eyebrow: ["10", "FAQ"],
    title: ["Got questions?", "~I have answers"],
    copy: "Straightforward, no-fluff answers to help you feel confident about working with me.",
    items: [
      {
        q: "What kind of AI projects do you build?",
        a: "Agentic AI systems, customer-support agents, chatbots grounded in your business knowledge, research and voice agents, and data-analysis assistants, built with Python, FastAPI, hybrid RAG and LLM evals.",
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
      {
        q: "How much does a project cost?",
        a: "Pricing depends on scope, integrations and timeline, so I quote after a short brief. Message me on WhatsApp or email for pricing — no obligation.",
      },
      {
        q: "How long will my project take?",
        a: "Timeline is agreed after we discuss your goals and data. Work is reviewed in stages, so you see progress early instead of waiting for a final reveal.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes — I work remotely and am Bangladesh-based, so I can collaborate with local and international clients online.",
      },
      {
        q: "Are you available for new work?",
        a: "I am open to AI Automation Engineer / AI Engineer roles and automation projects. Send a short brief and I will reply with next steps.",
      },
      {
        q: "Can you guarantee results or sales?",
        a: "No honest builder can guarantee sales. What I can commit to is a working system you review in stages, with demo/sample data clearly labelled and limits stated up front — judge it by the live demos before you hire me.",
      },
      {
        q: "I already use other tools. Can you integrate with them?",
        a: "Usually, yes — tell me which tools you use in the brief. I check the integration options first and only quote for what is actually possible, instead of promising everything.",
      },
      {
        q: "Who owns the code, data and API keys?",
        a: "Ownership, handover files and where API keys live are agreed in writing before the build starts. Keys go into your own accounts or server settings — never shared in chat.",
      },
      {
        q: "What support do I get after launch?",
        a: "Every package includes a setup guide and walkthrough. Ongoing support or changes after launch are scoped and quoted separately, so there are no surprise costs.",
      },
      {
        q: "My budget is small. Where do I start?",
        a: "Start with one workflow or one agent instead of a big system. Send a short brief and I will suggest the smallest useful first step and quote only that.",
      },
    ],
  },
  contact: {
    eyebrow: ["11", "CONTACT"],
    title: ["Let\u2019s", "~Talk"],
    bookLabel: "Start a project conversation",
    bookCallLabel: "Book a short intro call", // Calendly link bookUrl-e bosale button shekhane jabe; khali thakle WhatsApp/email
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
  analytics: {
    gaMeasurementId: "", // Google Analytics ID (G-XXXX) bosalei load hobe; khali = kono tracking nai
    plausibleDomain: "", // Plausible domain bosale load hobe; khali = off
  },
  alt: "Md. Roni Mahabub, AI Engineer",
};
