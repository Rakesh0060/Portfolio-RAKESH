export const links = {
  github: "https://github.com/Rakesh0060",
  linkedin: "https://www.linkedin.com/in/kakkirenirakesh",
  email: "rakeshgoudkakkireni06@gmail.com",
  phoneHref: "+919573765285",
  phoneLabel: "+91 95737 65285",
};

export const navItems = [
  { label: "Expertise", id: "expertise" },
  { label: "History", id: "history" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export const expertise = [
  {
    title: "GenAI and RAG",
    text: "Retrieval apps that answer questions from documents, with chunking, embeddings, vector search and cited responses.",
    stack: ["Python", "LangChain", "FAISS", "ChromaDB", "Groq", "Hugging Face", "Streamlit"],
  },
  {
    title: "Data engineering",
    text: "ETL and ELT pipelines that extract, clean, validate and load data, then run on a schedule.",
    stack: ["SQL", "PySpark", "Apache Airflow", "Docker", "AWS S3", "MySQL", "PyTest"],
  },
  {
    title: "Machine learning and APIs",
    text: "Anomaly detection and classification models, served through Flask and checked with API tests.",
    stack: ["Scikit-learn", "Pandas", "Flask", "Postman", "Selenium", "Git", "OCI"],
  },
];

export const roles = [
  {
    when: "Jun 2024 – Jul 2024",
    title: "Python development intern",
    where: "TechnoHacks EduTech",
    tags: ["Python", "Data processing", "Validation", "Exception handling", "Git", "GitHub"],
  },
  {
    when: "2021 – 2025",
    title: "B.Tech, AI and Data Science",
    where: "Saveetha School of Engineering · CGPA 7.7/10",
    tags: ["Python", "SQL", "Machine learning", "NLP", "Computer vision", "Deep learning"],
  },
];

export type ProjectItem = {
  title: string;
  href: string;
  meta: string;
  text: string;
  subtitle?: string;
};

export const projects: ProjectItem[] = [
  {
    title: "RAG Document Assistant",
    href: "https://github.com/Rakesh0060/rag-document-assistant",
    meta: "github.com/Rakesh0060/rag-document-assistant",
    text: "A retrieval pipeline that ingests up to 25 research papers and answers questions with source citations. Hybrid search plus reranking lifted RAGAS faithfulness from 0.72 to 0.86. Built with LangChain, ChromaDB, Groq and Streamlit.",
  },
  {
    title: "Automated ETL Pipeline",
    href: "https://github.com/Rakesh0060",
    meta: "Python · Airflow · Docker · AWS S3",
    text: "Extracts, cleans and loads 80,000+ records from multiple sources. PyTest checks for missing values, duplicates and bad types, and cut processing time by 35%. The job runs as an Airflow DAG in Docker, with raw and cleaned layers on AWS S3.",
  },
  {
    title: "Sybil Attack Detection",
    href: "https://github.com/Rakesh0060",
    meta: "Python · Scikit-learn · Flask · MySQL",
    text: "Anomaly detection on Internet of Flying Things network data using One-Class SVM and K-Nearest Neighbors. Predictions are served from a Flask API and checked in Postman against accuracy, precision, recall and F1.",
  },
  {
    title: "URL Shortener",
    href: "https://github.com/Rakesh0060",
    meta: "Python · Flask · MySQL · PyTest",
    text: "A Flask and MySQL app that creates short links, redirects them and stores them in a database, with PyTest coverage for the application and the database logic.",
  },
];

export const copilotExample = {
  question: "Tables with the most null rows in the last load, and the change versus the run before",
  status: "Checked against schema · 80,412 rows · 1 quality gate",
  rows: [
    { category: "orders", value: 1840, change: -12.4 },
    { category: "customers", value: 960, change: 3.1 },
    { category: "events", value: 740, change: -6.8 },
    { category: "products", value: 410, change: 1.5 },
    { category: "payments", value: 220, change: -18.2 },
  ],
};
