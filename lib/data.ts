/**
 * All site content lives here. Edit this file to update the portfolio —
 * no component changes needed.
 */

export const site = {
  name: "Bakhtier Abdullaev",
  role: "Computer Science Student",
  subRole: "Aspiring Software Engineer",
  description:
    "Building AI systems, solving engineering problems, and documenting the lessons along the way.",
  email: "abdullaevbakhti04@gmail.com",
  github: "https://github.com/4bakhti",
  linkedin: "https://www.linkedin.com/in/bakhtier-abdullaev/",
  resume: "/resume.pdf",
  location: "Hungary",
  focus: ["Software Engineering", "AI", "ML", "Cybersecurity", "Internships"],
};

export const scramblePhrases = [
  "Computer Science Student",
  "Aspiring Software Engineer",
  "AI Engineer in Progress",
  "Multi-Agent Systems Builder",
  "From-Scratch Engineer",
  "Machine Learning Student",
  "Olympiad-Trained Problem Solver",
];

export type JourneyMilestone = {
  year: string;
  title: string;
  summary: string;
  details: string;
  highlights?: string[];
  tech: string[];
};

export const journey: JourneyMilestone[] = [
  {
    year: "2018 — 2023",
    title: "Kadamjay Semetey High School",
    summary: "Where mathematics stopped being a subject and became a habit.",
    details:
      "My school years were built around mathematics and problem solving. I graduated with a perfect 5.0/5.0 GPA as valedictorian and earned the \"Altyn Tamga\" — the national certificate with honors. Outside the classroom I founded the chess club and captained the soccer team.",
    highlights: [
      "Graduated with a 5.0/5.0 GPA — valedictorian",
      "\"Altyn Tamga\" — national certificate with honors",
      "International Turkish Olympiad — bronze medal (2019)",
      "Chess club — founder and president",
      "High school soccer team — captain, attacking midfielder",
    ],
    tech: ["Valedictorian", "Math Olympiads", "Academic Competitions", "Academic Leadership"],
  },
  {
    year: "2019",
    title: "Math Olympiad Student",
    summary: "Competition mathematics — hard problems under a clock.",
    details:
      "I trained for and competed in mathematics olympiads at the national and international level. Olympiad problems don't yield to memorized formulas; they demand creativity, rigor, and the honesty to throw away an approach that isn't working.",
    highlights: [
      "Iranian Geometry Olympiad — Honorable Mention (2019)",
      "Republic Mathematics Olympiad — 1st place (2021)",
      "Final Mathematics Cup (FMC), international — bronze medal (2022)",
      "Kyrgyz National Math Olympiad — 3rd place (2022, 2023)",
      "Republic Mathematics Olympiad — 3rd place (2023)",
    ],
    tech: ["Algebra", "Number Theory", "Combinatorics", "Geometry"],
  },
  {
    year: "2021",
    title: "Started programming",
    summary: "First lines of Python and C++, first bugs, first obsession.",
    details:
      "I discovered programming through mathematics and problem solving. What began as curiosity about how software works turned into hours of writing small programs in Python and C++, breaking them, and learning to think in algorithms.",
    tech: ["Python", "C++"],
  },
  {
    year: "2024 — Present",
    title: "University of Debrecen",
    summary: "Computer Science, done properly — from logic gates to distributed systems.",
    details:
      "I moved to Hungary to study Computer Science. The curriculum forced me to go deep: data structures, computer architecture, operating systems, and the mathematics underneath it all. University gave my self-taught habits a rigorous foundation.",
    tech: ["C", "Python", "Java", "SQL", "Linux"],
  },
  {
    year: "Sep 2024 — Jan 2025",
    title: "Mathematics Olympiad Instructor",
    summary: "Teaching competition math — passing the torch to the next generation of problem solvers.",
    details:
      "Guided students through competitive mathematics by crafting targeted problem sets and walking them through complex solutions. Prioritized building their intuitive problem-solving strategies and analytical confidence.",
    tech: ["Teaching", "Mathematics", "Communication"],
  },
  {
    year: "2025 — Present",
    title: "Courses",
    summary: "From linear regression to neural networks, implemented by hand.",
    details:
      "I went through machine learning fundamentals seriously: implementing gradient descent, backpropagation, and classic models from scratch before touching frameworks. Then I moved to PyTorch to build real models on real data.",
    highlights: [
      "Machine Learning Specialization — DeepLearning.AI & Stanford Online",
      "NVIDIA DLI — Building Transformer-Based NLP Applications",
      "NVIDIA DLI — Fundamentals of Deep Learning",
      "ITS Software Development",
      "ITS Python",
      "ITS Java",
      "ITS HTML and CSS",
    ],
    tech: ["Python", "PyTorch", "NumPy", "Pandas"],
  },
  {
    year: "2026",
    title: "Hackathons",
    summary: "Shipping working AI products against the clock.",
    details:
      "Hackathons taught me a different skill: scoping. With a deadline bearing down, you learn to cut everything that isn't essential, integrate APIs quickly, and present a working demo to judges under pressure.",
    highlights: [
      "Agentic AI Hackathon | GDG — Special Prize winner, built a personal finance voice assistant",
      "EnCLOD Open Data Hackathon | DKV, University of Debrecen, UD Innovation Center",
      "USAII Global AI Hackathon — built a dynamic UI morphing framework",
      "HackerRank Orchestrate June — built an agent for multi-modal evidence review, combining claim data, image evidence, and decision logic into a working system",
    ],
    tech: ["Python", "LLM APIs", "React", "Git"],
  },
  {
    year: "Future",
    title: "Next destination?",
    summary: "Maybe your company?",
    details:
      "This part of the timeline is still unwritten. I'm looking for a team where I can take on hard engineering problems, learn quickly, and ship work that matters. If that sounds like your company, let's talk.",
    tech: [],
  },
];

export type Project = {
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
  challenges: string[];
  lessons: string[];
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Dynamic UI Morphing Framework",
    tagline:
      "A hackathon-built framework where the interface reshapes itself around the user's cognitive load — inferred from behaviour, never asked for.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Dashboard interface with charts and data panels",
    problem:
      "Interfaces are static, but attention isn't. A user who is overwhelmed, lost, or exploring sees exactly the same screen. At the USAII Global AI Hackathon we set out to build a dashboard that detects those states from interaction telemetry alone — no camera, no survey — and morphs its layout to match.",
    solution:
      "A three-part monorepo. I built the behaviour engine end-to-end: four signal collectors (action-arrival slowing, cursor dwell, scroll reversals, errors) feed running baselines, become z-scores, and combine into a weighted composite that a guarded state machine maps to four UI modes. An LLM vendor portal streams Zod-validated layout configs, and a React 19 demo dashboard runs the real engine live — with a Lock switch so the human can always veto the algorithm. After the event I hardened it solo: the test suite, CI, rate limiting, and the framework upgrades.",
    architecture: [
      "Behaviour engine: 4 collectors → per-signal baselines (500-sample history, 30-sample minimum) → z-scores → weighted composite clamped to [-3, +3]",
      "State machine over four modes with a 120s cooldown, 60s hysteresis, and a two-signal rule to stop mode flapping; explicit overrides for help requests and repeated errors",
      "Vendor portal: Next.js 15 + AI SDK streaming Zod-validated layout JSON, hardened with size caps, sliding-window rate limits, and prompt-injection delimiters",
      "Demo dashboard where a single Zustand mode drives every component, verified by 25 vitest tests and a 3-job CI pipeline",
    ],
    stack: ["TypeScript", "React 19", "Next.js 15", "Zustand", "AI SDK", "Vitest"],
    challenges: [
      "The engine that demoed fine was hiding real bugs — a trigger field stomped on every tick, same-mode overrides silently extending the cooldown, stale scroll direction faking reversals. They only surfaced when I came back three weeks after the event and put a test suite under it.",
      "My per-IP rate limiter keyed on x-forwarded-for could be spoofed by rotating the header per request — anyone hitting the origin directly could mint unlimited budgets. A global sliding-window cap on top closed it.",
    ],
    lessons: [
      "Heuristics that fire on live user behaviour need guards more than cleverness — the cooldown, hysteresis, and inhibitors mattered more than the scoring math.",
      "A hackathon project isn't done when the judges clap. The unglamorous post-event phase — tests, CI, security hardening — is where it became engineering.",
    ],
    github: "https://github.com/4bakhti/Dynamic-UI-Morphing",
  },
  {
    title: "Chess in C++",
    tagline:
      "The rules of chess — en passant, castling, promotion, checkmate — built from scratch in 1,120 lines of dependency-free C++, with a console REPL and a raw Win32 GUI.",
    image:
      "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Chess pieces on a dark board",
    problem:
      "Chess rules sound simple until you have to enforce them. Legality depends on state that isn't on the board — castling rights, en passant windows, whether a move would leave your own king in check. I wanted to model all of it with no chess library and no framework: just C++, the standard library, and the Win32 API.",
    solution:
      "An object-oriented rules core — an abstract Piece with six derived classes and a Board that owns the grid with hand-written deep-copy semantics — shared by two frontends: a console REPL and a 438-line Win32/GDI GUI with click-to-move, legal-destination dots, and a live move-history panel in algebraic notation. Move legality works by cloning the entire board, applying the candidate move, and asking whether your king is now attacked.",
    architecture: [
      "Abstract Piece base with virtual move validation and clone(); six derived piece classes",
      "Board with a hand-written Rule of Three — legality is checked on a deep-copied board, so copy semantics are load-bearing",
      "Checkmate and stalemate detection by exhaustive search over every candidate move",
      "Two frontends over one rules core: console REPL and a raw Win32/GDI GUI — zero external dependencies",
    ],
    stack: ["C++", "Win32 API", "GDI", "MinGW"],
    challenges: [
      "The nastiest bug: I reused each piece's movement rules to decide which squares it attacks. But a pawn doesn't attack the square it pushes to, and a king's castling 'move' spans two files — so the game reported phantom checks. The fix was modeling attack geometry separately from movement geometry.",
      "The same audit caught a castling step that briefly left one piece pointer owned by two squares — a double-free waiting to happen — and a board reset that leaked all 32 pieces.",
    ],
    lessons: [
      "How a piece moves and what it attacks look like the same relation and aren't — conflating two 'similar' concepts is exactly where the subtle bugs live.",
      "Manual memory management made ownership explicit: clone-heavy legality checking is only safe because the copy semantics are airtight.",
    ],
    github: "https://github.com/4bakhti/chess",
  },
  {
    title: "RecruitMind",
    tagline:
      "A multi-agent CV screening API that keeps the LLM out of every decision that has to be auditable. Work in progress.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Abstract visualization of artificial intelligence",
    problem:
      "LLMs are good at reading CVs and bad at being accountable for them. If the model both extracts the data and passes judgment, you can't explain a score to a recruiter — or reproduce it tomorrow. I'm building a screening pipeline where the LLM does only what an LLM is needed for, and everything decision-shaped is deterministic Python.",
    solution:
      "A FastAPI service that runs a CV through five specialist agents — parse, GitHub-enrich, fuse, score, report. Claude turns PDF/DOCX text into a validated candidate schema and writes the report's prose; skill normalization, date parsing, employment-gap detection, and the job-fit score itself are computed in plain Python, so the same inputs always produce the same assessment. Still in progress: the orchestration layer is stubbed, and semantic search over candidate pools is deliberately deferred until the scale demands it.",
    architecture: [
      "Claude-based parser: PDF/DOCX text into a validated Pydantic Candidate schema",
      "GitHub REST enrichment: top languages, most-starred repos, push activity",
      "Deterministic fusion layer: skill normalization, date parsing across six CV formats, 90-day employment-gap detection — no LLM involved",
      "Job-fit score: 60% exact skill match + 40% local MiniLM embedding similarity, with a written breakdown of the arithmetic",
      "Report agent: Claude writes only the executive summary; every score and recommendation is computed in Python",
    ],
    stack: ["Python", "FastAPI", "Claude API", "sentence-transformers", "Pydantic", "GitHub REST API"],
    challenges: [
      "LLM output isn't a contract: the parser strips markdown code fences defensively even though the prompt forbids them, because a formatting whim shouldn't crash a screening run.",
      "Partial data is the norm, not the exception — a bad GitHub token or an unparseable date shouldn't kill the pipeline. Failures downgrade into data-quality notes on the report instead of raising.",
    ],
    lessons: [
      "The interesting engineering in an LLM system is deciding what the LLM doesn't do — auditability comes from the deterministic parts.",
      "Resilience beats correctness theater: recording what's missing is more useful to a recruiter than refusing to answer.",
    ],
    github: "https://github.com/4bakhti/recruitmind-ai",
  },
  {
    title: "Kora AI",
    tagline:
      "A voice-first financial memory agent that remembers how you felt about money — and speaks up before you repeat an old mistake.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Financial market chart on a dark screen",
    problem:
      "Budgeting apps track what you spent, not why. The decisions that actually hurt — panic sells, stress purchases, deadline loans — come from emotional patterns no spreadsheet captures. Kora explores a different interface: short daily voice check-ins that build a behavioral memory of your financial life.",
    solution:
      "A Next.js app where six specialist Gemini agents process every check-in: one extracts themes, decisions, and a stress score from the transcript; one mines 90-day windows for recurring behaviour patterns; one cross-references the live conversation against those patterns and — in Kora's ElevenLabs voice — warns when you're about to repeat one. Memories are embedded into MongoDB Atlas Vector Search and retrieved with a recency-boosted similarity score.",
    architecture: [
      "Six specialist Gemini agents: memory extraction, pattern mining, trigger alerts, emotion-to-voice mapping, market research, and an annual report writer",
      "RAG over MongoDB Atlas Vector Search: 1536-dim embeddings, 200-candidate retrieval, and a recency boost so last month's mindset outranks last year's",
      "Real-time voice via ElevenLabs WebRTC streaming with Whisper fallback transcription",
      "Live market quotes fetched per ticker mention under a hard 4-second timeout, with deterministic keyword fallbacks so memory ingestion never drops when an LLM call fails",
    ],
    stack: ["TypeScript", "Next.js", "Gemini", "ElevenLabs", "MongoDB Atlas", "Vercel AI SDK"],
    challenges: [
      "Voice UX dies if the conversation loop blocks on LLM calls — heavy extraction runs fire-and-forget in the background while a rolling session summary anchors the live state.",
      "Pure cosine similarity kept surfacing stale memories; a person's money mindset changes. Retrieval now combines the vector score with a hard temporal boost for entries from the last 30 days.",
    ],
    lessons: [
      "In a behavioral RAG system, when a memory happened matters as much as what it says.",
      "Every external dependency — LLM, voice, market data — needs a deterministic fallback if the product has to feel alive in real time.",
    ],
    github: "https://github.com/4bakhti/Kora-ai",
  },
  {
    title: "Emotion & Sentiment Analysis",
    tagline:
      "Three generations of text classifiers — Naive Bayes, TF-IDF logistic regression, and a from-scratch PyTorch BiLSTM — compared on the same emotion dataset.",
    image:
      "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Wall of yellow emoji balloons with different expressions",
    problem:
      "Classifying raw text into six emotions — sadness, joy, love, anger, fear, surprise — is a moving target: the preprocessing that helps a bag-of-words model is exactly what destroys a sequence model. We wanted to measure how much accuracy each modeling generation actually buys on identical data.",
    solution:
      "A comparison suite on the dair-ai/emotion dataset: Multinomial Naive Bayes on bag-of-words (86.4%), logistic regression on TF-IDF (89.4%), and a BiLSTM built from scratch in PyTorch — custom tokenizer, vocabulary, and embedding layer — reaching 93.8% test accuracy. The six emotions map onto positive, negative, and neutral sentiment tiers for downstream use.",
    architecture: [
      "Two purpose-built cleaning pipelines: aggressive regex normalization for the classical models, and a light pipeline preserving emojis, negations, and punctuation as tokens for the BiLSTM",
      "Hand-built numericalization: custom vocabulary, padding, and embedding layer — no torchtext",
      "2-layer bidirectional LSTM with a linear classification head",
      "Shared evaluation harness scoring all three models on identical splits",
    ],
    stack: ["Python", "PyTorch", "scikit-learn", "NumPy", "Pandas", "Jupyter"],
    challenges: [
      "The cleaning that helped the classical models hurt the sequence model: stripping emojis, punctuation, and elongated words threw away exactly the signal a BiLSTM learns from. The fix was a second, lighter pipeline — emoji-to-word mapping, punctuation kept as separate tokens, 'soooo' normalized instead of deleted.",
    ],
    lessons: [
      "Text preprocessing is a per-architecture decision, not a shared utility — a silent cleaning mismatch costs accuracy without ever raising an error.",
      "Classical baselines are worth building first: a 93.8% BiLSTM only means something next to an 89.4% logistic regression.",
    ],
    github: "https://github.com/4bakhti/emotion-sentiment-analysis",
  },
  {
    title: "Evidence Review Agent",
    tagline:
      "A hackathon-built pipeline that judges damage claims from images, conversation context, and user history — and stays conservative when the evidence is ambiguous.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Pen resting on printed documents under review",
    problem:
      "A HackerRank hackathon challenge: decide whether a damage claim is supported, contradicted, or unprovable from its photo evidence, using the claimant's description and prior claim history as context. The hard part isn't classification — it's knowing when the images don't prove anything.",
    solution:
      "A reproducible Python pipeline that loads claim rows, validates image paths, folds in per-category evidence requirements and user history, and sends the relevant images to a vision model. It returns structured fields — evidence sufficiency, issue type, claim status, severity, supporting image IDs — validated against 20 labeled sample claims and 44 test claims before generating the final submission.",
    architecture: [
      "CSV-driven claim ingestion with image-path validation",
      "Deterministic preprocessing of user history and per-category evidence requirements",
      "Vision request builder that packages images with the claim's conversation context",
      "Schema enforcement plus calibration rules for supported / contradicted / not-enough-information decisions",
    ],
    stack: ["Python", "Vision LLM API", "Pillow"],
    challenges: [
      "The raw model was too loose: a close-up and a wide shot of two different objects would still 'support' each other. Explicit post-processing rules for identity mismatches and annotation traps kept it conservative.",
      "One malformed or overconfident label broke the evaluation pipeline — output robustness against the submission schema mattered as much as the reasoning.",
    ],
    lessons: [
      "The real work in a vision-LLM system is the guardrails around it: predictable, explainable failure modes beat a cleverer prompt.",
      "A small amount of deterministic logic can matter more than a bigger model when the task lives or dies on strict labels.",
    ],
    github: "https://github.com/interviewstreet/hackerrank-orchestrate-june26",
  },
  {
    title: "NotionLibrarian",
    tagline:
      "A Telegram bot that turns a book title into a spoiler-free AI summary and a Notion reading-list entry — one confirm tap, no app switching.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "A stack of books beside a notebook",
    problem:
      "Capturing a book recommendation usually means switching apps, filling out fields, and losing the moment. I wanted the whole flow — look it up, preview it, save it — to live inside the chat where the recommendation happened.",
    solution:
      "A Python Telegram bot that fetches metadata from Google Books, generates a spoiler-free preview with Gemini, and writes the result into a Notion database after a confirm-or-cancel step — nothing lands in the reading list without a human look first.",
    architecture: [
      "Telegram message and callback handlers driving a confirm-or-cancel flow",
      "Google Books API for metadata lookup",
      "Gemini generation constrained to spoiler-free summaries",
      "Notion Pages API for the final database write",
    ],
    stack: ["Python", "python-telegram-bot", "Gemini", "Notion API", "Google Books API"],
    challenges: [
      "The confirmation flow tracks pending book and preview state across separate Telegram messages and button callbacks, which meant explicit in-memory state management.",
      "The happy path crosses three external services; each needed a clear failure message so a dead API never leaves the user staring at a silent bot.",
    ],
    lessons: [
      "Small integrations get easier to reason about when each step has one clear handoff and a defined failure mode.",
      "The confirm loop is the most important part of the UX — it turns a fragile multi-service workflow into something predictable.",
    ],
    github: "https://github.com/4bakhti/NotionLibrarian",
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "C++", "Java", "C", "TypeScript", "SQL"],
  },
  {
    category: "Frameworks",
    skills: ["React", "Next.js", "FastAPI", "Node.js", "TailwindCSS"],
  },
  {
    category: "AI & ML",
    skills: ["PyTorch", "NumPy", "Pandas", "scikit-learn", "LLM APIs", "Embeddings"],
  },
  {
    category: "Tools",
    skills: ["Git", "Linux", "Docker", "CMake", "Jupyter"],
  },
  {
    category: "Cloud",
    skills: ["Vercel", "GitHub Actions", "AWS (learning)"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "SQLite", "Vector Stores"],
  },
];

export type ThoughtSection = {
  heading: string;
  body?: string;
  bullets?: string[];
};

export type Thought = {
  title: string;
  /** Shown where a date would be: source / citation line */
  meta: string;
  excerpt: string;
  tags: string[];
  sections: ThoughtSection[];
  links?: { label: string; url: string }[];
  /** Local path to my annotated/highlighted PDF, served from /public */
  highlightsPdf?: string;
};

export const thoughts: Thought[] = [
  {
    title: "Attention Is All You Need",
    meta: "Vaswani et al., 2017 · Paper notes",
    excerpt:
      "My notes on the paper that started modern AI: why step-by-step RNNs hit a wall, and how replacing them with pure attention made models both better and massively parallel.",
    tags: ["AI", "Transformers"],
    sections: [
      {
        heading: "Introduction: attention inside RNNs",
        body:
          "Before this paper, RNNs were the gold standard for handling sequences like words in a sentence. Their fatal flaw: they're forced to read step-by-step. Reading \"The cat sat on the mat\", an RNN processes \"The\", then \"cat\", then \"sat\" — each step producing a hidden state (a memory of what it just read) passed to the next. Because step 4 can't start until step 3 finishes, you can't parallelize across chips, and in computing, if you can't multitask, you're slow — especially on entire books or massive datasets. Researchers first added attention inside RNNs: a spotlight that lets the model instantly look back at any previous word, no matter how far away, instead of forgetting the beginning of a long sentence. But it was still chained to the slow, step-by-step RNN machinery. So: what if we use only attention itself? (Probably where the title came from.) The Transformer looks at all the words simultaneously and figures out how every word connects to every other word at once — better results, much faster.",
      },
      {
        heading: "Background: why CNNs weren't the answer either",
        body:
          "CNNs read chunks of words with a sliding window (words 1–3, then 2–4, then 3–5), which parallelizes far better than an RNN. The problem: what if the first word of a paragraph needs to connect to the last? A CNN only sees small local chunks, so it has to build a massive pyramid of chunks upon chunks to connect word A to word Z — the further apart, the more math. The Transformer reduces this to a constant number of operations: two words a thousand positions apart connect in a single step.",
      },
      {
        heading: "Model architecture",
        body:
          "The Encoder reads the input and compresses it into a dense mathematical representation z; the Decoder takes that \"thought\" and writes the output. The difference is what the two halves are made of: instead of slow RNNs or clunky CNNs, both are built entirely out of self-attention, stacked in layers like a multi-layered cake.",
      },
      {
        heading: "The attention mechanism",
        bullets: [
          "Instead of reading word-by-word, the model uses Queries (Q), Keys (K), and Values (V) to determine word relationships.",
          "The formula: Attention(Q, K, V) = softmax(QKᵀ / √dₖ) · V — a compatibility score between Q and K, softmaxed into weights over the Values.",
          "The scaling by 1/√dₖ is crucial: without it, large values push the softmax into regions with tiny gradients and the model stops learning.",
        ],
      },
      {
        heading: "Multi-head attention",
        bullets: [
          "Rather than one giant attention search, the model runs 8 attention heads in parallel.",
          "Used three ways: encoder self-attention (context), decoder self-attention (word prediction), and encoder-decoder attention (connecting input to output).",
        ],
      },
      {
        heading: "Processing and order",
        bullets: [
          "Feed-forward networks: after attention, every position passes through an identical two-layer network — FFN(x) = max(0, xW₁ + b₁)W₂ + b₂ — to refine its information.",
          "Positional encoding: since everything is processed at once, the model has no natural sense of word order. Sine and cosine waves added to the embeddings act as time stamps so it knows which word came first.",
        ],
      },
      {
        heading: "Why self-attention?",
        body:
          "It processes all tokens simultaneously in a constant number of sequential operations, so it parallelizes far better than recurrence. It learns long-range dependencies through the shortest possible path between any two positions. And it's interpretable: attention maps reveal how the model picks up specific grammatical and semantic relationships.",
      },
      {
        heading: "Training and results",
        bullets: [
          "Data: WMT 2014 English-German and English-French, encoded with byte-pair / word-piece vocabularies, batched by approximate sequence length.",
          "Hardware: 8 NVIDIA P100 GPUs, trained for 3.5 days with the Adam optimizer.",
          "It outperformed all previously reported models on both language pairs — the first sequence transduction model to rely completely on attention, and significantly faster to train than recurrent or convolutional architectures.",
        ],
      },
    ],
    links: [
      {
        label: "Original paper",
        url: "https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf",
      },
    ],
    highlightsPdf: "/thoughts/attention-is-all-you-need.pdf",
  },
  {
    title: "Sleep Deprivation and Cognitive Performance",
    meta: "Research review · Reading notes",
    excerpt:
      "What missing even one night of sleep does to attention, memory, and mood — and why weakened prefrontal-limbic connectivity explains the irritability.",
    tags: ["Neuroscience", "Performance"],
    sections: [
      {
        heading: "Cognition on no sleep",
        bullets: [
          "Short-term deprivation studies (1–2 nights) transfer well to real settings like shift work or military duty.",
          "Even a single night impairs the basics: simple alertness, attention, and psychomotor vigilance.",
          "The net effect is slow and inconsistent responses.",
          "Memory degrades on both ends: encoding new information gets harder, and without sleep after learning, consolidation and recall are impaired too.",
        ],
      },
      {
        heading: "The emotional side",
        bullets: [
          "Sleep-deprived people are more irritable, prone to negative moods, less empathic, and quicker to assign blame.",
          "Neuroimaging points to why: deprivation weakens the functional connectivity between the prefrontal cortex's inhibitory systems and the limbic emotional systems.",
          "Once those systems are dysregulated, the balance shifts toward negative mood states — which then leak into perception, memory, and higher-level judgment.",
        ],
      },
    ],
    links: [
      {
        label: "My Goodnotes highlights",
        url: "https://web.goodnotes.com/s/KmgGKGuFt1s0dfIQ3Lm7dl#page-1",
      },
    ],
    highlightsPdf: "/thoughts/sleep-deprivation-and-cognitive-performance.pdf",
  },
  {
    title: "BERT: Deep Bidirectional Transformers",
    meta: "Devlin et al., 2018 · Paper notes",
    excerpt:
      "How BERT got away with looking in both directions at once: mask 15% of the words and predict them from full context — plus the 80-10-10 trick that makes it work.",
    tags: ["AI", "NLP"],
    sections: [
      {
        heading: "The core problem: unidirectionality",
        body:
          "Before BERT, pre-trained language models were applied to tasks in two ways — feature-based (ELMo) or fine-tuning (OpenAI GPT) — and both shared one limitation: they were unidirectional. In GPT, every token could only see the words that came before it. BERT reaches full bidirectionality with two training ideas: a Masked Language Model (hide random tokens and predict them from context on both sides) and Next Sentence Prediction (learn whether one sentence actually follows another).",
      },
      {
        heading: "History before BERT",
        body:
          "Word-relationship learning goes back decades, through non-neural and neural methods, then up the stack to sentence and paragraph representations. ELMo's big step was recognizing that \"bank\" means different things in \"river bank\" and \"money bank\" — it trained a left-to-right and a right-to-left model separately and stitched their results together. But that's a concatenation trick, still feature-based, not deeply bidirectional. Fine-tuning approaches had a different appeal: very few parameters learned from scratch, because a model that already understands general language patterns only needs a little labeled data to specialize.",
      },
      {
        heading: "How BERT reads text",
        bullets: [
          "A multi-layer bidirectional Transformer encoder — bidirectional self-attention sees the whole sequence at once.",
          "A \"sentence\" is just a span of contiguous text; a \"sequence\" can pack one or two sentences.",
          "WordPiece vocabulary of 30,000 tokens, with special tokens: [CLS] opens every sequence (its final state summarizes the whole input for classification) and [SEP] separates sentences.",
          "Every token's representation is the sum of three embeddings: token (meaning), segment (sentence A or B), and position (where it sits).",
        ],
      },
      {
        heading: "Task #1: Masked Language Model",
        bullets: [
          "A deep bidirectional model can't naively \"look at everything\" — words would see themselves and training would be trivial.",
          "Instead, BERT masks 15% of input tokens and predicts them — inspired by the Cloze fill-in-the-blank task.",
          "Because [MASK] never appears in real use, the chosen tokens follow an 80-10-10 rule: 80% become [MASK], 10% become a random word, 10% stay unchanged.",
        ],
      },
      {
        heading: "Task #2: Next Sentence Prediction",
        bullets: [
          "MLM teaches words in context, but tasks like question answering need sentence-level relationships.",
          "Training pairs are a 50/50 split: half the time sentence B really follows A (IsNext), half the time it's random (NotNext).",
          "Unlike earlier models that transferred only sentence meanings, BERT transfers all of its internal parameters to the downstream task.",
        ],
      },
      {
        heading: "Fine-tuning: one model, many tasks",
        body:
          "Older systems processed two sentences separately and combined them later; BERT just glues them into one sequence, and self-attention lets every word in sentence A talk to every word in sentence B automatically. Tasks plug into the A/B slots — paraphrasing (sentence pairs), entailment (hypothesis-premise), question answering (question-passage), classification (text alone). For classification, the answer comes from the final [CLS] state; for token-level tasks like QA spans or named entities, from the per-token representations.",
      },
      {
        heading: "Experiments",
        body:
          "Instead of taking notes for the remaining sections, I just decided to link the video that explains BERT best. 😅",
      },
    ],
    links: [
      { label: "BERT explained (video)", url: "https://www.youtube.com/watch?v=xI0HHN5XKDo" },
    ],
    highlightsPdf: "/thoughts/bert-pretraining-notes.pdf",
  },
  {
    title: "Improving Language Understanding by Generative Pre-Training",
    meta: "Radford et al., 2018 · Paper notes",
    excerpt:
      "The first GPT paper: pre-train a Transformer decoder to predict the next word, then fine-tune for any task — the recipe that eventually led to ChatGPT.",
    tags: ["AI", "NLP"],
    sections: [
      {
        heading: "The big idea",
        body:
          "If the Transformer from Attention Is All You Need had two halves, BERT mainly used the encoder — GPT mainly used the decoder. The recipe has two stages. First, unsupervised pre-training: the model reads huge amounts of unlabeled text and simply predicts the next word (\"The sky is …\" → probably \"blue\"), absorbing grammar, facts, writing styles, and even some reasoning patterns. Then fine-tuning: give it a specific task — question answering, classification, sentiment — and it adapts fast because it already understands language. Before GPT, NLP systems were trained separately for every task from scratch. GPT first learns language in general, and only then learns a specific job — the turning point that later led to systems like ChatGPT.",
      },
      {
        heading: "Why pre-training?",
        bullets: [
          "Manually annotated data is expensive and slow to create — learning directly from raw text reduces that dependency.",
          "The Transformer architecture provides structured memory for long-range dependencies in text.",
          "Traversal-style input adaptations turn structured tasks into one contiguous sequence, so fine-tuning needs minimal architectural changes.",
        ],
      },
      {
        heading: "Related work",
        bullets: [
          "Early semi-supervised NLP used word- and phrase-level statistics and embeddings as features for supervised models; this work targets higher-level semantics.",
          "Unsupervised pre-training here isn't a different objective — it's a strong parameter initialization that also acts as a regularizer for better generalization.",
        ],
      },
      {
        heading: "The framework",
        bullets: [
          "Architecture: a multi-layer Transformer decoder — multi-headed self-attention over the tokens, then position-wise feed-forward layers producing the next-token distribution.",
          "Fine-tuning: a labeled dataset provides token sequences and a target label (like \"positive\" / \"negative\"); keeping language modeling as an auxiliary objective improves generalization and speeds up convergence.",
          "Structured inputs (sentence pairs, triplets, Q&A) are flattened into ordered sequences with start, delimiter, and extract tokens.",
        ],
      },
      {
        heading: "Conclusion",
        body:
          "A single task-agnostic model, pre-trained generatively and fine-tuned per task, masters a diverse set of language understanding benchmarks. The combination of a Transformer with large corpora full of long-range dependencies turned out to be an incredibly powerful path forward.",
      },
    ],
    highlightsPdf: "/thoughts/language-understanding-by-gpt.pdf",
  },
  {
    title: "MapReduce: Simplified Data Processing on Large Clusters",
    meta: "Dean & Ghemawat, 2004 · Paper notes",
    excerpt:
      "Google's 2004 blueprint for processing terabytes on cheap machines — and a detour I almost took for my thesis before realizing it pointed the wrong way.",
    tags: ["Systems", "Big Data"],
    sections: [
      {
        heading: "Why I read it",
        body:
          "At first I thought I might use something related to it in my thesis — then I realized I was going in the wrong direction, because MapReduce is mainly about Big Data. Still worth every page.",
      },
      {
        heading: "The core problem",
        body:
          "In 2004, Google's data needs were exploding: computing an inverted search index or processing crawl logs meant distributing work across thousands of cheap commodity PCs. Writing that code by hand was brutal — programmers had to manage partitioning, network traffic, scheduling, and constant machine failures themselves. MapReduce's goal was to hide all of that complexity.",
      },
      {
        heading: "The programming model",
        bullets: [
          "Map(k1, v1) → list(k2, v2): process an input pair into intermediate key/value pairs.",
          "Reduce(k2, list(v2)) → aggregated values: merge all values for an intermediate key into a smaller result.",
          "The programmer writes just these two functions, inspired by functional programming — the runtime handles everything else.",
        ],
      },
      {
        heading: "The infrastructure",
        bullets: [
          "A single Master assigns tasks to workers and tracks whether each Map/Reduce task is idle, in progress, or complete.",
          "Data locality beats bandwidth: MapReduce lives on the same machines as GFS (64 MB blocks, 3 replicas), so the Master schedules Map tasks on the machines that already hold the data — reads happen off local disk, bypassing the network.",
          "Jobs split into far more tasks than machines, enabling dynamic load balancing (fast machines grab more) and quick crash recovery.",
        ],
      },
      {
        heading: "Designed to break",
        bullets: [
          "Worker failures: the Master pings workers; a silent one gets its tasks reset to idle and rescheduled elsewhere.",
          "Deterministic semantics: outputs go to private temp files with atomic renames on completion, so a glitchy, fault-recovered run produces exactly the same output as a perfect sequential one.",
          "Stragglers: near the end of a job, the Master launches speculative backup copies of remaining tasks — whichever machine finishes first wins, eliminating the long tail.",
        ],
      },
      {
        heading: "The numbers that sold it",
        bullets: [
          "Grep: scanned 1 TB in 150 seconds on an 1,800-machine cluster, peaking at 30 GB/s input.",
          "Sort: 1 TB in 891 seconds — and when Google killed 200 workers mid-job, the system recovered automatically and finished only 5% slower.",
        ],
      },
    ],
    links: [
      {
        label: "Original paper",
        url: "https://static.googleusercontent.com/media/research.google.com/en//archive/mapreduce-osdi04.pdf",
      },
    ],
    highlightsPdf: "/thoughts/mapreduce.pdf",
  },
  {
    title: "How to Deal with Pain",
    meta: "Fountain Magazine, Omer Yildiz, 2018 · Reading notes",
    excerpt:
      "Pain as the body's alarm system — notes on why the article argues for finding the misalignment before reaching for the painkiller.",
    tags: ["Health", "Reflections"],
    sections: [
      {
        heading: "Pain as a sixth sense",
        body:
          "The article frames pain as the body's built-in alarm system — a fuse that trips when cells or tissue are injured, so ignoring it is unwise. It splits pain into two kinds: sharp, acute pain (a needle prick, a burn, a blockage in an internal organ) that protects the body through reflex, and continuous chronic pain, like rheumatic or cancer pain.",
      },
      {
        heading: "Treat the cause, not the signal",
        bullets: [
          "Medication should be the last resort — every drug is potentially a poison, and none, including aspirin, is fully innocent.",
          "Diagnose first: the same chest pain can be a pulled muscle or a heart attack.",
          "The analogy that stayed with me: misaligned car wheels grind the tire down until it blows. Painkillers without fixing the cause are ear plugs against the grinding noise — the damage continues either way.",
          "Neck pain often traces to pillows, monitors, and phone posture; back pain to a vicious cycle of inactivity and weight gain that weakens the muscles guarding the spine.",
          "Knees deserve deliberate care: avoid heavy loads, awkward angles, and prolonged squatting that overstretches the ligaments.",
        ],
      },
      {
        heading: "The built-in painkiller",
        body:
          "Stress-related headaches respond to actively managing the stress, not to sitting idle — the article connects regular prayer and physical practice with both stress relief and exercise. And the mechanism that struck me most: endorphins, the brain's own painkillers, are vastly more powerful than morphine and quietly filter out most chronic pain before we ever feel it. What reaches our awareness is only what remains after that built-in elimination.",
      },
    ],
    links: [
      {
        label: "Original article",
        url: "https://fountainmagazine.com/all-issues/2018/issue-121-january-february-2018/how-to-deal-with-pain/",
      },
    ],
  },
];

export const now = {
  updated: "July 2026",
  learning: ["TypeScript & modern React", "Leetcode algorithmic problems", "Cybersecurity"],
  reading: ["Evolution Strategies at the Hyperscale", "Six messages of climate psychology"],
  building: [
    "RecruitMind — a multi-agent CV screening API",
    "Post-hackathon hardening of the Dynamic UI Morphing Framework",
    "This portfolio",
    "Thesis project: Intelligent Log Analysis for Security Operations",
  ],
  goals: [
    "Land a SWE / AI / FDE internship",
    "Publish two technical articles",
    "Contribute to an open-source ML project",
  ],
};

export const terminalLines = [
  { command: true, text: "initialize bakhtier" },
  { command: false, text: "Loading profile..." },
  { command: false, text: "Loading projects..." },
  { command: false, text: "Loading experience..." },
  { command: false, text: "Ready." },
];
