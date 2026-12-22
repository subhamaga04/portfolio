export interface CredentialItem {
  label: string;
  value: string;
  detail: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export const credentials: CredentialItem[] = [
  {
    label: "Selection",
    value: "Amazon ML Summer School 2026",
    detail: "Top 2.2% — 3,000 selected from 134,000+ applicants",
  },
  {
    label: "Algorithms",
    value: "300+ LeetCode Solved",
    detail: "1620 contest rating (Top 21% globally) • C++ & SQL",
  },
  {
    label: "Academics",
    value: "9.52 / 10 CGPA",
    detail: "B.Tech Computer Science Engineering, South Asian University",
  },
  {
    label: "Security & Leadership",
    value: "CSTC Founder & Security Disclosures",
    detail: "Scaled tech club to 50+ members, ran 1,000+ reg hackathon, disclosed university portal flaws",
  },
];

export const stackGroups: StackGroup[] = [
  {
    category: "Backend & Systems",
    items: ["Python", "C++", "C", "Node.js", "FastAPI", "Express 5", "REST & SSE", "Pytest / Jest"],
  },
  {
    category: "Databases & Infra",
    items: ["PostgreSQL", "pgvector (HNSW)", "SQLAlchemy 2.0", "Alembic", "Redis", "Linux", "Git / GitHub"],
  },
  {
    category: "Applied AI & ML",
    items: ["PyTorch", "Hugging Face", "WavLM", "Scikit-learn", "XGBoost", "Librosa", "RAG Architecture"],
  },
];