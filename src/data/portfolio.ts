export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  image: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  tag?: string;
  isHead?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  code?: string;
  category: string;
  pdf: string;
  previewImage: string;
  isFeatured?: boolean;
}

export type CertificateItem = CertificationItem;

export interface SkillItem {
  name: string;
  category?: string;
  rotation?: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
}

export const portfolioData = {
  personal: {
    name: "ANIKET PATIL",
    firstName: "Aniket",
    lastName: "Patil",
    headline: "Computer Science (AI) Undergraduate & Applied AI Researcher",
    bio: [
      "Computer Science & Engineering (Artificial Intelligence) undergraduate at KLE Technological University, Belagavi, Karnataka. Specializing in applied AI, deep learning, computer vision and embedded edge systems.",
      "I bridge empirical research rigor with real-world technical builds — focusing on low-latency pipelines, reproducibility, agentic automation and edge hardware deployment.",
    ],
    location: "Belagavi, Karnataka, India (GMT+5:30)",
    email: "iamaniketpatil08@gmail.com",
    phone: "+91 8147484903",
    status: "active / open to research & engineering roles",
    profilePicture: "/me.jpg",
  },
  socials: {
    github: "https://github.com/aniiiket08",
    linkedin: "https://linkedin.com/in/aniiiket08",
    portfolio: "https://aniket08.vercel.app",
    email: "mailto:iamaniketpatil08@gmail.com",
    resume: "/assets/resume/Resume_Aniket.pdf",
  },
  hero: {
    headline: "I build systems across AI, software and hardware.",
    subheadline: "From agentic AI and machine learning to full-stack applications and embedded systems, I turn ideas into working technology.",
    taglines: [
      "agentic-ai-builder",
      "software-engineer",
      "applied-ml-researcher",
    ],
  },
  about: {
    headline: "Engineering with empirical precision",
    quote: "Architecting resilient AI workflows and edge embedded systems through curiosity and empirical rigor.",
    statement: "I work across software engineering, applied machine learning and embedded systems, combining research-driven problem solving with practical implementation.",
    bio: [
      "Computer Science (AI) undergraduate at KLE Technological University, Belagavi. I work across software engineering, applied machine learning and embedded systems, combining research-driven problem solving with practical implementation.",
      "Proven research and competitive engineering track record including Top 10 Global in WiDS Datathon 2025 (out of 1,000+ international teams), peer-reviewed research presentation at SGCNSP 2025 in Singapore and upcoming indoor localization publication at IEEE ICONAT 2026.",
    ],
    stats: [
      { value: "Top 10", label: "global datathon", detail: "WiDS 2025 Worldwide" },
      { value: "0.924", label: "roc-auc paper", detail: "SGCNSP 2025 Singapore" },
      { value: "8.42", label: "b.e. cgpa", detail: "KLE Tech University" },
      { value: "19", label: "verified credentials", detail: "Professional Certifications" },
    ],
    principles: [
      {
        title: "Empirical Precision",
        description: "Every pipeline choice backed by rigorous cross-validation, clean benchmarks and measurable error profiling.",
      },
      {
        title: "Edge & Latency First",
        description: "Optimized for resource-constrained hardware, quantizing models for deterministic sub-second inference.",
      },
      {
        title: "Reproducibility & Discipline",
        description: "Structured architectures, containerized reproducibility and disciplined leadership forged through NCC service.",
      },
    ],
  },
  experience: [
    {
      id: "exp-1",
      period: "2025",
      role: "Global Finalist (Top 10 Globally out of 1,000+ Teams)",
      organization: "WiDS Datathon 2025 — Women in Data Science Worldwide",
      description: "Secured Top 10 Global rank in competitive international predictive modeling datathon. Engineered ensemble architectures, specialized feature selection and class imbalance mitigation strategies.",
      tag: "datathon",
      isHead: true,
    },
    {
      id: "exp-2",
      period: "2025",
      role: "Published Author & Presenter",
      organization: "SGCNSP 2025 International Conference (Singapore)",
      description: "Authored and presented peer-reviewed research: 'Comparative Study of Vision Transformers and CNNs for Histopathology Prostate Cancer Classification' achieving 0.9243 ROC-AUC with deep explainability via Grad-CAM.",
      tag: "research",
    },
    {
      id: "exp-3",
      period: "2024 – Present",
      role: "Treasurer & Core Technical Lead",
      organization: "ARC Stack Tech Club, KLE Technological University",
      description: "Managed budget of Rs. 4,00,000 with complete financial governance. Organized college-level technical workshops, hackathons and mentored 400+ junior students in ML and Python.",
      tag: "leadership",
    },
    {
      id: "exp-4",
      period: "2024",
      role: "Lead Proponent & Embedded Systems Engineer",
      organization: "Smart Aquaponics Automated IoT System",
      description: "Designed dual-controller ESP32 sensor telemetry network monitoring pH, turbidity, temperature and dissolved oxygen with predictive alerts, MQTT telemetry and edge threshold triggers.",
      tag: "iot",
    },
    {
      id: "exp-5",
      period: "2023",
      role: "Bronze Medalist (Firing) & NCC Sergeant",
      organization: "All India Thal Sainik Camp (AITSC 2023), New Delhi",
      description: "Selected to represent Directorate at the prestigious All India Thal Sainik Camp. Awarded National Bronze Medal in Firing competition; demonstrated exemplary discipline and field leadership.",
      tag: "ncc",
    },
    {
      id: "exp-6",
      period: "2023",
      role: "Participant & Innovator",
      organization: "Smart India Hackathon (SIH 2023)",
      description: "Collaborated in high-intensity 36-hour national hackathon prototyping scalable public sector software solutions and rapid full-stack architecture.",
      tag: "hackathon",
    },
    {
      id: "exp-7",
      period: "2022 – 2026",
      role: "B.E. in Computer Science & Engineering (Artificial Intelligence)",
      organization: "KLE Technological University, Belagavi, Karnataka",
      description: "Coursework in Data Structures & Algorithms, Deep Learning, Computer Vision, Operating Systems, Computer Networks and Microcontrollers. Current CGPA: 8.52/10.0.",
      tag: "education",
    },
    {
      id: "exp-8",
      period: "2022",
      role: "First Line of Code & Foundations",
      organization: "Self-driven engineering journey",
      description: "Began deep-dive into Python, C/C++, algorithmic problem-solving and foundational artificial intelligence.",
      tag: "origin",
    },
  ],
  certifications: [
    // --- 4 INITIAL DISPLAY CERTIFICATES ---
    // 1. Featured Key Certificate: Oracle Agentic AI
    {
      id: "cert-oracle-agentic",
      title: "Oracle Certified Foundations Associate — Agentic AI",
      issuer: "Oracle",
      date: "2026",
      category: "Artificial Intelligence",
      pdf: "/assets/certificates/Oracle Agentic AI Certified Foundations Associate.pdf",
      previewImage: "/assets/certificates/previews/Oracle Agentic AI Certified Foundations Associate.webp",
      isFeatured: true,
    },
    // 2. NPTEL — Software Testing
    {
      id: "cert-nptel-testing",
      title: "Software Testing",
      issuer: "NPTEL",
      date: "2026",
      category: "Software Engineering",
      pdf: "/assets/certificates/NPTEL - Software Testing.pdf",
      previewImage: "/assets/certificates/previews/NPTEL - Software Testing.webp",
    },
    // 3. HPE Juniper — JUNOS Associate
    {
      id: "cert-hpe-juniper",
      title: "JUNOS Associate (Certificate of Attendance)",
      issuer: "HPE Juniper",
      date: "2025",
      category: "Networking & Cloud",
      pdf: "/assets/certificates/HPE Juniper - JUNOS Associate.pdf",
      previewImage: "/assets/certificates/previews/HPE Juniper - JUNOS Associate.webp",
    },
    // 4. Google Cloud Data Analytics
    {
      id: "cert-google-analytics",
      title: "Google Cloud Data Analytics",
      issuer: "Google Cloud",
      date: "2026",
      category: "Data & Analytics",
      pdf: "/assets/certificates/Google Cloud Data Analytics.pdf",
      previewImage: "/assets/certificates/previews/Google Cloud Data Analytics.webp",
    },

    // --- EXPANDED CERTIFICATES (Progressive Disclosure) ---
    // 5. HackerRank — Software Engineer Intern
    {
      id: "cert-hackerrank-swe",
      title: "Software Engineer Intern",
      issuer: "HackerRank",
      date: "2026",
      category: "Software Engineering",
      pdf: "/assets/certificates/HackerRank Software_Engineer_Intern.pdf",
      previewImage: "/assets/certificates/previews/HackerRank Software_Engineer_Intern.webp",
    },
    // 6. NPTEL — Introduction to Machine Learning
    {
      id: "cert-nptel-ml",
      title: "Introduction to Machine Learning",
      issuer: "NPTEL",
      date: "2025",
      category: "Machine Learning",
      pdf: "/assets/certificates/NPTEL - Introduction to Machine Learning.pdf",
      previewImage: "/assets/certificates/previews/NPTEL Introduction to Machine Learning.webp",
    },
    // 7. NPTEL — Responsible & Safe AI Systems
    {
      id: "cert-nptel-responsible-ai",
      title: "Responsible & Safe AI Systems",
      issuer: "NPTEL",
      date: "2026",
      category: "AI Safety & Ethics",
      pdf: "/assets/certificates/NPTEL - Responsible Safe Ai Systems.pdf",
      previewImage: "/assets/certificates/previews/NPTEL - Responsible Safe Ai Systems.webp",
    },
    // 8. Cisco — Introduction to Cybersecurity
    {
      id: "cert-cisco-cyber",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco",
      date: "2026",
      category: "Cybersecurity",
      pdf: "/assets/certificates/Cisco Introduction to Cybersecurity.pdf",
      previewImage: "/assets/certificates/previews/Cisco Introduction to Cybersecurity.webp",
    },
    // 9. Infosys — DevOps Mindset: Understanding DevOps Tools
    {
      id: "cert-infosys-devops",
      title: "DevOps Mindset: Understanding DevOps Tools",
      issuer: "Infosys",
      date: "2025",
      category: "DevOps & Cloud",
      pdf: "/assets/certificates/Infosys DEVOPS.pdf",
      previewImage: "/assets/certificates/previews/Infosys DEVOPS.webp",
    },
    // 10. NABH — Digital Health Certificate
    {
      id: "cert-nabh",
      title: "Digital Health Certificate",
      issuer: "NABH",
      date: "2026",
      category: "Healthcare Informatics",
      pdf: "/assets/certificates/NABH Certificate.pdf",
      previewImage: "/assets/certificates/previews/NABH Certificate.webp",
    },
  ],
  skills: {
    pinnedCore: [
      "python",
      "pytorch",
      "langgraph",
      "opencv",
      "esp32 / c++",
      "fastapi",
      "docker",
      "aws / oci",
    ],
    all: [
      { name: "python", category: "languages" },
      { name: "c / c++", category: "languages" },
      { name: "pytorch", category: "ai-ml" },
      { name: "tensorflow", category: "ai-ml" },
      { name: "opencv", category: "ai-ml" },
      { name: "huggingface", category: "ai-ml" },
      { name: "langchain", category: "ai-ml" },
      { name: "langgraph", category: "ai-ml" },
      { name: "rag pipelines", category: "ai-ml" },
      { name: "vision transformers", category: "ai-ml" },
      { name: "esp32 / arduino", category: "embedded" },
      { name: "mqtt / i2c / spi", category: "embedded" },
      { name: "fastapi", category: "frameworks" },
      { name: "flask", category: "frameworks" },
      { name: "react / next.js", category: "frameworks" },
      { name: "tailwind css", category: "frameworks" },
      { name: "docker", category: "cloud" },
      { name: "git / github", category: "frameworks" },
      { name: "aws (ec2, s3, lambda)", category: "cloud" },
      { name: "oracle cloud (oci)", category: "cloud" },
      { name: "linux / bash", category: "frameworks" },
      { name: "postgresql", category: "frameworks" },
      { name: "restful apis", category: "frameworks" },
    ],
  },
  projects: [
    {
      id: "proj-1",
      number: "01",
      title: "Meeting Workflow Engine",
      description:
        "An agentic AI platform that automates the complete meeting lifecycle, from scheduling and RAG-powered agenda generation to transcription, decision extraction and follow-ups. Built using 10 specialized LangGraph agents with human approval gates, MCP tools and transcript-grounded minutes.",
      highlights: ["10 Agents", "28 API Endpoints", "222 Tests"],
      tech: ["Python", "LangGraph", "FastAPI", "MCP", "React", "ChromaDB"],
      github: "https://github.com/aniiiket08/meeting-workflow-engine",
      image: "/assets/projects/meeting-workflow-engine.png",
    },
    {
      id: "proj-2",
      number: "02",
      title: "3D Wi-Fi Based Floor Localization System",
      description:
        "An indoor localization system that uses Wi-Fi RSSI fingerprinting and a USRP B210 SDR to predict building floors. Implemented a 1D CNN for signal-based classification, achieving 93.34% validation accuracy. Published at IEEE ICONAT 2026.",
      highlights: ["93.34% Validation Accuracy", "IEEE ICONAT 2026"],
      tech: ["Python", "SDR", "USRP B210", "CNN", "Signal Processing"],
      github: "https://github.com/aniiiket08/indoor-floor-prediction-wifi-sdr",
      image: "/assets/projects/indoor-floor-prediction-wifi-sdr.png",
    },
    {
      id: "proj-3",
      number: "03",
      title: "Automated Prostate Cancer Detection",
      description:
        "An AI-powered histopathology analysis pipeline combining MobileNetV3 feature extraction and XGBoost classification for prostate cancer detection. Evaluated on the SICAPv2 dataset, achieving 84.37% accuracy and 0.9243 ROC-AUC. Presented at SGCNSP 2025, Singapore.",
      highlights: ["84.37% Accuracy", "0.9243 ROC-AUC"],
      tech: ["Python", "MobileNetV3", "XGBoost", "Medical Imaging", "Edge AI"],
      github: "https://github.com/aniiiket08/automated-prostate-cancer-detection",
      image: "/assets/projects/automated-prostate-cancer-detection.png",
    },
    {
      id: "proj-4",
      number: "04",
      title: "NeuroSleep Digital Twin Platform",
      description:
        "A multi-scale computational digital twin designed to study simulated sleep deprivation. Integrates metabolic simulations, spiking neuronal models, interactive brain connectivity mapping and machine learning-based brain-state classification.",
      highlights: ["Multi-scale Digital Twin", "Computational Neuroscience"],
      tech: ["Python", "React", "VCell", "Cytoscape.js", "Machine Learning"],
      github: "https://github.com/aniiiket08/neurosleep-digital-twin",
      image: "/assets/projects/neurosleep-digital-twin.png",
    },
    {
      id: "proj-5",
      number: "05",
      title: "Smart Wearable Attendance System",
      description:
        "An ESP32-powered wearable that combines ECG-based biometric authentication and GPS geofencing to automate attendance verification. Integrates Firebase for real-time data synchronization and location-aware attendance management.",
      highlights: ["Biometric Authentication", "Real-time IoT"],
      tech: ["ESP32", "IoT", "ECG Biometrics", "GPS", "Firebase"],
      github: "https://github.com/aniiiket08/smart-wearable-attendance-esp32",
      image: "/assets/projects/smart-wearable-attendance-esp32.png",
    },
    {
      id: "proj-6",
      number: "06",
      title: "ADHD Diagnostic Modeling & fMRI Analysis",
      description:
        "A machine learning research project combining behavioral and neuroimaging data for ADHD classification. Explores PCA, SMOTE, SVM, Random Forest and XGBoost alongside fMRI-based analysis of sex-related brain connectivity patterns.",
      highlights: ["Top 10 Global", "WiDS Datathon 2025"],
      tech: ["Python", "Machine Learning", "XGBoost", "SVM", "PCA", "fMRI"],
      github: "https://github.com/aniiiket08/adhd-diagnostic-modeling-fmri",
      image: "/assets/projects/adhd-diagnostic-modeling-fmri.png",
    },
  ],
  blog: [
    {
      id: "blog-1",
      title: "Attention Rollout vs. Grad-CAM: Interpreting Vision Transformers in Medical Imaging",
      excerpt: "Why standard CNN saliency maps fail on self-attention blocks and how layer-wise relevance propagation illuminates transformer decisions on cellular biopsy tiles.",
      date: "OCT 2025",
      readTime: "6 min read",
      image: "/assets/projects/automated-prostate-cancer-detection.png",
    },
    {
      id: "blog-2",
      title: "NeuroSleep Digital Twin: Real-Time Physiological Time-Series Modeling",
      excerpt: "Predictive modeling and latent representation learning from continuous multi-channel polysomnography and electroencephalogram signals.",
      date: "NOV 2025",
      readTime: "8 min read",
      image: "/assets/projects/neurosleep-digital-twin.png",
    },
    {
      id: "blog-3",
      title: "Designing Low-Power Sensor Nodes with ESP32 and Deep Sleep Cycles",
      excerpt: "How to run an edge sensor node on battery power for 6+ months using ULP coprocessor wakeups, RTC memory caching and optimized radio bursts.",
      date: "DEC 2025",
      readTime: "5 min read",
      image: "/assets/projects/smart-wearable-attendance-esp32.png",
    },
  ],
};

export const PORTFOLIO_DATA = portfolioData;
