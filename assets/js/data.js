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
          "year": "2025–2026",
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
      { no: "#14", preview: "assets/img/tf-preview-14.jpg", date: "2026.10", title: "When handing work to AI gets easy, what changes?", summary: "Personal AI agents now carry tasks through to orders and contract changes - what that means for the people who delegate and the companies that receive their agents' requests.", detail: "A wave of personal AI agents - Muse, Grok Bot, Dots and Claude Duet - arrived in 2026, letting people hand off real work such as orders, insurance switches and supplier outreach without running servers or apps themselves. Drawing on public user reports, the issue traces how far these agents carry a task and where people still step in, and why, once the work environment and memory move into the service, users need to be able to inspect and delete memory and know which actions require approval. It then follows what happens when customers' requests start arriving through agents: companies are splitting between blocking them, opening a limited scope, or connecting through shared rules such as the draft Personal Agent Protocol. It closes with three questions for organisations receiving those requests: which channel handles them, how to verify both the agent and the customer behind it, and what scope of access to open." },
      { no: "#13", preview: "assets/img/tf-preview-13.jpg", date: "2026.09", title: "How far has AI come, and what can we call intelligence?", summary: "After the AGI claims: how the bar for intelligence is shifting, and what organisations should prepare for.", detail: "Starting from the claim that 'AGI has arrived' after GPT-6 Astra's release in September, the issue traces how the bar for intelligence has kept moving - from conversation, to adapting across environments, to economic output, to how efficiently a system learns unfamiliar problems. Using research that applies the human CHC intelligence framework, it shows AI as 'jagged': superhuman in some areas and empty in others. It then splits Astra's results into answering fixed questions, adapting to new environments, and continual learning from experience, separating what has been shown from what is still unverified. After looking at AI's growing role in research automation, drug design and computer use, it concludes that what matters now is connecting that capability to human questions, verification and accountability, at a pace society can absorb." },
      { no: "#12", preview: "assets/img/tf-preview-12.jpg", date: "2026.08", title: "Loop engineering and graph engineering", summary: "Two ways to hand AI a whole task instead of steering it turn by turn - and when to use which.", detail: "Because AI still answers probabilistically, people end up babysitting it with 'try again'. This issue looks at how to hand over a task once and let it run to completion. It frames delegation as five layers - Prompt, Context, Harness, Loop, Graph - and compares two of them on the same task: loop engineering, where the AI checks its output against a definition of done and retries only when it falls short, and graph engineering, where research, writing and review are split into roles with clear hand-offs and a defined place to return to on failure. It maps work types to the simplest layer that fits, and lists what to settle before business use as loops and graphs multiply cost, permissions and the need for monitoring - expand only as far as the task needs." },
      { no: "#11", preview: "assets/img/tf-preview-11.jpg", date: "2026.07", title: "Has development really got faster with AI?", summary: "Why coding sped up but delivery didn’t, and how AI-DLC (process) and BMAD (roles) close the gap.", detail: "AI writes code much faster, so why haven't company project schedules moved? The issue argues that coding is only a small part of development - the rest is aligning requirements, design and verification - and that when context is missing, AI fills the gaps with guesses. It presents two responses: AWS's AI-DLC, which settles intent first and requires explicit human approval at every stage, and BMAD, which recreates an agile team of analyst, PM, UX, architect, developer and QA agents. The conclusion is that the human role shifts to providing context, verifying and deciding, and that a team's standards and know-how should be written down as rules (a harness) the AI can follow. An appendix covers recent frontier and open-weight model releases." },
      { no: "#10", preview: "assets/img/tf-preview-10.jpg", date: "2026.06", title: "Agentic AI security: making it a power we can control", summary: "Whose identity an agent acts under, which tools it may use, where it must stop, and what record it leaves.", detail: "Now that agents use real accounts and tools to change systems, the issue moves the security question from 'how smart is the agent?' to 'whose name does it act under, which tools can it use and how far, does it stop before risky actions, and does it leave a record?' It treats agents as actors with permissions, introduces OWASP's agentic risk categories, and sets one principle: an agent can never exceed the user's own permissions - open only what is needed, revoke it afterwards, and put risky actions behind human approval. It then shows how to apply this through 'Know Your Agent', linking agent identities to existing IAM, API gateways and audit logs, and a security harness that turns those rules into per-task instructions, illustrated with a customer-service agent, a four-step starter roadmap and a checklist." },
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
      id: "moa",
      no: "P-13",
      tint: "sky",
      category: "work",
      featured: true,
      ongoing: true,
      period: "2026",
      org: "Samsung Finance AI Center",
      title: "Moa - AX Sandbox Portal",
      subtitle: "A self-service portal where employees upload apps and dashboards they built with AI, get them checked, and share them inside the company",
      role: "Planning, requirements and functional specs, clickable prototype, serving and access design, AWS platform design proposal. Final AWS structure set with the backend owner; environment built by a vendor",
      summary:
        "Employees across the affiliates now build small apps and dashboards with AI coding tools, but have no sanctioned place to run or share them. Moa (Korean for 'gather') lets them upload a build, have it checked automatically and share it by internal link with an access scope and an expiry date, while admins can see what is running and what can be cleaned up.",
      problem:
        "AI-built dashboards were already in use - opened from personal PCs or passed around as HTML files - with no owner, no security check and no visibility. Each affiliate handled it differently, mostly by tolerating it quietly or blocking it outright.",
      approach:
        "Make uploading easier than the workaround, and put every upload through the same path: automatic checks before deploy, access scope and expiry by default, and admin views for deploy history, usage and idle apps.",
      metrics: [],
      stack: ["Requirements & functional specs", "Prototyping", "TypeScript", "Vite", "AWS architecture design"],
      links: [],
      sections: [
        {
          heading: "My role",
          bullets: [
            "Owned planning, the requirements and functional specs, the clickable prototype, the serving and access design and the AWS platform design proposal. The backend owner sets the final AWS structure and a vendor builds the environment.",
          ],
        },
        {
          heading: "What I did",
          bullets: [
            "Wrote the requirements and split them into a plan, a requirements definition, an architecture document and a build-scope list, with step-by-step functional specs for every flow that changes state - deploy, rollback, access requests, expiry and ownership transfer",
            "Built a clickable prototype: a dashboard, upload with access scope and expiry, in-browser preview and editing, and admin views for deploy history, usage and access logs; demoed it to center leadership",
            "Designed how uploaded apps are served and isolated from each other, and how access is checked on every request",
            "Wrote the AWS platform design proposal: an architecture diagram, artifact types, the automated flow from upload to provisioning, update and reclaim on expiry, isolation, size tiers and cost estimates - including serving static pages from shared storage so only apps that run code get their own network and server",
            "Shared how Securities and Fire employees were already building and distributing AI-made dashboards, which shaped the scope",
          ],
        },
        {
          heading: "Status",
          bullets: [
            "Leadership chose Microsoft's Copilot Managed Runtime for apps on the internal network; Moa continues as the pilot for the external network, with backend integration planned next",
            "The portal's admin and monitoring design is the reference for judging what Managed Runtime's management features cover",
          ],
        },
      ],
    },
    {
      id: "fabrix-poc",
      no: "P-01",
      tint: "rose",
      category: "work",
      featured: true,
      period: "2026",
      org: "Samsung Finance AI Center",
      title: "FabriX 1.7.1 Hands-on Evaluation",
      subtitle: "Tested FabriX 1.7.1, Samsung SDS's enterprise generative AI platform, on the financial internal network and compared its capabilities with GenOS.",
      role: "Hands-on testing and GenOS comparison",
      deck: "Assessing practical use within the financial internal business network",
      preview: "assets/img/fabrix-preview",
    },
    {
      id: "m365-adoption",
      no: "P-02",
      tint: "mint",
      category: "work",
      featured: true,
      visual: "image",
      period: "2026",
      org: "Samsung Finance AI Center",
      title: "M365 Copilot Pilot",
      subtitle: "Securities user research, a skill-sharing workflow and Work IQ onboarding guides for a four-affiliate pilot",
      role: "Securities interviews, feature tests, skill workflow and Work IQ guides",
      summary:
        "Samsung Life, Fire, Card and Securities piloted Microsoft 365 Copilot together. I ran the user research for Securities, set up a way to share reusable Copilot skills inside the existing M365 environment, and wrote onboarding guides for Work IQ - the layer that lets Copilot find employees' documents and context.",
      problem:
        "Rolling Copilot out across financial companies meant more than checking features. Document policies, security rules and everyday work habits all affected whether it was useful. The most common complaint was simple: Copilot could not find documents people had just saved.",
      approach:
        "Combine interviews with hands-on tests, then turn what we learned into guides people could follow without admin rights. For the missing-document problem, I built test cases on a pilot tenant to see when and why new files became searchable.",
      image: { src: "assets/img/workiq-setup-guide.jpg", alt: "Work IQ setup guide: four steps with a progress checklist" },
      galleryTitle: "Key output: Work IQ onboarding guide",
      galleryNote: "Pages from the guides I wrote during the pilot (in Korean). Screenshots of the tenant itself are left out.",
      gallery: [
        { src: "assets/img/workiq-setup-guide.jpg", caption: "Setup guide - four steps and a progress checklist" },
        { src: "assets/img/workiq-setup-step.jpg", caption: "Each item: how long it takes to apply, how to do it, how to check it worked" },
        { src: "assets/img/workiq-architecture.jpg", caption: "Concept guide - how Work IQ is layered" },
        { src: "assets/img/workiq-lead-times.jpg", caption: "Reference - how long each kind of change takes to show up" },
        { src: "assets/img/workiq-poc-results.jpg", caption: "Reference - the test results behind the guide" },
      ],
      metrics: [
        { value: "4", label: "affiliates in the pilot" },
        { value: "3", label: "Work IQ guides: concept, setup, reference" },
        { value: "~30 min", label: "first-time setup, no admin rights needed" },
      ],
      stack: ["M365 Copilot", "Work IQ", "SharePoint", "OneDrive", "OneNote"],
      links: [],
      sections: [
        {
          heading: "My role",
          bullets: [
            "Owned the Securities user interviews, feature tests, the skill-sharing workflow and the Work IQ guides. A colleague ran the cross-affiliate council where findings were shared.",
          ],
        },
        {
          heading: "What I did",
          bullets: [
            "Interviewed Securities employees about use cases, document import/export policies, performance and operating needs",
            "Adapted a skill-creation template for internal use and set up a flow to store skills in SharePoint and reuse them by @-mentioning the file in Copilot chat",
            "Tested when new or edited files became searchable, and in a constructed case found that missing effective dates let answers mix document revisions",
            "Turned the results into three guides: what Work IQ is, how to set it up, and how long each kind of change takes to appear",
          ],
        },
        {
          heading: "Outcome",
          bullets: [
            "Interview findings, skill guidance and the Work IQ guides were shared with all four affiliates through the council",
            "Test results describe one pilot tenant over a fixed period, not official Microsoft timings",
          ],
        },
      ],
    },
    {
      id: "skill-hub",
      no: "P-04",
      tint: "lilac",
      category: "work",
      featured: true,
      visual: "image",
      period: "2026",
      org: "Samsung Finance AI Center",
      title: "Agent Skill Hub",
      subtitle: "A vetted library of AI agent skills, with an automated security and quality check before anything is shared",
      role: "Project lead - selection criteria, catalog, validation service, web UI and CI; recommender built by a colleague",
      summary:
        "Agent skills are instruction packages (SKILL.md) that coding agents such as Claude Code load to do a task. I proposed and built a shared hub for the team: pick useful public skills, check them for security and quality, improve the ones that fall short, and let people install them in one step.",
      problem:
        "Hundreds of public skills were available, but using them without review risked prompt injection, data leaks and uneven quality. The team needed shared criteria and a tool to apply them before a skill reached anyone's machine.",
      approach:
        "Define selection criteria first, then build a validation service that runs the same checks on every submission, upgrades failing skills instead of discarding them, and publishes approved skills through the team's GitLab.",
      image: { src: "assets/img/skillhub-browse.jpg", alt: "Skill library with category filters" },
      galleryNote: "Captured from a local offline build of the web UI; the AI-review stage is not shown.",
      gallery: [
        { src: "assets/img/skillhub-browse.jpg", caption: "Skill library - the active catalog by category" },
        { src: "assets/img/skillhub-detail.jpg", caption: "Skill detail - version, validation status and the skill itself" },
        { src: "assets/img/skillhub-validate.jpg", caption: "Upload & validate - static security analysis and a quality score on a weak sample skill" },
      ],
      metrics: [
        { value: "~40", label: "skills shortlisted from about 700 public ones" },
        { value: "3", label: "validation stages: security, quality score, AI review" },
        { value: "Over half", label: "of submissions passed, including after auto-upgrade" },
      ],
      stack: ["FastMCP", "FastAPI", "React", "GitLab API", "Claude Code plugins", "Docker Compose"],
      links: [],
      sections: [
        {
          heading: "What I did",
          bullets: [
            "Scored public skills on job relevance, finance fit, security, source credibility and overlap, then reviewed the shortlist by hand",
            "Built an MCP validation server: static security analysis, a 100-point quality score and an AI review by several models, run in parallel",
            "Skills that failed were upgraded automatically and checked again rather than dropped",
            "Approved skills open a GitLab merge request and are published as Claude Code plugins by CI, so people install them in one command",
          ],
        },
        {
          heading: "Outcome",
          bullets: [
            "Handed the hub and its review process to the team that runs the platform",
            "User feedback has not been collected yet, so productivity impact is not measured",
          ],
        },
      ],
    },
    {
      id: "agent-architecture-poc",
      no: "P-05",
      tint: "periwinkle",
      category: "work",
      featured: true,
      period: "2026",
      org: "Samsung Finance AI Center",
      title: "Cloud Agent Architecture PoC",
      subtitle: "Where to run RAG agents once the data lives on Databricks: Databricks vs. Azure AI Foundry",
      role: "PoC co-lead - RAG prototypes, evaluation data and code, final report",
      summary:
        "The group had already chosen AWS Databricks as its data platform. The open question was where AI agents should run on top of it. I built the same RAG agent on Databricks and on Azure AI Foundry, evaluated both on one test set, and presented the trade-offs to executives.",
      problem:
        "Running agents in Azure AI Foundry while the data stays in AWS Databricks might work technically, but it could double storage, add cross-cloud costs and split operations across two clouds. Leadership needed evidence, not vendor claims, within a short PoC window.",
      approach:
        "Keep the conditions fixed - same documents, same questions, same metrics - and compare three designs: Databricks only, Foundry only with shared data, and Foundry calling agents hosted in Databricks.",
      metrics: [
        { value: "3", label: "architectures reviewed" },
        { value: "2", label: "RAG agents built and evaluated on one test set" },
      ],
      stack: ["Databricks", "Mosaic AI Agent Framework", "Azure AI Foundry", "Azure AI Search", "GPT-4.1"],
      links: [],
      sections: [
        {
          heading: "What I did",
          bullets: [
            "Built RAG agents on Databricks and on Azure AI Foundry and compared retrieval and answer quality on a golden dataset from Korea Life Insurance Association data and case law",
            "Compared setup effort, tracing, evaluation, cost monitoring and access control",
            "The cross-platform design could not be connected because of authentication, so I assessed it as a cost, latency and operations risk analysis",
          ],
        },
        {
          heading: "Outcome",
          bullets: [
            "Connecting Foundry agents to Databricks data was feasible, but required embeddings and indexes in both clouds, cross-cloud data transfer and a resync pipeline",
            "The final report separated technical feasibility from the cost and operational burden of adopting it, and informed the platform decision",
          ],
        },
      ],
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
      id: "llm-training-evaluation",
      no: "P-10",
      tint: "peach",
      category: "work",
      period: "2025",
      org: "Samsung Finance AI Center",
      title: "Financial LLM Data and Evaluation",
      subtitle: "Training data that covers real financial work, and an evaluation that tests it",
      role: "Owner of data sourcing and acceptance; designed, built and ran the evaluation",
      summary:
        "For a finance-specialised LLM, I owned the training data from planning to final acceptance and rebuilt the evaluation so scores showed what the model knew about the four affiliates' actual work.",
      problem:
        "A large corpus did not guarantee coverage of life insurance, general insurance, card and securities work, and generic finance benchmarks could not show which business knowledge the model had.",
      approach:
        "Start from how the affiliates are organised, choose sources that cover each line of work, set quality rules that keep tables and explanations intact, and test the model area by area.",
      metrics: [
        { value: "500+", label: "finance books in the final delivery" },
        { value: "4", label: "affiliates' work mapped to sources" },
        { value: "10+", label: "evaluation areas" },
      ],
      stack: ["Python", "Data curation", "Quality assurance", "LLM evaluation"],
      links: [],
      sections: [
        {
          heading: "My role",
          bullets: [
            "Sole owner of volume planning, book selection, quality rules, vendor coordination and final acceptance. An external vendor processed the books; a separate team trained the model.",
          ],
        },
        {
          heading: "What I did",
          bullets: [
            "Mapped the affiliates' shared and sector-specific work - compliance, asset management, risk, insurance contracts, claims - to book selection, and filled coverage gaps",
            "Set processing rules for tables, formulas and images with the vendor; found cases where tables were flattened into images or explanations lost their context, and had them fixed and re-inspected",
            "Redesigned the evaluation into areas from economics and accounting to claims handling, wrote the evaluation code and compared the model before and after training and against external models",
          ],
        },
        {
          heading: "Outcome",
          bullets: [
            "Delivered the accepted corpus, selection and quality specifications, an evaluation framework and its code",
          ],
        },
      ],
    },
    {
      id: "llm-qa-service",
      no: "P-11",
      tint: "sky",
      category: "work",
      period: "2024",
      org: "Samsung Securities",
      title: "Internal LLM QA Service",
      subtitle: "A RAG chatbot over internal regulations, manuals and benefits documents",
      role: "Co-built and operated",
      summary:
        "An in-house question-answering service that let Samsung Securities employees ask about internal rules and manuals in plain language, with translation and summarisation built in.",
      problem: "Answers employees needed were buried in long regulations, manuals and benefits documents.",
      approach: "Retrieval-augmented generation over those documents, plus Korean-English translation and document summaries.",
      metrics: [
        { value: "130+", label: "users" },
        { value: "300+", label: "requests per day" },
      ],
      stack: ["LLM", "RAG", "Python"],
      links: [],
      sections: [
        {
          heading: "What I did",
          bullets: [
            "Co-built the service and operated it for employees",
            "Covered RAG over regulations, manuals and benefits documents, plus translation and summarisation",
          ],
        },
      ],
    },
    {
      id: "data-platform",
      no: "P-12",
      tint: "sage",
      category: "work",
      period: "2023 – 2024",
      org: "Samsung Securities",
      title: "Data Platform Operations",
      subtitle: "The pipelines and analytics platforms behind Samsung Securities' internal data",
      role: "Data engineer",
      summary:
        "Ran the batch pipelines and analytics platforms that analysts and an internal LLM service depended on, and checked a real-time service before it went live.",
      problem: "Analysts and services needed data to arrive on time and queries to stay fast.",
      approach: "Own the pipelines day to day, tune the slowest queries, and keep analysis environments consistent.",
      metrics: [{ value: "10→42%", label: "stemmer accuracy after a finance dictionary (intern project)" }],
      stack: ["Hadoop", "Hive", "Impala", "Kafka", "NiFi", "Cloudera CDSW", "Docker"],
      links: [],
      sections: [
        {
          heading: "What I did",
          bullets: [
            "Operated DW-to-Hadoop batch pipelines with daily monitoring",
            "Tuned Hive/Impala partitioning to speed up queries and cut resource use",
            "Managed Cloudera CDSW, NiFi and Kafka, and standardised analysis environments with Docker images",
            "Ran production validation for a real-time top-traded stocks ranking service",
            "As an intern, automated DB anomaly reports and built a finance word dictionary for the stemmer",
          ],
        },
      ],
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
    sub: "Building and evaluating AI platforms for four financial affiliates · On secondment from <a href=\"experience.html\">Samsung Securities</a>",
    photoAlt: "Portrait of Jin Y. Moon",
    workTitle: "Selected work",
    readCase: "Read case study",
    allProjects: "See all projects",
    alsoTitle: "Writing, teaching & community",
    alsoLede: "Things I do besides building.",
    now: "Now", nowV: "AI Engineer, Samsung Finance AI Center",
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
    skills: "Skills", skillsH: "Tools I work with, from production to side projects.",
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
          "year": "2025–2026",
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
      { title: "AI에게 일을 맡기기 쉬워지면 무엇이 달라질까", summary: "내 일을 이어받는 개인 AI 에이전트, 맡기는 사람과 그 요청을 받는 기업에 생기는 변화.", detail: "2026년 Muse, Grok Bot, Dots, Claude Duet 같은 개인 AI 에이전트가 잇따라 나오면서, 서버나 앱을 직접 운영하지 않아도 주문, 보험 변경, 거래처 연락 같은 실제 업무를 맡길 수 있게 됐습니다. 이번 호는 공개된 사용기를 바탕으로 에이전트가 어디까지 일을 이어받고 어디서 사람이 관여하는지 살펴보고, 실행 환경과 메모리가 서비스 쪽으로 옮겨 가면서 메모리를 확인·삭제할 수 있는지와 어떤 행동에 승인이 필요한지를 살펴야 하는 이유를 짚습니다. 이어 고객의 요청이 에이전트를 거쳐 들어올 때 기업의 대응이 차단, 범위를 나눈 제한, 연결로 갈리는 모습과 Personal Agent Protocol 초안 같은 공통 규칙 논의를 정리합니다. 끝으로 요청을 받는 조직이 미리 정해야 할 세 가지, 즉 응대 경로, 에이전트와 그 뒤 고객의 신원 확인, 열어 둘 허용 범위를 제시합니다." },
      { title: "AI는 어디까지 왔고, 무엇을 지능이라 부를 수 있을까", summary: "AGI 선언 이후 지능의 기준은 어떻게 바뀌고 있고, 조직은 무엇을 준비해야 하는가.", detail: "9월 GPT-6 Astra 공개 뒤 나온 “AGI가 도래했다”는 선언에서 출발해, 지능의 기준이 대화 능력에서 다양한 환경에서의 목표 달성, 경제적 성과, 낯선 문제의 학습 효율로 계속 옮겨 온 과정을 정리합니다. 인간 지능검사 체계(CHC)를 AI에 적용한 연구를 근거로, AI가 일부 영역에서는 사람을 넘어서지만 다른 기초 영역은 비어 있는 '들쭉날쭉한 지능'이라는 점을 짚습니다. Astra의 지표는 정답 산출, 낯선 환경 적응, 경험을 쌓아 다음 과제에 쓰는 지속 학습으로 나눠, 무엇이 확인됐고 무엇이 아직 검증되지 않았는지 구분합니다. 연구 자동화, 신약 설계, 컴퓨터 사용으로 넓어지는 AI의 역할을 살펴본 뒤, 이제 중요한 것은 AI의 능력을 사람의 질문·검증·책임과 연결하고 사회가 소화할 수 있는 속도로 조율하는 일이라고 결론짓습니다." },
      { title: "루프 엔지니어링과 그래프 엔지니어링", summary: "AI와 일일이 대화하지 않고 일을 끝까지 맡기는 두 가지 설계 방식, 그리고 언제 무엇을 고를지.", detail: "AI는 여전히 확률적으로 답하기 때문에 사람이 옆에서 “다시 해줘”를 반복하게 됩니다. 이번 호는 일을 한 번 맡기면 끝까지 수행하게 만드는 방법을 다룹니다. AI에게 일을 맡기는 설계를 Prompt → Context → Harness → Loop → Graph의 다섯 단계로 나누고, 같은 과제로 두 방식을 비교합니다. 루프 엔지니어링은 결과를 완료 기준으로 확인해 부족할 때만 다시 시도하게 하고, 그래프 엔지니어링은 조사·작성·검토처럼 역할과 경로를 나누고 실패했을 때 돌아갈 지점을 정합니다. 업무 유형별로 어떤 단계부터 시작할지와 함께, 반복이 늘수록 커지는 비용·권한·관측 문제를 적용 전 확인 포인트로 정리하고, 일에 필요한 만큼만 확장하라고 권합니다." },
      { title: "AI 시대의 개발, 정말 빨라졌다고 할 수 있을까?", summary: "코딩은 빨라졌는데 개발은 제자리인 이유와, 이를 절차로 푸는 AI-DLC·역할로 푸는 BMAD.", detail: "AI로 코딩은 빨라졌는데 회사 프로젝트 일정은 왜 그대로일까요? 이번 호는 코드 작성이 개발의 일부일 뿐이고 나머지는 요구사항 조율, 설계, 검증이며, 맥락이 빠지면 AI가 추측으로 빈칸을 채운다는 점을 짚습니다. 해법으로 의도부터 맞추고 단계마다 사람의 명시적 승인을 받는 AWS의 AI-DLC와, 분석가·PM·UX·아키텍트·개발·QA 역할을 에이전트 팀으로 재현하는 BMAD를 소개합니다. 결론적으로 사람의 역할은 맥락을 주고, 검증하고, 결정하는 쪽으로 옮겨 가며, 팀의 기준과 노하우를 AI가 따를 수 있는 규칙(하네스)으로 남기는 것이 핵심이라고 말합니다. 부록에는 최신 상용·오픈웨이트 모델 동향을 담았습니다." },
      { title: "에이전틱 AI 보안: 통제 가능한 힘으로 만들기", summary: "에이전트가 누구의 이름으로, 어떤 도구를 어디까지 쓰고, 어디서 멈추며, 어떤 기록을 남겨야 하는가.", detail: "에이전트가 계정과 도구로 실제 시스템을 움직이기 시작한 지금, 보안의 질문을 '얼마나 똑똑한가'에서 '누구의 이름으로, 어떤 도구를 어디까지 쓰고, 위험한 행동 앞에서 멈추며, 기록을 남기는가'로 옮깁니다. 에이전트를 권한을 가진 실행 주체로 보고 OWASP의 에이전트 위험 분류를 소개한 뒤, 에이전트의 권한은 사용자의 권한을 넘을 수 없다는 원칙 아래 필요한 권한만 열고, 끝나면 회수하고, 위험한 행동은 사람이 승인하도록 제안합니다. 이를 구현하는 방법으로 기존 IAM, API 게이트웨이, 감사 로그에 에이전트 신원을 연결하는 'Know Your Agent'와, 원칙을 업무별 규칙으로 내려보내는 보안 하네스를 고객 응대 에이전트 예시로 설명하고, 작게 시작하는 4단계 로드맵과 점검 체크리스트로 마무리합니다." },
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
      title: "모아 - AX 샌드박스 포털",
      subtitle: "AI로 만든 앱·대시보드를 올리면 자동으로 검사하고 사내 링크로 공유하는 셀프 배포 포털",
      role: "기획, 요구사항·기능명세, 클릭 가능한 시제품, 서빙·접근 제어 설계, AWS 플랫폼 구성안 (최종 AWS 구조는 백엔드 담당과 확정, 환경 구축은 업체)",
      org: "삼성금융 AI센터",
      summary:
        "관계사 임직원들이 AI 코딩 도구로 작은 앱과 대시보드를 직접 만들기 시작했지만, 공식적으로 올리고 공유할 곳이 없었습니다. 모아는 만든 결과물을 올리면 자동으로 검사하고, 공개 범위와 사용 기간을 정해 사내 링크로 공유하게 해 줍니다. 관리자는 무엇이 돌고 있고 무엇을 정리해야 하는지 볼 수 있습니다.",
      problem:
        "AI로 만든 대시보드가 이미 개인 PC에서 열리거나 HTML 파일로 돌고 있었지만, 관리 주체도 보안 점검도 없고 현황도 보이지 않았습니다. 관계사마다 대응이 달랐고 대부분 묵인하거나 아예 막는 상태였습니다.",
      approach:
        "우회하는 것보다 올리는 게 더 쉽게 만들고, 모든 업로드가 같은 경로를 거치게 했습니다. 배포 전 자동 검사, 기본으로 적용되는 공개 범위와 사용 기간, 배포 이력·사용 현황·미사용 앱을 보는 관리자 화면입니다.",
      stack: ["요구사항·기능명세", "프로토타이핑", "TypeScript", "Vite", "AWS 아키텍처 설계"],
      sections: [
        {
          heading: "내 역할",
          bullets: [
            "기획, 요구사항·기능명세, 클릭 가능한 시제품, 서빙·접근 제어 설계, AWS 플랫폼 구성안을 맡았습니다. 최종 AWS 구조는 백엔드 담당이 정하고 환경 구축은 업체가 합니다.",
          ],
        },
        {
          heading: "한 일",
          bullets: [
            "요구사항을 작성하고 기획서·요구사항 정의서·아키텍처 설계서·구축 범위표로 나눈 뒤, 배포·되돌리기·열람 요청·사용기간 만료·소유권 이전처럼 상태가 바뀌는 흐름마다 단계별 기능명세 작성",
            "대시보드, 공개 범위·사용 기간을 정하는 업로드, 화면 안 미리보기·수정, 배포 이력·사용 현황·접근 로그를 보는 관리자 화면까지 클릭 가능한 시제품을 만들어 센터장에게 시연",
            "올린 앱을 서로 격리해 서빙하는 구조와, 요청마다 접근 권한을 확인하는 방식 설계",
            "AWS 플랫폼 구성안 작성: 구성도, 아티팩트 유형 분류, 업로드부터 자원 할당·수정 배포·만료 회수까지의 자동화 흐름, 격리, 사양 등급, 비용 추정. 정적 페이지는 공용 저장소에서 서빙하고 코드를 실행하는 앱만 별도 네트워크·서버를 받도록 보완안 제시",
            "증권·화재 임직원이 AI로 대시보드를 만들어 배포하는 실태를 공유해 기능 범위에 반영",
          ],
        },
        {
          heading: "현황",
          bullets: [
            "내부망 앱은 Microsoft Copilot Managed Runtime을 쓰기로 했고, 모아는 외부망 파일럿으로 이어가며 다음 단계로 백엔드 연동 예정",
            "포털의 관리·모니터링 설계를 Managed Runtime 관리 기능이 어디까지 되는지 판단하는 기준으로 활용",
          ],
        },
      ],
    },
    {
      title: "FabriX 1.7.1 실사용 검증",
      subtitle: "금융 내부망에서 삼성SDS의 기업용 생성형 AI 플랫폼 FabriX 1.7.1을 직접 테스트하고 GenOS와 기능 범위를 비교했습니다.",
      role: "실사용 테스트 및 GenOS 비교",
      deck: "금융사 내부 업무망에서의 실제 활용 범위 검토",
      org: "삼성금융 AI센터",
    },
    {
      title: "M365 Copilot 도입 파일럿",
      subtitle: "금융 4사 공동 파일럿에서 증권 사용자 조사, 스킬 공유 방식, Work IQ 온보딩 가이드 담당",
      role: "증권 사용자 인터뷰, 기능 테스트, 스킬 공유 방식, Work IQ 가이드",
      org: "삼성금융 AI센터",
      summary:
        "삼성생명·화재·카드·증권이 함께 Microsoft 365 Copilot을 시범 도입했습니다. 저는 증권 사용자 조사를 맡고, 기존 M365 환경 안에서 Copilot 스킬을 공유·재사용하는 방식을 만들고, Copilot이 사내 문서와 업무 맥락을 찾는 계층인 Work IQ의 온보딩 가이드를 썼습니다.",
      problem:
        "금융사에 Copilot을 들이려면 기능 확인만으로는 부족했습니다. 문서 반출입 정책, 보안 규정, 일하는 방식이 모두 실제 활용도에 영향을 줬습니다. 가장 많이 나온 불만은 \"방금 저장한 문서를 Copilot이 못 찾는다\"였습니다.",
      approach:
        "인터뷰와 직접 테스트를 함께 진행하고, 결과를 관리자 권한 없이 따라 할 수 있는 가이드로 정리했습니다. 문서 누락 문제는 파일럿 테넌트에서 테스트 케이스를 만들어 새 파일이 언제, 왜 검색되는지 확인했습니다.",
      image: { alt: "Work IQ 설정 가이드: 4단계와 진행 체크리스트" },
      galleryTitle: "주요 산출물: Work IQ 온보딩 가이드",
      galleryNote: "파일럿 중 작성한 가이드의 일부입니다. 테넌트 화면 캡처는 넣지 않았습니다.",
      gallery: [
        { caption: "설정 가이드 - 4단계와 진행 체크리스트" },
        { caption: "항목마다 반영 시간, 하는 방법, 확인 방법을 함께 안내" },
        { caption: "개념 가이드 - Work IQ의 계층 구조" },
        { caption: "참고 자료 - 변경 유형별 반영 시간" },
        { caption: "참고 자료 - 가이드의 근거가 된 테스트 결과" },
      ],
      metrics: [{ label: "파일럿 참여 관계사" }, { label: "Work IQ 가이드: 개념·설정·참고" }, { value: "약 30분", label: "관리자 권한 없이 초기 설정" }],
      sections: [
        {
          heading: "내 역할",
          bullets: [
            "증권 사용자 인터뷰, 기능 테스트, 스킬 공유 방식, Work IQ 가이드를 맡았습니다. 결과를 공유한 관계사 협의체 운영은 동료가 맡았습니다.",
          ],
        },
        {
          heading: "한 일",
          bullets: [
            "증권 임직원을 인터뷰해 활용 사례, 문서 반출입 정책, 성능, 운영 요구사항 정리",
            "스킬 생성 템플릿을 사내용으로 고치고, 스킬을 SharePoint에 저장해 Copilot 채팅에서 @멘션으로 불러 쓰는 흐름 구성",
            "새로 만들거나 고친 파일이 검색되기까지의 시점을 테스트하고, 직접 만든 사례에서 시행일 정보가 없으면 답변이 여러 개정본을 섞는다는 점 확인",
            "결과를 Work IQ 개념, 설정 방법, 변경 유형별 반영 시간의 세 가지 가이드로 정리",
          ],
        },
        {
          heading: "결과",
          bullets: [
            "인터뷰 결과, 스킬 활용 자료, Work IQ 가이드를 협의체를 통해 4개 관계사에 공유",
            "테스트 결과는 특정 파일럿 테넌트와 기간에서 관찰한 것이며 Microsoft 공식 반영 시간이 아님",
          ],
        },
      ],
    },
    {
      title: "에이전트 스킬 허브",
      subtitle: "AI 에이전트 스킬을 골라 보안·품질 검증을 거친 뒤 팀에 공유하는 저장소와 검증 서비스",
      role: "구축 리드 - 선정 기준, 카탈로그, 검증 서비스, 웹 UI, CI (추천 기능은 동료 구현)",
      org: "삼성금융 AI센터",
      summary:
        "에이전트 스킬은 Claude Code 같은 코딩 에이전트가 특정 작업을 할 때 불러오는 작업 지침 패키지(SKILL.md)입니다. 쓸 만한 공개 스킬을 고르고, 보안·품질을 검사하고, 부족한 스킬은 보완해서, 한 번에 설치할 수 있게 하는 팀 공용 허브를 제안하고 만들었습니다.",
      problem:
        "공개 스킬은 수백 개였지만 검토 없이 쓰면 프롬프트 인젝션, 데이터 유출, 품질 편차 위험이 있었습니다. 누군가의 PC에 설치되기 전에 적용할 공통 기준과 도구가 필요했습니다.",
      approach:
        "선정 기준을 먼저 정하고, 모든 제출본에 같은 검사를 돌리는 검증 서비스를 만들었습니다. 통과하지 못한 스킬은 버리지 않고 보완했고, 승인된 스킬은 팀 GitLab을 통해 배포했습니다.",
      image: { alt: "분류 필터가 있는 스킬 라이브러리 화면" },
      galleryNote: "로컬 오프라인 빌드의 웹 UI를 캡처했습니다. AI 리뷰 단계 화면은 제외했습니다.",
      gallery: [
        { caption: "스킬 라이브러리 - 분류별 운영 중인 스킬" },
        { caption: "스킬 상세 - 버전, 검증 상태, 스킬 본문" },
        { caption: "업로드·검증 - 품질이 낮은 샘플 스킬의 정적 보안 분석과 품질 점수" },
      ],
      metrics: [{ value: "40여 개", label: "공개 스킬 약 700개 중 선별" }, { label: "검증 단계: 보안 분석·품질 점수·AI 리뷰" }, { value: "절반 이상", label: "자동 보완 포함 검증 통과" }],
      sections: [
        {
          heading: "한 일",
          bullets: [
            "업무 관련성, 금융 적합성, 보안, 출처 신뢰도, 중복 여부로 공개 스킬에 점수를 매기고 후보는 직접 검토",
            "정적 보안 분석, 100점 품질 점수, 여러 모델의 AI 리뷰를 병렬로 돌리는 MCP 검증 서버 구현",
            "통과하지 못한 스킬은 자동으로 보완한 뒤 다시 검증",
            "승인된 스킬은 GitLab MR로 제출되고 CI가 Claude Code 플러그인으로 배포해 명령 한 줄로 설치",
          ],
        },
        {
          heading: "결과",
          bullets: [
            "허브와 검토 절차를 플랫폼 운영 담당 팀에 인계",
            "사용자 피드백은 아직 수집하지 않아 생산성 효과는 측정하지 않음",
          ],
        },
      ],
    },
    {
      title: "클라우드 에이전트 아키텍처 PoC",
      subtitle: "데이터가 Databricks에 있을 때 RAG 에이전트를 어디서 돌릴까: Databricks vs. Azure AI Foundry",
      role: "PoC 공동 리드 - RAG 프로토타입, 평가 데이터·코드, 최종 보고서",
      org: "삼성금융 AI센터",
      summary:
        "그룹 데이터 플랫폼은 AWS Databricks로 정해져 있었고, 남은 질문은 그 위에서 AI 에이전트를 어디서 돌릴지였습니다. 같은 RAG 에이전트를 Databricks와 Azure AI Foundry에 각각 만들어 같은 평가 데이터로 비교하고, 장단점을 경영진에게 보고했습니다.",
      problem:
        "데이터는 AWS Databricks에 두고 에이전트만 Azure AI Foundry에서 돌리는 구성은 기술적으로는 가능해 보였지만, 저장 이중화, 클라우드 간 비용, 두 클라우드에 나뉜 운영이 문제가 될 수 있었습니다. 짧은 PoC 기간 안에 벤더 설명이 아닌 근거가 필요했습니다.",
      approach:
        "같은 문서, 같은 질문, 같은 지표로 조건을 고정하고 세 가지 구성을 비교했습니다: Databricks 단독, 데이터를 공유받는 Foundry 단독, Foundry가 Databricks의 에이전트를 호출하는 구성.",
      metrics: [{ label: "검토한 아키텍처" }, { label: "같은 평가 데이터로 구현·평가한 RAG 에이전트" }],
      sections: [
        {
          heading: "한 일",
          bullets: [
            "Databricks와 Azure AI Foundry에 RAG 에이전트를 만들고, 생명보험협회 자료와 판례로 만든 골든 데이터셋으로 검색·답변 품질 비교",
            "구축 난이도, 추적, 평가, 비용 모니터링, 접근 통제도 함께 비교",
            "플랫폼 간 호출 구성은 인증 문제로 실연결하지 못해 비용·지연·운영 리스크 분석으로 평가",
          ],
        },
        {
          heading: "결과",
          bullets: [
            "Foundry 에이전트에서 Databricks 데이터 연결은 가능하지만, 두 클라우드에 임베딩·인덱스를 따로 두고 클라우드 간 전송과 재동기화 파이프라인이 필요하다는 점 확인",
            "최종 보고서에서 기술적 가능성과 실제 도입 시 비용·운영 부담을 구분해 플랫폼 결정에 반영",
          ],
        },
      ],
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
      title: "금융 LLM 학습·평가 데이터",
      subtitle: "실제 금융 업무를 덮는 학습 데이터, 그리고 그걸 확인하는 평가",
      role: "데이터 수급·검수 전담, 평가 설계·구현·수행",
      org: "삼성금융 AI센터",
      summary:
        "금융 특화 LLM의 학습 데이터를 계획부터 최종 인수까지 맡고, 모델이 4개 관계사의 실제 업무 지식을 얼마나 아는지 보이도록 평가를 다시 설계했습니다.",
      problem:
        "데이터 양이 많다고 생명·화재·카드·증권 업무를 덮는다는 보장은 없었고, 일반 금융 벤치마크 점수로는 모델이 어떤 업무 지식을 갖췄는지 알 수 없었습니다.",
      approach:
        "관계사 조직과 업무에서 출발해 업무별로 자료를 고르고, 표와 해설이 깨지지 않도록 품질 기준을 정하고, 영역별로 모델을 평가했습니다.",
      metrics: [{ value: "500권 이상", label: "최종 납품 금융 도서" }, { label: "업무를 분석해 자료에 연결한 관계사" }, { value: "10개 이상", label: "평가 영역" }],
      sections: [
        {
          heading: "내 역할",
          bullets: [
            "목표량 산정, 도서 선정, 품질 기준, 업체 조율, 최종 인수를 혼자 맡았습니다. 도서 가공은 외부 업체가, 모델 학습은 별도 팀이 했습니다.",
          ],
        },
        {
          heading: "한 일",
          bullets: [
            "관계사 공통·업권별 업무(컴플라이언스, 자산운용, 리스크, 보험계약, 보상)를 도서 선정에 연결하고 빠진 영역은 추가 수급",
            "표·수식·이미지 처리 기준을 업체와 정하고, 표가 이미지로 처리되거나 해설이 맥락을 잃은 사례를 찾아 수정·재검수",
            "경제·회계부터 보상까지 영역별 평가로 재설계하고 평가 코드를 구현해 학습 전후, 외부 모델과 비교",
          ],
        },
        {
          heading: "결과",
          bullets: [
            "인수 완료한 학습 데이터, 선정·품질 기준서, 평가 체계와 평가 코드",
          ],
        },
      ],
    },
    {
      title: "사내 LLM QA 서비스",
      subtitle: "사내 규정·매뉴얼·복지 문서를 대상으로 한 RAG 챗봇",
      role: "공동 구축·운영",
      org: "삼성증권",
      summary: "삼성증권 임직원이 사내 규정과 매뉴얼을 일상어로 물어볼 수 있는 사내 질의응답 서비스로, 번역·요약 기능도 함께 제공했습니다.",
      problem: "필요한 답이 긴 규정, 매뉴얼, 복지 문서 안에 묻혀 있었습니다.",
      approach: "해당 문서를 대상으로 한 RAG와 한영 번역, 문서 요약.",
      metrics: [{ label: "사용자" }, { label: "일 요청 건수" }],
      sections: [
        {
          heading: "한 일",
          bullets: [
            "서비스를 공동 구축하고 임직원 대상으로 운영",
            "규정·매뉴얼·복지 문서 RAG와 번역·요약 기능 지원",
          ],
        },
      ],
    },
    {
      title: "데이터 플랫폼 운영",
      subtitle: "삼성증권 사내 데이터를 받치는 파이프라인과 분석 플랫폼",
      role: "데이터 엔지니어",
      org: "삼성증권",
      summary: "분석가와 사내 LLM 서비스가 의존하는 배치 파이프라인과 분석 플랫폼을 운영하고, 실시간 서비스를 오픈 전에 검증했습니다.",
      problem: "분석가와 서비스는 데이터가 제때 들어오고 쿼리가 빠르게 도는 것에 의존했습니다.",
      approach: "파이프라인을 매일 관리하고, 느린 쿼리를 튜닝하고, 분석 환경을 표준화했습니다.",
      metrics: [{ label: "금융 용어 사전 적용 후 형태소 분석 정확도 (인턴 과제)" }],
      sections: [
        {
          heading: "한 일",
          bullets: [
            "DW→Hadoop 배치 파이프라인 운영과 일일 모니터링",
            "Hive/Impala 파티션 튜닝으로 쿼리 속도 개선, 자원 사용 절감",
            "Cloudera CDSW·NiFi·Kafka 관리, Docker 이미지로 분석 환경 표준화",
            "실시간 거래 상위 종목 랭킹 서비스 운영 검증",
            "인턴 때 DB 이상 리포트 자동화, 형태소 분석용 금융 용어 사전 구축",
          ],
        },
      ],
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
      sub: "금융 4개 관계사의 AI 플랫폼 구축·평가 · <a href=\"experience.html\">삼성증권</a>에서 파견 근무 중",
      photoAlt: "문예진 사진",
      workTitle: "대표 작업",
      readCase: "자세히 보기",
      allProjects: "프로젝트 전체 보기",
      alsoTitle: "글쓰기 · 강의 · 커뮤니티",
      alsoLede: "만드는 일 말고 하는 일들.",
      now: "현재", nowV: "AI 엔지니어, 삼성금융 AI센터",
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
      skills: "스킬", skillsH: "실무와 사이드 프로젝트에서 쓰는 도구들.",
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
