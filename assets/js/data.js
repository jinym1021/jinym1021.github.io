// Single source of truth for everything shown on the site.
// `en` is the full dataset; `ko` (below) only overrides text and is deep-merged onto it.

const en = {
  profile: {
    name: "Jin Y. Moon",
    koreanName: "문예진",
    role: "AI Engineer",
    org: "Samsung Finance AI Center",
    location: "Seoul, Korea",
    email: "jinym1021@gmail.com",
    linkedin: "https://www.linkedin.com/in/yjmoon",
    github: "https://github.com/jinym1021",
    resume: "assets/Resume_JinYMoon.pdf",
    headline: "I connect financial workflows to AI implementation and evaluation.",
    lede:
      "AI engineer at the Samsung Finance AI Center. I build agent platforms, RAG systems and LLM evaluation data for Samsung Life, Fire, Card and Securities - and I started as the data engineer who kept the pipelines running.",
  },

  focus: [
    {
      no: "01",
      title: "Agent platforms & governance",
      body: "Skill hubs, architecture PoCs and the review process that lets agents reach production in finance.",
    },
    {
      no: "02",
      title: "LLM data & evaluation",
      body: "Domain training data and evaluation frameworks that can be read by skill and by business line, not one score.",
    },
    {
      no: "03",
      title: "Data engineering roots",
      body: "Two years running DW-to-Hadoop pipelines, Kafka/NiFi platforms and a production RAG QA service.",
    },
  ],

  principles: [
    {
      title: "The hard part is rarely the model",
      body: "Most failures I've seen live in the data, the evaluation or the operating environment. I start there.",
    },
    {
      title: "Measure before you choose",
      body: "Platform decisions get made on benchmarks with fixed conditions - same model, same data, same metrics.",
    },
    {
      title: "Governance is a product",
      body: "Security review, certification and rollout are features. If they're painful, people route around them.",
    },
  ],

  hobbies: [
    {
      icon: "camera",
      tint: "peach",
      title: "Photography",
      body: "A camera comes on every trip. Framing a shot makes me slow down and actually look at a place.",
      // Web copies live in assets/img/life/web/ (resized, EXIF/GPS stripped).
      cover: { src: "assets/img/life/web/dscf1555.jpg", alt: "Red sculpture reflected in a pool" },
      photos: [
        { src: "assets/img/life/web/dscf1548.jpg", alt: "Concrete walls framing a slice of sky" },
        { src: "assets/img/life/web/dscf2248.jpg", alt: "Paddleboards on a mountain lake" },
        { src: "assets/img/life/web/dscf1648.jpg", alt: "Pink dusk sky over a hillside" },
        { src: "assets/img/life/web/dscf1944.jpg", alt: "Castle above cherry blossoms" },
        { src: "assets/img/life/web/dscf2564.jpg", alt: "Stone steps down to a sunlit sea" },
        { src: "assets/img/life/web/dscf1678.jpg", alt: "Skylit atrium with people walking below" },
      ],
    },
    {
      icon: "dive",
      tint: "sky",
      title: "Scuba diving",
      body: "Underwater there are no notifications and nothing to optimise - just breathing, buoyancy and whatever swims past.",
      cover: { src: "assets/img/life/web/img_2597.jpg", alt: "Diving beside a sea turtle" },
      photos: [],
    },
  ],

  // How Claude and ChatGPT described me from past conversations.
  aiViews: [
    {
      who: "Claude",
      tint: "periwinkle",
      swatch: "#1f2a5a",
      traits: [["Colour", "Navy"], ["Animal", "Owl"], ["Season", "Autumn"], ["Flower", "Chrysanthemum"], ["Drink", "Americano"]],
      quote: "A calm, careful explorer - restrained and tidy rather than flashy. Doesn’t take answers at face value: asks for facts to be rechecked and points out mistakes straight away. Keeps up with new tech and tries it firsthand. Prefers plain, direct answers, and charts and tables over decoration.",
      strength: "Verifying - never takes answers at face value",
      watch: "Perfectionism - needs to practise delegating",
    },
    {
      who: "ChatGPT",
      tint: "butter",
      swatch: "#f2c230",
      traits: [["Colour", "Yellow"], ["Animal", "Fox"], ["Season", "Spring"], ["Flower", "Freesia"], ["Drink", "Lemonade"]],
      quote: "Bright and lively at first glance, like a yellow freesia in spring, but firm at the root. Clear standards, a clear direction, and a habit of digging into anything curious. Like a fox: watches closely, gets to the point fast, and moves only once convinced. An explorer-type leader who explores fully, then sets the course.",
      strength: "Clarity - knows what’s wanted and what isn’t",
      watch: "Perfectionism - keeps finding gaps in good work",
    },
  ],

  experience: [
    {
      org: "Samsung Finance AI Center",
      note: "Seconded from Samsung Securities · based at Samsung Life · working across Life, Fire, Card and Securities",
      role: "AI Engineer",
      location: "Seoul",
      start: "2025.01",
      end: "Present",
      groups: [
        {
          "heading": "AI Adoption, Training & Platform Evaluation",
          "year": "2024–2026",
          "bullets": [
            "Led Securities user interviews, supported reusable skills and wrote onboarding guides. Shared findings across the financial affiliates.",
            "Designed and delivered AI training for four new-hire cohorts from H2 2024, averaging 32 participants and 90–120 minutes per session. Also trained administrative support staff.",
            "Created materials on LLMs, prompting, RAG and safe AI use. Used recorded API and Excel demos for sessions where participants could not run hands-on exercises.",
            "Co-led the PoC and owned RAG prototyping and evaluation. Presented findings and a recommendation to executive leadership to inform platform selection.",
            "Led development of a shared skill hub, defined selection and validation criteria, and handed it over to the team responsible for platform operations.",
            "Co-plan, edit and write A.TechFlow, an internal AI technology newsletter."
          ]
        },
        {
          "heading": "LLM Training & Evaluation Data",
          "year": "2025",
          "bullets": [
            "Owned financial data sourcing and acceptance, from volume planning and selection to vendor coordination and final review. Set quality standards and resolved exceptions through revisions and reinspection.",
            "Designed financial knowledge assessments, implemented evaluation code, corrected question errors and compared pre- and post-training results with external models."
          ]
        }
      ],
    },
    {
      org: "Samsung Securities",
      role: "Data Engineer",
      location: "Seoul",
      start: "2023.01",
      end: "2024.12",
      groups: [
        {
          bullets: [
            "Operated DW-to-Hadoop batch pipelines, tuned Hive/Impala partitioning, and managed CDSW, NiFi and Kafka",
            "Executed production validation for a real-time top-traded stocks ranking service",
            "Co-built and operated an internal RAG-based LLM QA service",
            "Co-led onboarding for 37 new hires (Jan–Feb 2024)",
          ],
        },
      ],
    },
    {
      org: "Samsung Securities",
      role: "Data Engineering Intern",
      location: "Seoul",
      start: "2022.07",
      end: "2022.12",
      groups: [
        {
          bullets: [
            "Automated DB anomaly reporting; built a financial word dictionary to improve stemmer accuracy",
          ],
        },
      ],
    },
  ],

  education: [
    {
      school: "Sogang University",
      detail: "B.S. in Engineering (BigData Science) · Bachelor of Economics (Financial Economics) · Graduated Cum Laude · GPA 3.54 / 4.3",
      location: "Seoul",
      period: "2017.03 – 2022.08",
    },
    {
      school: "University of San Francisco",
      detail: "Exchange Student",
      location: "San Francisco, CA",
      period: "2020.01 – 2020.05",
    },
  ],

  activities: [
    { org: "Sogang University Economics Student Council", role: "President", detail: "Represented approximately 800 students" },
    {
      org: "BOAZ (Bigdata Union Club)",
      role: "President",
      period: "2021.01 – 2022.01",
      detail: "Led weekly data engineering sessions for 51 members (ML to Kafka & Spark); reviewed 11 NLP papers",
    },
  ],

  certifications: [
    { name: "SQLD (SQL Developer)", org: "Korea Data Agency (K-DATA)", year: "2022" },
    { name: "Fund, Securities and Derivatives Investment Advisor (3 licences)", org: "Korea Financial Investment Association (KOFIA)", year: "2024" },
    { name: "Google Machine Learning Bootcamp (Korea)", org: "Google", year: "2021" },
  ],

  writing: {
    name: "A.TechFlow",
    blurb: "Internal monthly AI technology newsletter, made by a team of three. I’ve co-planned, edited and written it since #10.",
    issues: [
      { no: "#13", date: "2026.09", title: "How far has AI come, and what can we call intelligence?", summary: "After the AGI claims: how the bar for intelligence is shifting, and what organisations should prepare for." },
      { no: "#12", date: "2026.08", title: "Loop engineering and graph engineering", summary: "Two ways to hand AI a whole task instead of steering it turn by turn - and when to use which." },
      { no: "#11", date: "2026.07", title: "Has development really got faster with AI?", summary: "Why coding sped up but delivery didn’t, and how AI-DLC (process) and BMAD (roles) close the gap." },
      { no: "#10", date: "2026.06", title: "Agentic AI security: making it a power we can control", summary: "Whose identity an agent acts under, which tools it may use, where it must stop, and what record it leaves." },
    ],
  },

  teaching: [
    { date: "2024 H2 –", title: "AI lectures for every new-hire cohort, Samsung Securities", detail: "Four cohorts since H2 2024, averaging 32 participants and 90–120 minutes per session" },
    { date: "2025.12", title: "AI training for administrative support staff" },
    { date: "2025 –", title: "AI session for newly promoted employees", detail: "One cohort of 8" },
    { date: "2024.01–02", title: "Co-led onboarding for 37 new hires" },
  ],

  skills: [
    { label: "Core", items: ["Python - Advanced", "SQL - Advanced (MySQL, Hive/Impala tuning)", "LangGraph / LangChain - Intermediate", "Docker - Intermediate", "Git - Intermediate", "Linux - Intermediate"] },
    { label: "AI & LLM", items: ["RAG / Agentic RAG", "LLM evaluation", "Agent skills (SKILL.md)", "MCP", "Hybrid search", "PII masking (NER)"] },
    { label: "Platforms", items: ["Databricks", "Azure AI Foundry", "M365 Copilot", "Hadoop · Hive · Impala", "Kafka · NiFi", "Cloudera CDSW"] },
    { label: "Web", items: ["FastAPI", "React", "Next.js", "PostgreSQL", "Docker Compose"] },
    { label: "Basic", items: ["Spark", "Kubernetes", "Elasticsearch"] },
    { label: "AI coding", items: ["Claude Code", "Codex"] },
    { label: "Languages", items: ["Korean - Native", "English - Intermediate"] },
  ],

  projects: [
    {
      "id": "fabrix-poc",
      "no": "P-01",
      "tint": "rose",
      "category": "work",
      "featured": true,
      "period": "2026",
      "org": "Samsung Finance AI Center",
      "title": "Enterprise AI Platform Evaluation",
      "subtitle": "Evaluated enterprise AI tools against business needs.",
      "role": "Platform evaluation"
    },
    {
      "id": "m365-adoption",
      "no": "P-02",
      "tint": "mint",
      "category": "work",
      "featured": true,
      "period": "2026",
      "org": "Samsung Finance AI Center",
      "title": "M365 Copilot Pilot",
      "subtitle": "Led Securities user interviews, supported reusable skills and wrote onboarding guides. Shared findings across the financial affiliates.",
      "role": "Pilot and adoption support"
    },
    {
      "id": "skill-hub",
      "no": "P-04",
      "tint": "lilac",
      "category": "work",
      "featured": true,
      "period": "2026",
      "org": "Samsung Finance AI Center",
      "title": "Agent Skill Hub",
      "subtitle": "Led development of a shared skill hub, defined selection and validation criteria, and handed it over to the team responsible for platform operations.",
      "role": "Project lead"
    },
    {
      "id": "agent-architecture-poc",
      "no": "P-05",
      "tint": "periwinkle",
      "category": "work",
      "featured": true,
      "period": "2026",
      "org": "Samsung Finance AI Center",
      "title": "RAG Platform Evaluation",
      "subtitle": "Co-led the PoC and owned RAG prototyping and evaluation. Presented findings and a recommendation to executive leadership to inform platform selection.",
      "role": "PoC co-lead"
    },
    {
      id: "ask-insurance",
      caseStudy: {
        "deck": "Understand the issues. Find the evidence.",
        "overview": "A clearer starting point for an insurance claim.",
        "decision": "Evidence before a verdict",
        "principle": "Show what needs to be checked, with the sources to check it.",
        "experience": "From a question to a clearer next step",
        "experienceIntro": "The MVP walks through a situation, sample policy information, clarifying questions and a source-backed response.",
        "behind": "Behind the answer",
        "behindIntro": "The product flow connects policy and dispute-case retrieval with a privacy guardrail. My contribution focused on planning and the guardrail implementation.",
        "results": "What was built and evaluated",
        "resultNote": "Guardrail figures describe the recorded evaluation set, not production guarantees. These are implementation and component-level results, not evidence of better claim outcomes.",
        "steps": [
          {
            "image": 0,
            "title": "Start with the situation",
            "body": "Describe what happened in everyday language. The service is designed for questions before a claim and after a denial."
          },
          {
            "image": 1,
            "title": "Bring policy context into the conversation",
            "body": "The MVP demonstrates this step with synthetic policy data. Live MyData integration is not implemented."
          },
          {
            "image": 2,
            "title": "Clarify the missing facts",
            "body": "Follow-up questions help establish the facts needed to examine the relevant policy clauses and dispute cases."
          },
          {
            "image": 4,
            "title": "Read the evidence alongside the answer",
            "body": "Issue cards connect the explanation to policy excerpts and original sources, with the documents and facts that still need review."
          },
          {
            "image": 5,
            "title": "Make the next checks concrete",
            "body": "The burn-scar scenario illustrates how the response changes with the situation. The answer supports review; it does not determine payment."
          }
        ]
      },
      tint: "butter",
      visual: "image",
      image: { src: "assets/img/ask-insurance-answer.jpg", alt: "Ask-Insurance answer screen with issue cards and the cited policy excerpt" },
      video: "CeUxDt1vyEo",
      galleryNote: "Frames from the MVP demo video. Demo accounts and personas use synthetic data.",
      gallery: [
        { src: "assets/img/ask-insurance-home.jpg", caption: "Home - describe the situation before a claim or after a denial" },
        { src: "assets/img/ask-insurance-mydata.jpg", caption: "Policy context - synthetic policy data used in the MVP demo" },
        { src: "assets/img/ask-insurance-questions.jpg", caption: "Clarifying questions - only the facts that change the outcome" },
        { src: "assets/img/ask-insurance-privacy-step.jpg", caption: "Work steps - the privacy guardrail runs before evidence and answer" },
        { src: "assets/img/ask-insurance-answer.jpg", caption: "Answer - issue cards with a cited policy excerpt and a link to the original" },
        { src: "assets/img/ask-insurance-answer-b.jpg", caption: "Burn-scar scenario - what to check and why, with sources" },
      ],
      figures: [
        { src: "assets/img/ask-insurance-architecture.jpg", caption: "Architecture: MyData + query understanding → agentic orchestrator (dispute-case and policy agents, sufficiency check, clarifying loop) → issues, checklist and cited sources. The persona is synthetic." },
        { src: "assets/img/ask-insurance-flow.jpg", caption: "User flow: situation → my coverage → issue diagnosis → clarifying questions → result." },
      ],
      no: "P-08",
      title: "Ask-Insurance (물어보험)",
      subtitle: "Explaining likely claim-denial issues before patients file",
      category: "side",
      org: "2026 Financial AI Challenge · Financial Security Institute",
      period: "2026.08 – 2026.09",
      roleTag: "Planning lead",
      role: "Planning lead in a 4-person team - owned the proposal; also built the PII guardrail",
      featured: true,
      summary:
        "An agentic RAG service that reads a patient's situation against their own policy and past dispute cases, then shows the issues an insurer is likely to raise - and the documents to prepare - with links to the source text.",
      problem:
        "Insurance made up 49% of Korea's 128,419 financial complaints in 2025, and 58.6% of those were about whether and how much to pay. Claimants read their policy in everyday language; insurers judge it by disease codes, clause definitions and precedent.",
      approach:
        "Structure the user's story, retrieve similar FSS dispute cases and the matching clauses of their policy, ask only the questions that change the outcome, and answer with issues, a document checklist and cited originals - never a payout verdict.",
      metrics: [
        { value: "18,090", label: "KCD disease codes structured" },
        { value: "89%", label: "name recall in the PII guardrail" },
        { value: "0", label: "blocked identifiers leaked" },
        { value: "7.6ms", label: "guardrail latency per sentence" },
      ],
      stack: ["LangGraph", "gpt-4o-mini", "text-embedding-3-small", "Milvus", "Hybrid search (RRF)", "KoELECTRA-small", "spaCy", "FastAPI", "Next.js"],
      links: [
        { label: "Demo video", url: "https://youtu.be/CeUxDt1vyEo" },
        { label: "Live MVP", url: "https://ask-insurance-app.println.kr" },
        { label: "Backend", url: "https://github.com/ask-insurance/ask-insurance-server", private: true },
        { label: "Frontend", url: "https://github.com/ask-insurance/ask-insurance-front", private: true },
      ],
      sections: [
        {
          heading: "My role: planning",
          bullets: [
            "Owned the competition proposal from first draft to submission, and wrote the privacy section of the MVP functional specification",
            "Helped narrow four team ideas down to one: a gap between how claimants read their policy and how insurers judge it, for patients without medical or legal background, before and after a claim",
            "Fact-checked every statistic against the FSS source tables - insurance at 49% of financial complaints, 58.6% about payment decisions - and corrected figures that did not hold up",
            "Verified the differentiation claims cell by cell against existing apps and found a direct competitor missing from the comparison",
            "Reviewed the proposal and spec from the judges' point of view and revised through versions 4.7 to 5.2 before submission",
            "Defined demo persona 1 (moyamoya disease with a CI policy) and designed the MyData-based consultation flow",
          ],
        },
        {
          heading: "Also built: privacy guardrail",
          bullets: [
            "Unique identifiers are blocked before anything is stored or sent to the model; names, phone numbers and emails are replaced with placeholders so the consultation can continue",
            "Compared PII detectors (Presidio vs. OPF) and chose KoELECTRA-small with spaCy tokenization for Korean names",
            "Evaluation: name recall 178/200 (89.0%), 0/40 false positives on normal insurance questions, 21/21 label recall, 0 blocked items leaked, 7.6 ms per sentence",
          ],
        },
        {
          heading: "How it answers",
          bullets: [
            "A LangGraph orchestrator splits the work into query understanding, LLM-as-judge re-ranking, policy analysis, issue diagnosis, a sufficiency check and action guidance",
            "Hybrid search on Milvus merges vector and keyword results with RRF; the top 10 candidates are re-ranked down to 5",
            "A Corrective-RAG-style check decides between re-searching, asking the user, or answering - capped at 2 re-searches and 3 questions per round",
            "The model returns only excerpt IDs; the server matches them to the original text and drops any citation it cannot verify",
          ],
        },
        {
          heading: "Data",
          bullets: [
            "KCD: crawled 22 chapters breadth-first into 18,090 codes and 43,948 terms, so everyday disease names match the medical terms in cases and policies",
            "Disputes: FSS casebooks (OCR with Qwen2.5-VL), FSS decisions (HWP) and court rulings, split into facts, claims, judgment and conclusion",
            "Policies: insurer terms parsed clause by clause with tables preserved; 216 dispute cases reviewed to find recurring medical issues",
          ],
        },
      ],
    },
    {
      id: "orbit",
      tint: "mint",
      visual: "image",
      galleryNote: "All screens use sample data.",
      image: { src: "assets/img/orbit-directory.jpg", alt: "orbit Alumni Directory screen with sample profiles" },
      gallery: [
        { src: "assets/img/orbit-profile.jpg", caption: "My Profile - import from LinkedIn, then add skills and interests" },
        { src: "assets/img/orbit-directory.jpg", caption: "Directory - search and filter alumni by role, skills and mission" },
        { src: "assets/img/orbit-profile-detail.jpg", caption: "Profile Detail - career and interests before reaching out" },
        { src: "assets/img/orbit-feed.jpg", caption: "Activity Feed - job changes, new skills and projects" },
        { src: "assets/img/orbit-network.jpg", caption: "Network map (coming soon)" },
        { src: "assets/img/orbit-synergy.jpg", caption: "Synergy Simulator (coming soon)" },
      ],
      no: "P-09",
      title: "orbit",
      subtitle: "A networking platform for TechCamp alumni, built around purpose",
      category: "side",
      org: "TechCamp Korea 2026 · U.S. Embassy Seoul",
      period: "2026.05 – 2026.06",
      roleTag: "Planner · Developer",
      role: "Planner & developer - product scope, user flow, LinkedIn sync, activity feed, admin tools, deployment",
      featured: true,
      summary:
        "Find alumni by role, skills and mission, check what they are working on, then reach out - a private directory that stays current through LinkedIn sync.",
      problem:
        "After an event, most connections fade: people change jobs, profiles go stale, and there is no easy way to find the one alumnus who fits what you want to build next.",
      approach:
        "Make every profile searchable by role, skills and interests, keep it fresh from LinkedIn, and show enough context - career, current work, collaboration availability - to start a conversation with a reason.",
      metrics: [
        { value: "4", label: "core features live" },
        { value: "5", label: "step onboarding flow" },
        { value: "13", label: "commits merged" },
      ],
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "MinIO", "Auth0", "Docker Compose", "nginx"],
      links: [
        { label: "Live site", url: "https://www.alumni-network.kr/" },
        { label: "GitHub", url: "https://github.com/TechCamp-Orbit/alumni-network", private: true },
      ],
      sections: [
        {
          heading: "What it does",
          bullets: [
            "My Profile: paste a LinkedIn URL to import basics, then add skills, interests and whether you are open to collaborate",
            "Directory: search by keyword and filter by role, skills and mission",
            "Profile Detail: see someone's career and interests before reaching out by email or Instagram",
            "Activity Feed: job changes, new skills and project news from alumni in one timeline",
            "Onboarding: sign up → admin approval → LinkedIn sync → complete profile → search by purpose",
          ],
        },
        {
          heading: "My role: planning",
          bullets: [
            "Framed the problem with the team: after the event, connections fade because profiles go stale and there is no way to search by purpose",
            "Shaped the core flow - explore, check, connect - and the feature scope: My Profile, Directory, Profile Detail and Activity Feed now, network map and Synergy Simulator next",
            "Designed onboarding around keeping data fresh: sign up → approval → LinkedIn sync → complete profile → search by purpose",
          ],
        },
        {
          heading: "My role: development",
          bullets: [
            "LinkedIn profile scraper with database integration, plus a sync API that keeps member profiles current",
            "Activity feed: backend scraping and feed API, connected to the frontend",
            "Admin allowlist flow: CSV upload and export, inline editing",
            "Avatar upload in profile editing; fixed LinkedIn URLs entered at signup not persisting",
            "Production Docker Compose deployment with nginx and certbot",
          ],
        },
        {
          heading: "Next",
          bullets: [
            "Network map that shows who is connected to whom",
            "Synergy Simulator: pick 2–4 alumni and get a synergy score and project ideas",
          ],
        },
      ],
    },
    {
      "id": "llm-training-evaluation",
      "no": "P-10",
      "tint": "peach",
      "category": "work",
      "period": "2025",
      "org": "Samsung Finance AI Center",
      "title": "Financial LLM Data and Evaluation",
      "subtitle": "Owned data sourcing and acceptance, defined document quality standards, and built and ran financial knowledge evaluations.",
      "role": "Data owner and evaluation engineer"
    },
    {
      "id": "llm-qa-service",
      "no": "P-11",
      "tint": "sky",
      "category": "work",
      "period": "2024",
      "org": "Samsung Securities",
      "title": "Internal LLM QA Service",
      "subtitle": "Co-built and operated a RAG service that helped employees find answers in internal documents.",
      "role": "Development and operations"
    },
    {
      "id": "data-platform",
      "no": "P-12",
      "tint": "sage",
      "category": "work",
      "period": "2023 – 2024",
      "org": "Samsung Securities",
      "title": "Data Platform Operations",
      "subtitle": "Operated data pipelines, tuned query performance and validated a real-time service for production.",
      "role": "Data engineer"
    },
  ],
};

// ---------------------------------------------------------------------------
// Page copy (static text in the HTML pages). Values may contain inline HTML.
// ---------------------------------------------------------------------------
en.ui = {
  nav: { home: "Home", about: "About", experience: "Experience", projects: "Projects", contact: "Contact" },
  chrome: {
    brandTag: "AI Engineer · Seoul",
    theme: "Toggle colour theme",
    lang: "KO",
    langLabel: "Switch to Korean",
    menu: "Menu",
    top: "Back to top",
    connect: "Let’s Connect",
    footer: "Open to AI engineering roles - or just a friendly hello.",
    based: "Seoul, Korea",
    resume: "Résumé PDF",
    work: "Work",
    side: "Side project",
    ongoing: "Ongoing",
  },
  titles: {
    home: "Jin Y. Moon - AI Engineer",
    about: "About - Jin Y. Moon",
    experience: "Experience - Jin Y. Moon",
    projects: "Projects - Jin Y. Moon",
    contact: "Contact - Jin Y. Moon",
    404: "Not found - Jin Y. Moon",
  },
  home: {
    intro: "I’m Jin, an AI Engineer at <a href=\"experience.html\">Samsung Finance AI Center.</a> I turn financial workflows into data, AI systems and evaluations.",
    sub: "Co-leading AI platform PoCs · On secondment from <a href=\"experience.html\">Samsung Securities</a>",
    photoAlt: "Portrait of Jin Y. Moon",
    workTitle: "Selected work",
    readCase: "Read case study",
    allProjects: "See all projects",
    alsoTitle: "Writing, teaching & community",
    alsoLede: "Things I do besides building.",
    now: "Now", nowV: "AI Engineer &amp; PoC co-lead, Samsung Finance AI Center",
  },
  about: {
    eyebrow: "About",
    h1: "Data engineer first, AI engineer now.",
    p1: "I started at Samsung Securities running the pipelines and platforms that analysts - and a production LLM service - depended on. That background shapes how I work on AI now: most of the hard problems are in the data, the evaluation and the operating environment, not the model.",
    p2: "Since 2025 I’ve been seconded from Securities to the Samsung Finance AI Center, based at Samsung Life, where I work across Samsung Life, Fire, Card and Securities. I build LLM training and evaluation data, run architecture PoCs that turn into platform decisions, and set up shared assets such as a verified skill hub for AI agents.",
    p3: "Outside of work I build with small teams - a private alumni network for TechCamp Korea 2026, and an insurance-claims assistant for the 2026 Financial AI Challenge - and I teach: AI lectures for new hires and, back at university, weekly data engineering sessions as president of BOAZ.",
    p4: "Away from work, travel is how I recharge. I bring a camera everywhere, and if there’s sea nearby, I go under it.",
    photoAlt: "Portrait of Jin Y. Moon",
    caption: "Jin Y. Moon · 문예진 · Seoul",
    how: "How I work", howH: "Three things I keep coming back to.",
    skills: "Skills", skillsH: "Tools I use in production, not just in tutorials.",
    education: "Education",
    certifications: "Certifications",
    leadership: "Leadership",
    offClock: "Off the clock",
    resumeBtn: "Résumé",
    prev: "Previous photo",
    next: "Next photo",
    aiTitle: "How two AIs see me",
    aiLede: "I asked Claude and ChatGPT to describe me from our past conversations. One saw a navy owl in autumn, the other a yellow fox in spring.",
    strength: "Strength",
    watch: "Watch out for",
    wordsLabel: "Three words from the two of them",
    words: ["Steady,", "enjoy,", "trust."],
    aiClose: "Both flagged perfectionism. I’m working on it - that’s partly what the diving is for.",
  },
  experience: {
    eyebrow: "Experience",
    h1: "Four years of data and AI in finance.",
    lede: "At Samsung Securities since 2023, on secondment to the group’s Samsung Finance AI Center since 2025. Same employer, widening scope: one company's pipelines, then four affiliates' AI platforms.",
    writing: "Writing",
    teaching: "Teaching &amp; enablement",
    teachingH: "Getting people to actually use what we build.",
  },
  projects: {
    eyebrow: "Projects",
    h1: "Things I’ve built.",
    lede: "Company work from the AI Center and Samsung Securities, plus team projects built outside of work. Internal projects are described at the level I can share publicly.",
    all: "All", work: "Work", side: "Side projects",
    filterLabel: "Filter projects",
  },
  project: {
    crumbs: "Projects",
    context: "Context", period: "Period", role: "My role", links: "Links",
    internal: "Internal - details on request",
    private: "private",
    problem: "The problem", approach: "The approach", stack: "Stack", flow: "At a glance", demo: "Demo", screens: "Screens", sample: "All screens use sample data.",
    prev: "Previous", next: "Next",
    notFound: "Project not found.", back: "Back to all projects →",
  },
  techflow: {
    note: "Full issues are password-protected.",
    protectedText: "This content is protected. To view, please enter the password.",
    label: "Password",
    unlock: "Submit",
    unlocking: "Unlocking…",
    wrong: "That password didn’t work. Please try again.",
    ask: "Don’t have the password? <a href=\"{mail}\">Ask me for access</a>.",
    back: "Writing",
    error: "Couldn’t load this issue. Please try again.",
    unsupported: "This browser can’t decrypt the issue. Please try a recent Chrome, Safari, Edge or Firefox.",
    soon: "This issue isn’t published yet.",
    newTab: "Open in new tab",
    lock: "Lock",
    older: "Previous issue",
    newer: "Next issue",
  },
  notFound: { h1: "This page doesn’t exist.", back: "Back home →" },
};

// ---------------------------------------------------------------------------
// Korean overrides. Arrays merge by index, so only text fields are listed.
// ---------------------------------------------------------------------------
const ko = {
  profile: {
    role: "AI 엔지니어",
    org: "삼성금융 AI센터",
    location: "서울",
  },

  focus: [
    { title: "에이전트 플랫폼과 거버넌스", body: "스킬 허브, 아키텍처 PoC, 그리고 금융사 안에서 에이전트가 실제 운영까지 갈 수 있게 하는 검토 체계." },
    { title: "LLM 데이터와 평가", body: "도메인 학습 데이터, 그리고 점수 하나가 아니라 역량별·업권별로 읽을 수 있는 평가 체계." },
    { title: "데이터 엔지니어링", body: "DW→Hadoop 파이프라인, Kafka/NiFi 플랫폼, 운영 중인 RAG QA 서비스를 2년간 맡았습니다." },
  ],

  principles: [
    { title: "어려운 문제는 대개 모델 밖에 있다", body: "지금까지 본 실패는 대부분 데이터, 평가, 운영 환경에서 나왔습니다. 그래서 거기서부터 봅니다." },
    { title: "고르기 전에 잰다", body: "플랫폼 결정은 같은 모델, 같은 데이터, 같은 지표로 조건을 고정한 벤치마크로 내립니다." },
    { title: "거버넌스도 제품이다", body: "보안 검토, 인증, 배포도 기능입니다. 번거로우면 사람들은 돌아갑니다." },
  ],

  hobbies: [
    {
      title: "사진",
      body: "여행엔 늘 카메라를 챙깁니다. 한 장면을 고르다 보면 그곳을 천천히, 제대로 보게 됩니다.",
      cover: { alt: "물에 비친 빨간 조형물" },
      photos: [
        { alt: "콘크리트 벽 사이로 보이는 하늘" },
        { alt: "산 아래 호숫가의 패들보드" },
        { alt: "언덕 위로 물든 분홍빛 노을" },
        { alt: "벚꽃 위로 보이는 성" },
        { alt: "햇빛 부서지는 바다로 내려가는 돌계단" },
        { alt: "천창 아래를 걷는 사람들" },
      ],
    },
    {
      title: "스쿠버다이빙",
      body: "물속에는 알림도, 최적화할 것도 없습니다. 호흡과 부력, 그리고 곁을 지나가는 것들만 있습니다.",
      cover: { alt: "바다거북 옆에서 다이빙하는 모습" },
    },
  ],

  aiViews: [
    {
      traits: [["색", "남색"], ["동물", "올빼미"], ["계절", "가을"], ["꽃", "국화"], ["음료", "아메리카노"]],
      quote: "화려하기보다 절제되고 단정한 차분하고 신중한 탐구자. 답을 그대로 받아들이지 않고 사실인지 다시 확인하며, 틀리면 바로 짚는다. 기술 동향을 살피고 새로운 걸 직접 시도해 본다. 꾸밈없고 직접적인 답, 장식보다 그래프와 표를 택한다.",
      strength: "검증하는 태도 - 그대로 받아들이지 않고 다시 확인함",
      watch: "완벽주의 - 발전하려면 위임 연습이 필요함",
    },
    {
      traits: [["색", "노랑"], ["동물", "여우"], ["계절", "봄"], ["꽃", "프리지아"], ["음료", "레모네이드"]],
      quote: "봄날의 노란 프리지아처럼 밝고 생기 있는 첫인상이지만 뿌리는 단단한 사람. 자기만의 기준과 방향이 분명하고, 궁금한 것은 끝까지 파고든다. 여우처럼 세심하게 관찰해 핵심을 빠르게 알아채고, 스스로 납득한 방향으로 움직인다. 충분히 이해한 뒤 자연스럽게 방향을 만들어 가는 탐구자형 리더.",
      strength: "명료함 - 원하는 것과 아닌 것을 구별함",
      watch: "완벽주의 - 잘해도 부족한 점을 계속 찾음",
    },
  ],

  experience: [
    {
      org: "삼성금융 AI센터",
      note: "삼성증권에서 파견 · 삼성생명 소재 · 생명·화재·카드·증권 4사 업무",
      role: "AI 엔지니어",
      location: "서울",
      end: "현재",
      groups: [
        {
          "heading": "AI 도입·교육 및 플랫폼 평가",
          "year": "2024–2026",
          "bullets": [
            "증권 사용자 인터뷰를 주도하고, 스킬 재사용을 지원하며 온보딩 가이드를 작성했습니다. 검토 결과를 금융 관계사에 공유했습니다.",
            "2024년 하반기부터 신입사원 4개 기수의 AI 교육을 설계하고 진행했습니다. 기수당 평균 32명이 참여했고, 회당 90–120분 진행했습니다. 사무지원직도 별도로 교육했습니다.",
            "LLM, 프롬프팅, RAG, 안전한 AI 활용을 다루는 교안을 만들고 실습이 어려운 교육 환경에서는 API·Excel 연동을 녹화해 시연했습니다.",
            "PoC를 공동으로 이끌며 RAG 프로토타입 구현과 평가를 맡았습니다. 경영진에게 결과와 권고안을 발표해 플랫폼 선택을 지원했습니다.",
            "공용 스킬 허브 구축을 주도하고 선정·검증 기준을 마련한 뒤, 플랫폼 운영 담당 팀에 인계했습니다.",
            "사내 AI 기술 뉴스레터 A.TechFlow를 공동 기획·편집·집필합니다."
          ]
        },
        {
          "heading": "LLM 학습·평가 데이터",
          "year": "2025",
          "bullets": [
            "금융 데이터 수급과 인수를 전담했습니다. 목표량 산정, 데이터 선정, 업체 조율, 최종 검수를 맡았으며 품질 기준을 만들고 예외 사례는 수정과 재검수로 해결했습니다.",
            "금융 지식 평가를 설계하고 평가 코드를 구현했습니다. 문항 오류를 수정하고 학습 전후 성능을 외부 모델과 비교했습니다."
          ]
        }
      ],
    },
    {
      org: "삼성증권",
      role: "데이터 엔지니어",
      location: "서울",
      groups: [
        {
          bullets: [
            "DW→Hadoop 배치 파이프라인 운영, Hive/Impala 파티션 튜닝, CDSW·NiFi·Kafka 관리",
            "실시간 거래 상위 종목 랭킹 서비스 운영 검증 수행",
            "사내 RAG 기반 LLM QA 서비스 공동 구축·운영",
            "신입사원 37명 온보딩 공동 리드(2024년 1~2월)",
          ],
        },
      ],
    },
    {
      org: "삼성증권",
      role: "데이터 엔지니어링 인턴",
      location: "서울",
      groups: [
        { bullets: ["DB 이상 리포트 자동화, 금융 용어 사전을 만들어 형태소 분석 정확도 개선"] },
      ],
    },
  ],

  education: [
    { school: "서강대학교", detail: "빅데이터사이언스 공학사 · 경제학 학사(금융경제) · 우등 졸업(Cum Laude) · GPA 3.54 / 4.3", location: "서울" },
    { school: "University of San Francisco", detail: "교환학생", location: "미국 샌프란시스코" },
  ],

  activities: [
    { org: "서강대학교 경제학부 학생회", role: "회장", detail: "학생 약 800명 대표" },
    { org: "BOAZ (빅데이터 연합 동아리)", role: "회장", detail: "회원 51명 대상 주간 데이터 엔지니어링 세션 운영(ML부터 Kafka·Spark까지), NLP 논문 11편 리뷰" },
  ],

  certifications: [
    { name: "SQLD (SQL 개발자)", org: "한국데이터산업진흥원" },
    { name: "금융투자권유자문인력 3종 (펀드·증권·파생상품)", org: "금융투자협회" },
    { name: "Google Machine Learning Bootcamp (Korea)", org: "Google" },
  ],

  writing: {
    blurb: "사내 월간 AI 기술 뉴스레터. 3명이 함께 만들며, 저는 10호부터 기획·편집·집필에 참여하고 있습니다.",
    issues: [
      { title: "AI는 어디까지 왔고, 무엇을 지능이라 부를 수 있을까", summary: "AGI 선언 이후 지능의 기준은 어떻게 바뀌고 있고, 조직은 무엇을 준비해야 하는가." },
      { title: "루프 엔지니어링과 그래프 엔지니어링", summary: "AI와 일일이 대화하지 않고 일을 끝까지 맡기는 두 가지 설계 방식, 그리고 언제 무엇을 고를지." },
      { title: "AI 시대의 개발, 정말 빨라졌다고 할 수 있을까?", summary: "코딩은 빨라졌는데 개발은 제자리인 이유와, 이를 절차로 푸는 AI-DLC·역할로 푸는 BMAD." },
      { title: "에이전틱 AI 보안: 통제 가능한 힘으로 만들기", summary: "에이전트가 누구의 이름으로, 어떤 도구를 어디까지 쓰고, 어디서 멈추며, 어떤 기록을 남겨야 하는가." },
    ],
  },

  teaching: [
    { date: "2024 하반기~", title: "삼성증권 신입사원 AI 강의 (매 기수)", detail: "2024년 하반기부터 4개 기수, 평균 32명 참여, 회당 90–120분" },
    { title: "사무지원직 대상 AI 교육" },
    { date: "2025~", title: "신임 승진자 대상 AI 세션", detail: "1개 기수 8명" },
    { title: "신입사원 37명 온보딩 공동 리드" },
  ],

  skills: [
    { label: "Core", items: ["Python - 상급", "SQL - 상급 (MySQL, Hive/Impala 튜닝)", "LangGraph / LangChain - 중급", "Docker - 중급", "Git - 중급", "Linux - 중급"] },
    {},
    {},
    {},
    { label: "기초", items: ["Spark", "Kubernetes", "Elasticsearch"] },
    { label: "AI 코딩", items: ["Claude Code", "Codex"] },
    { label: "언어", items: ["한국어 - 모국어", "영어 - 중급"] },
  ],

  projects: [
    {
      "title": "기업용 AI 플랫폼 검토",
      "subtitle": "업무 요구사항에 맞춰 기업용 AI 도구의 활용 가능성을 검토했습니다.",
      "role": "플랫폼 검증",
      "org": "삼성금융 AI센터"
    },
    {
      "title": "M365 Copilot 도입 파일럿",
      "subtitle": "증권 사용자 인터뷰를 주도하고, 스킬 재사용을 지원하며 온보딩 가이드를 작성했습니다. 검토 결과를 금융 관계사에 공유했습니다.",
      "role": "파일럿 및 도입 지원",
      "org": "삼성금융 AI센터"
    },
    {
      "title": "에이전트 스킬 허브",
      "subtitle": "공용 스킬 허브 구축을 주도하고 선정·검증 기준을 마련한 뒤, 플랫폼 운영 담당 팀에 인계했습니다.",
      "role": "구축 리드",
      "org": "삼성금융 AI센터"
    },
    {
      "title": "RAG 플랫폼 평가",
      "subtitle": "PoC를 공동으로 이끌며 RAG 프로토타입 구현과 평가를 맡았습니다. 경영진에게 결과와 권고안을 발표해 플랫폼 선택을 지원했습니다.",
      "role": "PoC 공동 리드",
      "org": "삼성금융 AI센터"
    },
    {
      title: "물어보험 (Ask-Insurance)",
      image: { alt: "쟁점 카드와 인용된 약관 발췌문이 보이는 물어보험 답변 화면" },
      caseStudy: {
        "deck": "궁금한 쟁점부터, 확인할 근거까지.",
        "overview": "보험 청구를 준비하는 더 명확한 출발점.",
        "decision": "판단에 앞서, 근거부터",
        "principle": "결론을 대신하지 않고, 확인해야 할 근거를 보여드립니다.",
        "experience": "질문에서 다음 확인 단계까지",
        "experienceIntro": "상황 입력부터 가상 가입 정보, 추가 질문, 근거가 연결된 답변까지 MVP의 실제 화면으로 살펴봅니다.",
        "behind": "답변 뒤의 설계와 구현",
        "behindIntro": "약관·분쟁 사례 검색과 개인정보 가드레일을 사용자 흐름에 연결했습니다. 기획과 개인정보 가드레일 구현을 중심으로 참여했습니다.",
        "results": "구현하고 평가한 범위",
        "resultNote": "가드레일 수치는 해당 평가 데이터에서 측정한 결과이며 운영 환경의 보장값이 아닙니다. 구현·구성요소 평가 결과로, 보험금 청구 성과 개선을 의미하지 않습니다.",
        "steps": [
          {
            "image": 0,
            "title": "일상의 언어로 상황을 설명합니다",
            "body": "청구를 준비하거나 거절 사유가 궁금할 때, 겪은 상황부터 입력합니다."
          },
          {
            "image": 1,
            "title": "가입 정보를 상담 맥락에 연결합니다",
            "body": "MVP에서는 가상의 가입 정보로 흐름을 시연합니다. 실제 마이데이터 연동은 구현하지 않았습니다."
          },
          {
            "image": 2,
            "title": "판단에 필요한 사실을 더 확인합니다",
            "body": "관련 약관과 분쟁 사례를 검토하는 데 필요한 정보가 부족하면 추가 질문으로 상황을 구체화합니다."
          },
          {
            "image": 4,
            "title": "설명과 근거를 함께 읽습니다",
            "body": "쟁점 카드에서 약관 발췌문과 원문으로 연결하고, 추가로 확인할 사실과 준비할 서류를 안내합니다."
          },
          {
            "image": 5,
            "title": "상황에 맞는 다음 확인을 안내합니다",
            "body": "화상 흉터 시나리오에서는 어떤 내용을 왜 확인해야 하는지 보여줍니다. 답변은 검토를 돕고, 지급 여부는 단정하지 않습니다."
          }
        ]
      },
      galleryNote: "MVP 시연 영상에서 캡처했습니다. 시연 계정과 인물은 가상 데이터입니다.",
      gallery: [
        { caption: "홈 - 청구 전이든 지급거절 후든 상황을 적어서 시작" },
        { caption: "가입 정보 - MVP 시연용 가상 보험 데이터" },
        { caption: "확인 질문 - 결과를 바꾸는 사실만 추가로 질문" },
        { caption: "작업 과정 - 근거 준비와 답변 전에 개인정보 보호가 먼저 적용" },
        { caption: "답변 - 쟁점 카드, 인용된 약관 발췌문, 원문 링크" },
        { caption: "화상 흉터 시나리오 - 확인할 점과 이유를 근거와 함께 안내" },
      ],
      figures: [
        { caption: "아키텍처: 마이데이터와 질의 이해 → 에이전틱 오케스트레이터(분쟁사례·약관 에이전트, 정보 충분성 판단, 확인 질문 루프) → 쟁점·체크리스트·근거 원문. 등장 인물은 가상 페르소나입니다." },
        { caption: "이용 흐름: 질병 발생 → 내 상황 입력 → 쟁점 진단 → 확인 질문 → 결과" },
      ],
      subtitle: "청구 전에 환자에게 거절 가능 쟁점을 알려주는 서비스",
      org: "2026 금융 AI Challenge · 금융보안원",
      roleTag: "기획 리드",
      role: "4인 팀 기획 리드 - 기획서 총괄 · 개인정보 가드레일 개발",
      summary: "환자의 상황을 본인이 가입한 약관, 과거 분쟁 사례와 대조해 보험사가 문제 삼을 만한 쟁점과 준비할 서류를 원문 근거와 함께 보여주는 에이전틱 RAG 서비스입니다.",
      problem: "2025년 금융민원 128,419건 중 보험이 49%였고, 그중 58.6%가 보험금을 주느냐, 얼마를 주느냐에 관한 것이었습니다. 소비자는 약관을 일상어로 읽고, 보험사는 질병코드·조항 정의·선례로 판단합니다.",
      approach: "사용자의 이야기를 구조화하고, 유사한 금감원 분쟁 사례와 가입 약관의 해당 조항을 찾고, 결과를 바꾸는 질문만 추가로 물은 뒤 쟁점·서류 체크리스트·원문 근거로 답합니다. 지급 여부는 단정하지 않습니다.",
      metrics: [{ label: "KCD 질병코드 구조화" }, { label: "개인정보 가드레일 이름 재현율" }, { label: "차단 대상 유출" }, { label: "문장당 가드레일 지연" }],
      links: [{ label: "시연 영상" }, { label: "MVP 바로가기" }, {}, {}],
      sections: [
        {
          heading: "내 역할: 기획",
          bullets: [
            "공모전 기획서를 초안부터 제출까지 맡고, MVP 기능명세서의 개인정보·민감정보 처리 파트 작성",
            "팀원 4명의 아이디어를 하나로 좁히는 데 참여: 의료·법률 지식이 없는 환자가 청구 전후에 겪는, 소비자와 보험사 간 약관 해석의 간극",
            "기획서의 모든 수치를 금감원 원문 표와 대조해 검증 - 금융민원 중 보험 49%, 그중 지급 판단 58.6% - 맞지 않는 수치는 수정",
            "기존 서비스 대비 차별성 주장을 비교표 셀 단위로 검증하고, 비교에서 빠진 직접 경쟁 서비스를 찾아냄",
            "심사위원 관점에서 기획서·기능명세서를 검토하고 v4.7부터 v5.2까지 개정해 제출",
            "시연 페르소나 1(모야모야병, CI보험) 정의, 마이데이터 기반 상담 흐름 설계",
          ],
        },
        {
          heading: "개발도 맡은 부분: 개인정보 가드레일",
          bullets: [
            "고유식별정보는 저장·모델 전달 전에 차단하고, 이름·전화번호·이메일은 자리표시자로 바꿔 상담이 이어지게 함",
            "개인정보 탐지기(Presidio vs. OPF)를 비교하고, 한국어 이름 탐지에 KoELECTRA-small + spaCy 토큰화 조합을 채택",
            "평가: 이름 재현율 178/200 (89.0%), 정상 보험 질문 오탐 0/40, 라벨 재현율 21/21, 차단 대상 유출 0건, 문장당 7.6ms",
          ],
        },
        {
          heading: "답을 만드는 방식",
          bullets: [
            "LangGraph 오케스트레이터가 질의 이해, LLM-as-a-Judge 재순위화, 약관 분석, 쟁점 진단, 정보 충분성 검증, 행동 안내로 단계를 나눔",
            "Milvus에서 벡터·키워드 검색 결과를 RRF로 합치고, 후보 10개를 재순위화해 5개로 좁힘",
            "Corrective RAG 방식의 충분성 검증으로 재검색·추가 질문·답변 중 경로를 선택 (재검색 최대 2회, 회차당 질문 최대 3개)",
            "모델은 발췌문 ID만 반환하고, 서버가 원문과 대조해 확인되지 않은 인용은 제거",
          ],
        },
        {
          heading: "데이터",
          bullets: [
            "KCD: 22개 대분류를 너비 우선 탐색으로 수집해 질병코드 18,090개, 표제어 43,948개로 구조화 - 일상 병명을 사례·약관의 의학 용어와 연결",
            "분쟁 사례: 금감원 분쟁조정사례집(Qwen2.5-VL OCR), 분쟁조정결정례(HWP), 법원 판례를 사실관계·주장·판단·결론으로 분리",
            "약관: 보험사 약관을 표를 보존한 조문 단위로 파싱, 분쟁조정사례 216건을 검토해 반복되는 의료 쟁점 도출",
          ],
        },
      ],
    },
    {
      galleryNote: "모든 화면은 샘플 데이터입니다.",
      image: { alt: "샘플 프로필이 보이는 orbit 동문 디렉터리 화면" },
      gallery: [
        { caption: "My Profile - LinkedIn에서 가져오고 기술·관심사 추가" },
        { caption: "Directory - 역할·기술·미션으로 동문 검색과 필터" },
        { caption: "Profile Detail - 연락 전에 경력과 관심사 확인" },
        { caption: "Activity Feed - 직무 변경, 새 기술, 프로젝트 소식" },
        { caption: "관계 시각화 (준비 중)" },
        { caption: "Synergy Simulator (준비 중)" },
      ],
      subtitle: "목적 기반으로 연결되는 TechCamp 동문 네트워킹 플랫폼",
      org: "TechCamp Korea 2026 · 주한미국대사관",
      roleTag: "기획 · 개발",
      role: "기획 · 개발 - 제품 범위, 사용자 흐름, LinkedIn 동기화, 활동 피드, 관리자 기능, 배포",
      summary: "역할·기술·미션으로 동문을 찾고, 지금 무엇을 하는지 확인한 뒤 연결을 시작합니다. LinkedIn 동기화로 최신 상태가 유지되는 폐쇄형 디렉터리입니다.",
      problem: "행사가 끝나면 대부분의 인연은 사라집니다. 소속과 역할은 바뀌고, 프로필은 금방 낡고, 지금 하려는 일에 맞는 동문 한 명을 찾기가 어렵습니다.",
      approach: "모든 프로필을 역할·기술·관심사로 검색할 수 있게 하고, LinkedIn으로 최신화하고, 경력·현재 맥락·협업 가능 여부까지 보여줘 이유 있는 연결을 시작하게 했습니다.",
      metrics: [{ label: "핵심 기능 운영 중" }, { label: "단계 온보딩" }, { label: "커밋 반영" }],
      links: [{ label: "서비스 바로가기" }, {}],
      sections: [
        {
          heading: "주요 기능",
          bullets: [
            "My Profile: LinkedIn URL로 기본 정보를 가져오고 기술·관심사·협업 가능 여부를 입력",
            "Directory: 키워드 검색과 역할·기술·미션 필터로 동문 탐색",
            "Profile Detail: 연락 전에 상대의 경력과 관심사를 확인하고 이메일·Instagram으로 연결",
            "Activity Feed: 동문의 직무 변경, 새 기술, 프로젝트 소식을 한 타임라인에서 확인",
            "온보딩: 가입 → 승인 확인 → LinkedIn 연동 → 프로필 완성 → 목적 기반 탐색",
          ],
        },
        {
          heading: "내 역할: 기획",
          bullets: [
            "팀과 함께 문제 정의: 행사 후 프로필이 낡고 목적으로 검색할 방법이 없어 인연이 흩어진다",
            "탐색 → 확인 → 연결의 핵심 흐름과 기능 범위 설계: 지금은 My Profile·Directory·Profile Detail·Activity Feed, 다음은 관계 시각화·Synergy Simulator",
            "데이터가 계속 최신으로 유지되도록 온보딩 설계: 가입 → 승인 → LinkedIn 연동 → 프로필 완성 → 목적 기반 탐색",
          ],
        },
        {
          heading: "내 역할: 개발",
          bullets: [
            "LinkedIn 프로필 스크래퍼와 DB 연동, 회원 프로필을 최신으로 유지하는 동기화 API",
            "활동 피드: 백엔드 스크래핑과 피드 API, 프론트엔드 연결",
            "관리자 허용 목록: CSV 업로드·내보내기, 인라인 편집",
            "프로필 편집의 아바타 업로드, 가입 시 입력한 LinkedIn URL이 저장되지 않던 문제 수정",
            "nginx·certbot을 포함한 운영 Docker Compose 배포",
          ],
        },
        {
          heading: "다음 단계",
          bullets: [
            "누가 누구와 연결돼 있는지 보여주는 관계 시각화",
            "Synergy Simulator: 동문 2~4명을 고르면 시너지 점수와 프로젝트 아이디어 제안",
          ],
        },
      ],
    },
    {
      "title": "금융 LLM 데이터 및 평가",
      "subtitle": "데이터 수급과 인수를 전담하고 문서 품질 기준을 마련했으며, 금융 지식 평가를 설계·구현하고 수행했습니다.",
      "role": "데이터 수급·검수 및 평가 담당",
      "org": "삼성금융 AI센터"
    },
    {
      "title": "사내 LLM QA 서비스",
      "subtitle": "임직원이 사내 문서에서 답을 찾을 수 있도록 RAG 서비스를 공동 구축하고 운영했습니다.",
      "role": "공동 구축 및 운영",
      "org": "삼성증권"
    },
    {
      "title": "데이터 플랫폼 운영",
      "subtitle": "데이터 파이프라인을 운영하고 쿼리 성능을 개선했으며 실시간 서비스의 운영을 검증했습니다.",
      "role": "데이터 엔지니어",
      "org": "삼성증권"
    },
  ],

  ui: {
    nav: { home: "홈", about: "소개", experience: "경력", projects: "프로젝트", contact: "연락처" },
    chrome: {
      brandTag: "AI 엔지니어 · 서울",
      theme: "색상 테마 전환",
      lang: "EN",
      langLabel: "영어로 보기",
      menu: "메뉴",
      top: "맨 위로",
      connect: "Let’s Connect",
      footer: "AI 엔지니어 포지션 제안도, 가벼운 인사도 반갑습니다.",
      based: "서울",
      resume: "이력서 PDF",
      work: "업무",
      side: "사이드 프로젝트",
      ongoing: "진행 중",
    },
    titles: {
      home: "문예진 - AI 엔지니어",
      about: "소개 - 문예진",
      experience: "경력 - 문예진",
      projects: "프로젝트 - 문예진",
      contact: "연락처 - 문예진",
      404: "페이지 없음 - 문예진",
    },
    home: {
      intro: "안녕하세요, <a href=\"experience.html\">삼성금융 AI센터</a>의 AI 엔지니어 문예진입니다. 금융 업무의 요구를 데이터와 AI 구현·평가로 연결합니다.",
      sub: "AI 플랫폼 PoC 공동 리드 · <a href=\"experience.html\">삼성증권</a>에서 파견 근무 중",
      photoAlt: "문예진 사진",
      workTitle: "대표 작업",
      readCase: "자세히 보기",
      allProjects: "프로젝트 전체 보기",
      alsoTitle: "글쓰기 · 강의 · 커뮤니티",
      alsoLede: "만드는 일 말고 하는 일들.",
      now: "현재", nowV: "AI 엔지니어 · PoC 공동 리드, 삼성금융 AI센터",
    },
    about: {
      eyebrow: "소개",
      h1: "데이터 엔지니어로 시작해, 지금은 AI 엔지니어.",
      p1: "삼성증권에서 분석가들과 운영 중인 LLM 서비스가 의존하는 파이프라인과 플랫폼을 맡으며 일을 시작했습니다. 그 경험이 지금 AI를 다루는 방식을 만들었습니다. 어려운 문제는 대부분 모델이 아니라 데이터, 평가, 운영 환경에 있다는 것입니다.",
      p2: "2025년부터는 삼성생명에 있는 삼성금융 AI센터에 파견되어 생명·화재·카드·증권을 함께 봅니다. LLM 학습·평가 데이터를 만들고, 플랫폼 결정으로 이어지는 아키텍처 PoC를 진행하고, AI 에이전트용 검증 스킬 허브 같은 공용 자산을 만듭니다.",
      p3: "회사 밖에서는 작은 팀과 함께 만듭니다. TechCamp Korea 2026의 폐쇄형 동문 네트워크, 2026 금융 AI Challenge의 보험 청구 도우미가 그 예입니다. 가르치는 일도 합니다. 신입사원 AI 강의를 하고, 대학 시절에는 BOAZ 회장으로 매주 데이터 엔지니어링 세션을 열었습니다.",
      p4: "일을 떠나면 여행으로 충전합니다. 어디든 카메라를 들고 가고, 근처에 바다가 있으면 들어갑니다.",
      photoAlt: "문예진 사진",
      caption: "문예진 · Jin Y. Moon · 서울",
      how: "일하는 방식", howH: "자꾸 돌아가게 되는 세 가지.",
      skills: "스킬", skillsH: "튜토리얼이 아니라 실제 운영에서 쓰는 도구들.",
      education: "학력",
      certifications: "자격증",
      leadership: "리더십",
      offClock: "일 밖의 나",
      resumeBtn: "이력서",
      prev: "이전 사진",
      next: "다음 사진",
      aiTitle: "AI가 본 나",
      aiLede: "Claude와 ChatGPT에게 그동안의 대화를 바탕으로 저를 묘사해 달라고 했습니다. 한쪽은 가을의 남색 올빼미를, 다른 쪽은 봄의 노란 여우를 떠올렸습니다.",
      strength: "장점",
      watch: "조심할 점",
      wordsLabel: "두 AI가 남긴 세 단어",
      words: ["꾸준히,", "즐겨,", "믿어."],
      aiClose: "둘 다 완벽주의를 짚었습니다. 그래서 요즘은 물속에서 여유를 연습합니다.",
    },
    experience: {
      eyebrow: "경력",
      h1: "금융 데이터와 AI, 4년.",
      lede: "2023년부터 삼성증권 소속이고, 2025년부터 그룹의 삼성금융 AI센터에 파견되어 일하고 있습니다. 소속은 그대로, 범위는 한 회사의 파이프라인에서 네 관계사의 AI 플랫폼으로 넓어졌습니다.",
      writing: "글쓰기",
      teaching: "강의 · 교육",
      teachingH: "만든 것을 사람들이 실제로 쓰게 하는 일.",
    },
    projects: {
      eyebrow: "프로젝트",
      h1: "제가 만든 것들.",
      lede: "AI센터와 삼성증권에서 한 업무, 그리고 회사 밖에서 팀으로 만든 프로젝트입니다. 사내 프로젝트는 공개 가능한 수준까지만 적었습니다.",
      all: "전체", work: "업무", side: "사이드 프로젝트",
      filterLabel: "프로젝트 필터",
    },
    project: {
      crumbs: "프로젝트",
      context: "소속", period: "기간", role: "역할", links: "링크",
      internal: "사내 프로젝트 - 요청 시 설명",
      private: "비공개",
      problem: "문제", approach: "접근", stack: "스택", flow: "한눈에 보기", demo: "시연 영상", screens: "화면", sample: "모든 화면은 샘플 데이터입니다.",
      prev: "이전", next: "다음",
      notFound: "프로젝트를 찾을 수 없습니다.", back: "전체 프로젝트로 →",
    },
    techflow: {
      note: "본문은 비밀번호로 보호되어 있습니다.",
      protectedText: "보호된 콘텐츠입니다. 열람하려면 비밀번호를 입력해 주세요.",
      label: "비밀번호",
      unlock: "확인",
      unlocking: "여는 중…",
      wrong: "비밀번호가 맞지 않습니다. 다시 입력해 주세요.",
      ask: "비밀번호가 없으신가요? <a href=\"{mail}\">열람 요청하기</a>",
      back: "글쓰기",
      error: "이 호를 불러오지 못했습니다. 다시 시도해 주세요.",
      unsupported: "이 브라우저에서는 열 수 없습니다. 최신 Chrome, Safari, Edge, Firefox에서 열어 주세요.",
      soon: "아직 게시되지 않은 호입니다.",
      newTab: "새 탭에서 열기",
      lock: "잠그기",
      older: "이전 호",
      newer: "다음 호",
    },
    notFound: { h1: "없는 페이지입니다.", back: "홈으로 →" },
  },
};

// Deep merge: objects by key, arrays by index. `over` wins on scalars.
function mergeDeep(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    // Translated prose is complete, while object arrays can contain partial overrides.
    if (over.every((item) => typeof item === "string")) return over;
    return over.map((item, i) => mergeDeep(base[i], item));
  }
  if (base && typeof base === "object" && over && typeof over === "object") {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = mergeDeep(base[k], over[k]);
    return out;
  }
  return over;
}

// Public editorial project: issue metadata is public; full files live outside Git.
const writingProject = {
  id: "atechflow", no: "P-WRITING", tint: "lilac", visual: "writing", category: "work",
  title: "A.TechFlow", subtitle: "AI technology, explained for colleagues and leaders",
  period: "2026.06 –", org: "Samsung Finance AI Center", featured: true,
  role: "Co-planning, editing and writing in a team of three", links: [], stack: [], metrics: [], sections: []
};
en.projects.push(writingProject);
ko.projects.push({ ...writingProject, subtitle: "동료와 리더를 위한 AI 기술 뉴스레터", role: "3인 팀에서 공동 기획·편집·집필" });

window.SITE_I18N = { en, ko: mergeDeep(en, ko) };
