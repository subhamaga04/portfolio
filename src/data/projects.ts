export type SchematicId = "docintel" | "auction" | "ser";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  schematicId: SchematicId;
  stack: string[];
  headlineMetric: string;
  summary: string;
  problem: string;
  architecture: string[];
  tradeoffs: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "docintel",
    index: "01",
    title: "DocIntel - Semantic RAG Platform",
    subtitle: "Asynchronous Document Intelligence Engine",
    schematicId: "docintel",
    stack: ["FastAPI", "PostgreSQL", "pgvector", "Redis", "SSE", "Pytest"],
    headlineMetric: "HNSW Vector Index • SHA-256 Dedup • 50 Passing Tests",
    summary:
      "Production-grade retrieval-augmented generation backend engineered with async SQLAlchemy 2.0, concurrent pgvector HNSW indexing, Redis caching, and Server-Sent Events streaming.",
    problem:
      "Most RAG prototypes break on duplicate document ingestion, slow synchronous embedding calls, and unindexed vector scans once corpus size grows.",
    architecture: [
      "Deterministic SHA-256 content hashing at ingestion to deduplicate PDF and text payloads before chunking or embedding.",
      "Recursive overlapping chunk pipeline feeding batched async embedding generation with tenacity retry policies.",
      "Concurrent pgvector HNSW Alembic migration paired with Redis response caching and streaming SSE token delivery.",
      "Enforced strict codebase hygiene with 50 automated pytest cases and zero Ruff lint warnings.",
    ],
    tradeoffs: [
      "Chose pgvector HNSW over an external managed vector DB to keep relational metadata and vector similarity inside a single transactional PostgreSQL boundary.",
      "Applied fail-open Redis caching so cache outages degrade latency cleanly instead of failing user queries.",
    ],
    repoUrl: "https://github.com/subhamaga04/docintel-backend",
  },
  {
    id: "auction-platform",
    index: "02",
    title: "Online Auction Platform",
    subtitle: "High-Concurrency Bidding Engine",
    schematicId: "auction",
    stack: ["Node.js", "Express 5", "PostgreSQL", "Raw SQL", "JWT", "Jest"],
    headlineMetric: "19-Bidder Concurrency Stress Test • Zero Race Conditions",
    summary:
      "Full-stack auction platform written with raw SQL PostgreSQL transactions, row-level locking, and indexed search across 5,000+ auctions and ~20,000 bids.",
    problem:
      "Simultaneous last-second bids create classic read-modify-write race conditions that corrupt highest-bid invariants if handled at the application layer.",
    architecture: [
      "Serialized competing bid writes per auction using transactional SELECT ... FOR UPDATE row-level locks and database-side clock_timestamp() expiry checks.",
      "Combined pg_trgm GIN trigram indexes for fuzzy search with composite B-Tree indexes for low-latency pagination across 5,000+ auctions.",
      "Built an automated 19-bidder concurrent burst harness plus Jest and Supertest integration coverage to verify strict consistency.",
    ],
    tradeoffs: [
      "Wrote parameterized raw SQL via pg instead of an ORM to retain exact control over transaction isolation, lock ordering, and query plans.",
      "Used database-side timestamps rather than Node server clocks to prevent clock-skew disputes near auction close.",
    ],
    repoUrl: "https://github.com/subhamaga04/auction-site",
  },
  {
    id: "speech-emotion-recognition",
    index: "03",
    title: "Speech Emotion Recognition",
    subtitle: "Speaker-Independent Acoustic ML Pipeline",
    schematicId: "ser",
    stack: ["PyTorch", "WavLM Base+", "Librosa", "CREMA-D", "RAVDESS"],
    headlineMetric: "74.1% UAR (CREMA-D) • 61.3% Cross-Dataset (RAVDESS)",
    summary:
      "Deep acoustic classification pipeline built on WavLM Base+ with strict speaker-independent splits to eliminate identity leakage and measure real-world generalization.",
    problem:
      "Random utterance splits allow models to memorize speaker voiceprints instead of emotional prosody, inflating validation scores while failing on unseen speakers.",
    architecture: [
      "Enforced strict 65/13/13 speaker-independent train/validation/test partitioning across CREMA-D actors.",
      "Fine-tuned WavLM Base+ representations in PyTorch with Librosa preprocessing and balanced evaluation using Unweighted Average Recall (UAR) and macro-F1.",
      "Benchmarked zero-shot cross-dataset transfer directly on unseen RAVDESS recordings (61.3% UAR) to verify domain robustness.",
    ],
    tradeoffs: [
      "Optimized for UAR and macro-F1 rather than raw accuracy to avoid masking minority emotion class errors.",
      "Accepted lower headline numbers compared to leaky random-split baselines in exchange for honest cross-speaker generalization.",
    ],
    repoUrl: "https://github.com/subhamaga04/Speech_Emotion_Recognition",
  },
];