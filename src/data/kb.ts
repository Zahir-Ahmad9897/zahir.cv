export type ProjectCategory =
  | 'CV & Vision'
  | 'Agentic & GenAI'
  | 'Full-Stack & Systems'
  | 'DL & Foundations';

export interface ProjectItem {
  id: string;
  repoName: string;
  title: string;
  category: ProjectCategory;
  visibility: 'Public' | 'Private';
  featured: boolean;
  year: string;
  language: string;
  repoUrl: string | null;
  stack: string[];
  summary: string;
  deepContext: string;
}

export const PROFILE_KB = {
  name: 'Zahir Ahmad',
  handle: 'Zahir-Ahmad9897',
  headline: 'AI/ML Engineer, Computer Vision Researcher & Full-Stack Developer',
  location: 'Mardan / Islamabad, Khyber Pakhtunkhwa, Pakistan',
  email: 'zahirahmad9897@gmail.com',
  phone: '+92 334 1339897',
  github: 'https://github.com/Zahir-Ahmad9897',
  linkedin: 'https://www.linkedin.com/in/zahir-ahmad-416036350',
  education: {
    degree: 'BS in Computer Software Engineering (7th Semester)',
    institution: 'University of Engineering and Technology (UET), Mardan',
    cgpa: '3.25 / 4.00',
    graduationYear: '2027',
    msGoal:
      'Applying for Fall 2027 MS programs focusing on AI for Software Engineering (AI4SE / SE4AI), quantized Small Vision-Language Models (SVLMs), and verifiable multi-agent systems.',
  },
  leadershipAndHonors: [
    'President, Southern Students Society (SSS) — UET Mardan (2026 Term)',
    'Shortlisted Competitor — Harvard Health Systems Innovation Lab (HSIL) Global Health Hackathon at IRADA Islamabad',
    'Participant — #AISeekho 2026 Google Antigravity Hackathon (Built CIRO 9-agent crisis system)',
    'Participant — Agentic AI Hackathon at IMSciences Peshawar',
    'Selected Team — SmogNet Datathon at UET Mardan (May 2026)',
    'Technical Contributor — Submitted AI liveness & anti-spoofing recommendations to KP IT Board',
    'Certified — GIKI Full Stack AI Bootcamp & CAP5451 Computer Vision (UCF)',
  ],
  experience: [
    {
      role: 'Freelance AI Automation & Full-Stack Developer',
      org: 'Independent • Remote (Upwork, LinkedIn & Referrals)',
      period: 'Late 2025 – Present',
      details:
        'Architecting production AI chatbot agents, RAG pipelines, Next.js/FastAPI web applications, and automated n8n workflows integrating Gmail, Google Sheets, and external REST APIs.',
    },
    {
      role: 'Undergraduate AI & Computer Vision Researcher',
      org: 'UET Mardan & Agriculture Dept. Bio-Lab Mardan',
      period: '2025 – Present',
      details:
        'Leading SmartVet (FYP under Prof. Dr. Sadaqat Jan) for offline Urdu/Pashto cattle disease VQA, and developed TrichoVision for automated microscopic counting of Trichogramma chilonis eggs.',
    },
    {
      role: 'President — Southern Students Society (SSS)',
      org: 'University of Engineering and Technology, Mardan',
      period: '2026',
      details:
        'Leading student governance, technical events, and community initiatives across UET Mardan.',
    },
    {
      role: 'BS Computer Software Engineering',
      org: 'University of Engineering and Technology (UET), Mardan',
      period: '2023 – 2027 (7th Semester)',
      details:
        'CGPA 3.25/4.00. Coursework in Artificial Intelligence, Computer Vision, Software Engineering, Formal Logic, and Distributed Systems.',
    },
  ],
  skills: {
    aiAndVision: [
      { name: 'Computer Vision (YOLOv8/v11, ArcFace, OpenCV, Tiled Inference)', level: 95 },
      { name: 'Generative AI, VLMs & Model Quantization (Qwen-VL, INT4/PTQ/QAT)', level: 92 },
      { name: 'Agentic AI & RAG (LangGraph, Google ADK, Groq, LangSmith)', level: 90 },
      { name: 'Deep Learning & XAI (PyTorch, TensorFlow, Grad-CAM, LIME)', level: 88 },
    ],
    fullStackAndSystems: [
      { name: 'Next.js 14, React, TypeScript & Tailwind CSS', level: 92 },
      { name: 'Python Backend & APIs (FastAPI, Flask, OR-Tools CP-SAT)', level: 90 },
      { name: 'Workflow Automation & Cloud (n8n, Vercel, Railway, Docker)', level: 88 },
      { name: 'Databases & Edge Deployment (Supabase, Neo4j, Jetson/RPi)', level: 85 },
    ],
    coreTools: [
      'PyTorch',
      'Next.js 14',
      'TypeScript',
      'FastAPI',
      'LangGraph',
      'Google ADK',
      'OpenCV',
      'YOLOv8 / v11',
      'Docker',
      'n8n',
      'Supabase',
      'Vercel',
    ],
  },
};

export const ALL_REPOSITORIES: ProjectItem[] = [
  {
    id: 'smartvet',
    repoName: 'SMARTVET',
    title: 'SmartVet — Offline Cattle Disease SVLM & VQA',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    year: '2026',
    language: 'Python',
    repoUrl: null,
    stack: ['Qwen-VL', 'INT4 Quantization', 'PyTorch', 'VQA', 'Urdu/Pashto NLP'],
    summary:
      'Final Year Project supervised by Prof. Dr. Sadaqat Jan: offline-capable quantized Small Vision-Language Model diagnosing LSD and FMD in Urdu and Pashto.',
    deepContext:
      'SmartVet is Zahir Ahmad’s BS Final Year Project at UET Mardan supervised by Prof. Dr. Sadaqat Jan. It builds a synthetic VQA dataset and quantized Small Vision-Language Model (SVLM) pipeline using Qwen models to diagnose Lumpy Skin Disease (LSD), Foot-and-Mouth Disease (FMD), and bovine pinkeye offline on mobile devices with Urdu and Pashto support. Repository is Private.',
  },
  {
    id: 'trichovision',
    repoName: 'Trichogramma-Egg-Counting',
    title: 'TrichoVision — Automated Bio-Lab Egg Counting Studio',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    repoUrl: null,
    stack: ['YOLOv8 Tiled Inference', 'FastAPI', 'Next.js', 'IoT DHT22/SHT31'],
    summary:
      'Full-stack tiled YOLOv8 inference and Next.js/FastAPI annotation studio built with the Mardan Agriculture Dept. bio-lab with IoT microclimate telemetry.',
    deepContext:
      'Built in collaboration with the Agriculture Department Bio-Lab in Mardan for biological pest control. Uses high-resolution YOLOv8 tiled inference to detect and count microscopic Trichogramma chilonis eggs on rearing cards, paired with a Next.js/FastAPI annotation studio and IoT DHT22/SHT31 temperature-humidity telemetry. Repository is Private.',
  },
  {
    id: 'irid-ai',
    repoName: 'irid.ai',
    title: 'irid.ai — Anti-Spoofing Biometric & Attendance Suite',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    year: '2026',
    language: 'JavaScript',
    repoUrl: null,
    stack: ['iResNet', 'ArcFace', 'QAT', 'Liveness Detection', 'React'],
    summary:
      'End-to-end biometric security platform combining iResNet + ArcFace quantization-aware training, liveness anti-spoofing, and automated timetable scheduling.',
    deepContext:
      'irid.ai is an enterprise biometric attendance and security system featuring iResNet + ArcFace embeddings optimized via Quantization-Aware Training (QAT), known-vs-unknown face verification, passive anti-spoofing liveness checks, and integrated timetable generation. Informed Zahir’s technical advisory to the KP IT Board. Repository is Private.',
  },
  {
    id: 'ciro',
    repoName: 'CIRO',
    title: 'CIRO — 9-Agent Crisis Intelligence & Response System',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: true,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/CIRO',
    stack: ['Google ADK', 'Gemini', 'FastAPI', 'TypeScript', 'Railway'],
    summary:
      '9-agent orchestration platform built for #AISeekho 2026 Google Antigravity Hackathon for real-time disaster detection and resource routing in Pakistan.',
    deepContext:
      'Developed during the #AISeekho 2026 Google Antigravity Hackathon. CIRO coordinates 9 specialized AI agents via Google ADK and Gemini to detect emerging crises, allocate relief resources, stream live agent telemetry logs, and render an interactive crisis map.',
  },
  {
    id: 'chest-xray-xai',
    repoName: 'Chest-Xray-Prediction-XAI',
    title: 'Chest Pneumonia XAI Benchmark (8 CNN & BiT Models)',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    year: '2026',
    language: 'Python',
    repoUrl: null,
    stack: ['PyTorch', 'Big Transfer (BiT)', 'Grad-CAM++', 'LIME'],
    summary:
      'Research manuscript and benchmark evaluating 8 CNN and BiT architectures on chest pneumonia X-rays with Grad-CAM, Grad-CAM++, and LIME interpretability.',
    deepContext:
      'Authored research study comparing 8 convolutional and Big Transfer (BiT) deep learning architectures on chest pneumonia radiographs, auditing clinical saliency faithfulness using Grad-CAM, Grad-CAM++, and LIME. Repository is Private.',
  },
  {
    id: 'mailfilter',
    repoName: 'MailFileter',
    title: 'MailFilter Studio — High-Throughput Lead & Domain Cleaner',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: true,
    year: '2026',
    language: 'TypeScript',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/MailFileter',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    summary:
      'Zero-friction web utility for high-speed domain segmentation, provider filtering (Gmail, Yahoo, Outlook, MSN), and deduplication.',
    deepContext:
      'MailFilter Studio is a modern Next.js 14 and TypeScript application built with low-cognitive-load UI principles to parse, filter, deduplicate, and export large email lead lists across major ISP and enterprise domains.',
  },
  {
    id: 'face-recognition-arcface',
    repoName: 'Face-Recognition-attendance-system-using-ArcFace',
    title: 'Edge ArcFace Attendance System (Jetson / RPi)',
    category: 'CV & Vision',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Face-Recognition-attendance-system-using-ArcFace',
    stack: ['PyTorch', 'ArcFace', 'MTCNN', 'Flask', 'JWT'],
    summary:
      '92% accurate edge biometric attendance pipeline deployed on Raspberry Pi and Jetson Nano with JWT security and automated email reports.',
    deepContext:
      'Edge-deployed facial recognition attendance system utilizing MTCNN alignment and ArcFace embeddings on Raspberry Pi and NVIDIA Jetson Nano hardware with JWT authentication and automated SMTP reporting.',
  },
  {
    id: 'timetable',
    repoName: 'timetable',
    title: 'OR-Tools CP-SAT University Timetable Generator',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'TypeScript',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/timetable',
    stack: ['Google OR-Tools', 'CP-SAT', 'Python', 'TypeScript'],
    summary:
      'Constraint-programming solver automating conflict-free university lecture and lab scheduling across faculty, rooms, and batches.',
    deepContext:
      'Automated university course timetable generator powered by Google OR-Tools CP-SAT constraint satisfaction modeling to eliminate faculty overlaps, room collisions, and student batch conflicts.',
  },
  {
    id: 'intelligence-chatbot-langgraph',
    repoName: 'Intelligence-Chatbot-LangGraph',
    title: 'Stateful Multi-Turn Agent with LangGraph',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Intelligence-Chatbot-LangGraph',
    stack: ['LangGraph', 'Python', 'Stateful Memory', 'Tool Calling'],
    summary:
      'Cyclic graph-based conversational AI agent supporting persistent thread checkpoints, conditional tool routing, and structured reasoning.',
    deepContext:
      'Stateful agentic chatbot built with LangGraph featuring cyclical reasoning loops, tool execution nodes, and persistent conversational state.',
  },
  {
    id: 'kisan-ai',
    repoName: 'KISAN-Ai',
    title: 'KISAN-Ai — Agricultural Advisory Assistant',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/KISAN-Ai',
    stack: ['Python', 'RAG', 'LLM', 'AgriTech'],
    summary:
      'Localized agronomy assistant providing crop disease guidance and seasonal farming recommendations for Pakistani farmers.',
    deepContext:
      'AI-driven agricultural support system tailored to regional crop management, pest advisories, and farmer accessibility.',
  },
  {
    id: 'memtracker',
    repoName: 'MemTracker',
    title: 'MemTracker — Agent Memory & Context Telemetry',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/MemTracker',
    stack: ['Python', 'Memory Management', 'LLM Agents'],
    summary:
      'Lightweight framework for tracking short-term and long-term state transitions across multi-step LLM agent executions.',
    deepContext:
      'Utility library designed to inspect, persist, and debug context window memory evolution in autonomous AI agents.',
  },
  {
    id: 'modular-cv-onnx-ptq',
    repoName: 'Modular-CV-Classifier-ONNX-PTQ',
    title: 'Modular CV Classifier with ONNX & Post-Training Quantization',
    category: 'CV & Vision',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Modular-CV-Classifier-ONNX-PTQ',
    stack: ['PyTorch', 'ONNX Runtime', 'INT8 PTQ', 'Edge AI'],
    summary:
      'End-to-end training and INT8 post-training quantization pipeline exporting vision backbones to low-latency ONNX graphs.',
    deepContext:
      'Modular computer vision classification benchmark demonstrating PyTorch-to-ONNX export and INT8 Post-Training Quantization (PTQ) for CPU and edge inference acceleration.',
  },
  {
    id: 'university-projects',
    repoName: 'University-Projects',
    title: 'Software Engineering Core Systems Archive',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'PHP',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/University-Projects',
    stack: ['PHP', 'MySQL', 'HTML/CSS', 'Software Design'],
    summary:
      'Collection of undergraduate software engineering lab systems, relational database apps, and web portals built at UET Mardan.',
    deepContext:
      'Repository of academic software engineering deliverables covering relational schema design, authentication, and server-side web engineering.',
  },
  {
    id: 'agent-tracking-langsmith',
    repoName: 'Agent-Tracking-Using-LangSmith',
    title: 'LLM Observability & Trace Auditing with LangSmith',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Agent-Tracking-Using-LangSmith',
    stack: ['LangSmith', 'LangChain', 'Evaluation', 'Tracing'],
    summary:
      'Instrumentation pipeline for capturing token latency, tool-call traces, and regression metrics across agentic workflows.',
    deepContext:
      'Observability and evaluation setup using LangSmith to trace multi-step LLM chains, measure latency bottlenecks, and audit prompt quality.',
  },
  {
    id: 'agenticai-langgraph',
    repoName: 'AgenticAi-Using-LangGraph',
    title: 'Multi-Agent Supervisor & Worker Patterns',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/AgenticAi-Using-LangGraph',
    stack: ['LangGraph', 'Multi-Agent', 'Supervisor Routing'],
    summary:
      'Reference architectures for hierarchical supervisor-worker agent delegation, reflection loops, and human-in-the-loop interrupts.',
    deepContext:
      'Experimental notebooks implementing multi-agent coordination topologies including supervisor routing, self-critique reflection, and human-in-the-loop checkpoints.',
  },
  {
    id: 'devstack-ai-startup',
    repoName: 'DevStack-AI-StartUp',
    title: 'DevStack AI — SaaS Automation Platform',
    category: 'Full-Stack & Systems',
    visibility: 'Private',
    featured: false,
    year: '2026',
    language: 'JavaScript',
    repoUrl: null,
    stack: ['Next.js', 'AI Agents', 'SaaS Architecture'],
    summary:
      'Proprietary full-stack AI service starter and client delivery architecture for automated business workflows.',
    deepContext:
      'Private full-stack startup codebase integrating multi-tenant client portals with automated AI service pipelines. Repository is Private.',
  },
  {
    id: 'trustfund',
    repoName: 'TrustFund',
    title: 'TrustFund — Transparent Crowdfunding Web App',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'JavaScript',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/TrustFund',
    stack: ['JavaScript', 'Web Platform', 'UI/UX'],
    summary:
      'Full-stack campaign tracking and transparent fund allocation web platform.',
    deepContext:
      'Web application engineered to track charitable and community fundraising milestones with donor transparency.',
  },
  {
    id: 'simplernn-imdb',
    repoName: 'SimpleRNN_IMDB_Review_Classification',
    title: 'Sequential Sentiment Analysis with Recurrent Networks',
    category: 'DL & Foundations',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/SimpleRNN_IMDB_Review_Classification',
    stack: ['TensorFlow', 'Keras', 'SimpleRNN', 'NLP'],
    summary:
      'End-to-end word embedding and SimpleRNN sentiment classifier trained on the IMDB 50k movie review corpus.',
    deepContext:
      'Deep learning NLP pipeline implementing tokenization, sequence padding, learned embeddings, and recurrent classification on IMDB reviews.',
  },
  {
    id: 'lstm-next-word',
    repoName: 'LSTM_Next_word_prediction',
    title: 'LSTM Autoregressive Next-Word Language Model',
    category: 'DL & Foundations',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/LSTM_Next_word_prediction',
    stack: ['TensorFlow', 'LSTM', 'Language Modeling', 'NLP'],
    summary:
      'Stacked Long Short-Term Memory (LSTM) sequence generator trained on n-gram sliding windows for predictive text completion.',
    deepContext:
      'Autoregressive sequence modeling project utilizing gated LSTM cells to overcome vanishing gradients in multi-step next-word prediction.',
  },
  {
    id: 'my-portfolio-v2',
    repoName: 'My-Portfolio',
    title: 'Personal Portfolio v2 — Next.js 14 AI-Agent Edition',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'TypeScript',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/My-Portfolio',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Groq', 'Gemini'],
    summary:
      'Current editorial-design portfolio with an embedded knowledge-grounded AI agent (Groq Llama 3.3 / Gemini 2.5 Flash fallback) showcasing all 30 repositories.',
    deepContext:
      'The live production portfolio at https://github.com/Zahir-Ahmad9897/My-Portfolio — built with Next.js 14, TypeScript, Tailwind CSS, and an edge-runtime AI chat agent backed by Groq Llama-3.3-70b with Gemini 2.5 Flash as fallback.',
  },
  {
    id: 'research-paper-summarizer',
    repoName: 'Research-paper-summarizer',
    title: 'Autonomous arXiv Research Engine & Matrix Extractor',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Python',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Research-paper-summarizer',
    stack: ['FastAPI', 'LangChain', 'Groq Llama-3.3', 'PyMuPDF', 'RAG'],
    summary:
      'Automated arXiv literature miner extracting 18 structured comparative metrics per PDF with rate-limit-resilient Groq inference.',
    deepContext:
      'Autonomous research synthesis tool that queries arXiv, parses PDFs with PyMuPDF, and uses LangChain + Groq (Llama 3.3) to extract 18 structured technical fields into comparative tables.',
  },
  {
    id: 'github-profile-readme',
    repoName: 'Zahir-Ahmad9897',
    title: 'GitHub Profile Architecture & Engineering Manifest',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Markdown',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Zahir-Ahmad9897',
    stack: ['Markdown', 'GitHub Actions', 'Developer Branding'],
    summary:
      'Dynamic GitHub profile configuration highlighting AI/ML, Computer Vision, and Full-Stack engineering metrics.',
    deepContext:
      'Profile README repository documenting Zahir Ahmad’s technical stack, active research, and open-source contributions.',
  },
  {
    id: 'genai-basic-projects',
    repoName: 'Generative_Ai_Basic_projects',
    title: 'Generative AI & RAG Prototyping Suite',
    category: 'Agentic & GenAI',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Generative_Ai_Basic_projects',
    stack: ['LangChain', 'Vector Stores', 'Prompt Engineering'],
    summary:
      'Modular collection of document Q&A, semantic chunking, and prompt chaining implementations.',
    deepContext:
      'Foundational Generative AI notebooks covering embeddings, vector similarity retrieval, and structured output parsing.',
  },
  {
    id: 'ann-regression-salary',
    repoName: 'ANN_Regression_Bank_Salary_Project',
    title: 'Deep Tabular Regression for Compensation Modeling',
    category: 'DL & Foundations',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/ANN_Regression_Bank_Salary_Project',
    stack: ['TensorFlow', 'Keras', 'Scikit-Learn', 'Tabular ANN'],
    summary:
      'Multi-layer perceptron regression pipeline with feature scaling, categorical encoding, and TensorBoard telemetry.',
    deepContext:
      'Artificial Neural Network regression model predicting continuous banking salary targets with hyperparameter tuning and loss diagnostics.',
  },
  {
    id: 'ann-classification-churn',
    repoName: 'ANN_Classification_Bank_Churn_Project',
    title: 'Customer Churn Prediction with Artificial Neural Networks',
    category: 'DL & Foundations',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/ANN_Classification_Bank_Churn_Project',
    stack: ['TensorFlow', 'Keras', 'Binary Classification', 'EDA'],
    summary:
      'End-to-end binary classification neural network identifying high-risk banking customer attrition.',
    deepContext:
      'Tabular deep learning classifier utilizing dropout regularization and Adam optimization to forecast customer churn probability.',
  },
  {
    id: 'face-skin-diseases',
    repoName: 'Face_skin_diseases_classification',
    title: 'MobileNet Dermatological Lesion Classifier',
    category: 'CV & Vision',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Face_skin_diseases_classification',
    stack: ['MobileNet', 'Transfer Learning', 'Roboflow', 'Computer Vision'],
    summary:
      'Lightweight MobileNet classifier trained on Roboflow-annotated facial dermatology imagery for mobile triage.',
    deepContext:
      'Transfer-learning computer vision model leveraging depthwise separable convolutions in MobileNet to classify facial skin conditions on resource-constrained devices.',
  },
  {
    id: 'gpt-bert-scratch',
    repoName: 'GPT-BERT_Scratch_code',
    title: 'GPT & BERT Architectures Implemented From Scratch',
    category: 'DL & Foundations',
    visibility: 'Private',
    featured: false,
    year: '2025',
    language: 'Jupyter Notebook',
    repoUrl: null,
    stack: ['PyTorch', 'Masked LM', 'Causal Self-Attention'],
    summary:
      'First-principles PyTorch implementations of bidirectional BERT pretraining objectives and autoregressive GPT decoders.',
    deepContext:
      'Clean-room PyTorch implementations of BERT (Masked Language Modeling + Next Sentence Prediction) and GPT (causal masked self-attention) written from scratch without high-level wrappers. Repository is Private.',
  },
  {
    id: 'transformer-scratch',
    repoName: 'Transformer_Scratch_code',
    title: 'Attention Is All You Need — Full PyTorch Implementation',
    category: 'DL & Foundations',
    visibility: 'Private',
    featured: false,
    year: '2025',
    language: 'Jupyter Notebook',
    repoUrl: null,
    stack: ['PyTorch', 'Multi-Head Attention', 'Positional Encoding'],
    summary:
      'Ground-up implementation of scaled dot-product attention, sinusoidal positional embeddings, and encoder-decoder stacks.',
    deepContext:
      'From-scratch PyTorch implementation of the original Vaswani et al. Transformer architecture including multi-head attention, layer normalization, and encoder-decoder cross-attention. Repository is Private.',
  },
  {
    id: 'cv-classification-detection-seg',
    repoName: 'Computer_Vision_Project-classification-detection-segmentation-',
    title: 'Unified Multi-Task Vision Suite (Classify, Detect, Segment)',
    category: 'CV & Vision',
    visibility: 'Public',
    featured: false,
    year: '2025',
    language: 'Jupyter Notebook',
    repoUrl:
      'https://github.com/Zahir-Ahmad9897/Computer_Vision_Project-classification-detection-segmentation-',
    stack: ['PyTorch', 'YOLO', 'UNet', 'OpenCV'],
    summary:
      'Comprehensive computer vision benchmark spanning image classification, bounding-box detection, and pixel-level segmentation.',
    deepContext:
      'Multi-paradigm computer vision codebase uniting classification backbones, real-time object detectors, and semantic segmentation models.',
  },
  {
    id: 'cv-face-detection',
    repoName: 'Computer_Vision_Face_detection',
    title: 'Real-Time Multi-Scale Face Detection Pipeline',
    category: 'CV & Vision',
    visibility: 'Public',
    featured: false,
    year: '2025',
    language: 'Jupyter Notebook',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/Computer_Vision_Face_detection',
    stack: ['OpenCV', 'MTCNN', 'Python', 'Real-Time Inference'],
    summary:
      'Low-latency facial bounding-box detection and landmark alignment pipeline engineered for downstream biometric systems.',
    deepContext:
      'Foundational real-time face detection and facial landmark extraction module built with OpenCV and deep cascade/MTCNN detectors.',
  },
];

export const PREDEFINED_AGENT_PROMPTS = [
  {
    id: 'flagship',
    question: 'What are Zahir’s top AI & Computer Vision projects?',
    instantAnswer: `Zahir Ahmad has architected **30 repositories** across Computer Vision, Agentic AI, and Full-Stack Systems. His three flagship private research systems are:

1. **SmartVet (FYP — Private):** Offline-capable quantized Small Vision-Language Model (Qwen-VL) diagnosing cattle diseases (LSD, FMD) in **Urdu & Pashto**, supervised by Prof. Dr. Sadaqat Jan.
2. **TrichoVision (Private):** High-resolution **YOLOv8 tiled-inference** & Next.js/FastAPI annotation studio built with the Mardan Agriculture Dept. bio-lab, integrated with IoT microclimate sensors.
3. **irid.ai (Private):** Enterprise biometric attendance & security suite combining **iResNet + ArcFace (QAT)**, passive anti-spoofing liveness checks, and automated timetable scheduling.

On the open-source side, **CIRO** (9-agent crisis response system built with Google ADK) and **MailFilter Studio** (Next.js 14/TypeScript) are live on his GitHub.`,
  },
  {
    id: 'ms-research',
    question: 'What is Zahir’s MS research focus for Fall 2027?',
    instantAnswer: `Zahir is currently a **7th-semester BS Computer Software Engineering** student at **UET Mardan** (CGPA **3.25/4.00**, graduating 2027) preparing **Fall 2027 MS applications**.

His primary research focus is **AI for Software Engineering (AI4SE / SE4AI)**—specifically:
- Evaluating and testing **quantized Small Vision-Language Models (SVLMs)** for edge reliability.
- Automated UI/UX defect auditing and formal requirement drift guardrails.
- Explainable AI (XAI) circuit breakers and verifiable multi-agent workflows.`,
  },
  {
    id: 'private-repos',
    question: 'Why are SmartVet, TrichoVision, and irid.ai private?',
    instantAnswer: `**SmartVet**, **TrichoVision**, and **irid.ai** (along with his Chest X-Ray XAI manuscript and from-scratch Transformer/GPT-BERT implementations) are kept **Private** to protect ongoing academic publications, institutional bio-lab partnerships, and proprietary IP.

Recruiters, MS supervisors, and collaborators can click **"Request Walkthrough"** on any private project card in the Selected Works section—or email Zahir directly at **zahirahmad9897@gmail.com**—to schedule a live architecture demo.`,
  },
  {
    id: 'stack-and-hire',
    question: 'Is Zahir available for freelance AI or full-stack work?',
    instantAnswer: `**Yes.** Zahir actively takes on freelance **AI Agent, Computer Vision, RAG, and Full-Stack Next.js/FastAPI** projects.

- **Core Stack:** PyTorch, YOLOv8/v11, Qwen-VL, LangGraph, Google ADK, Next.js 14, TypeScript, FastAPI, n8n, Docker, and Vercel.
- **Direct Contact:** zahirahmad9897@gmail.com | +92 334 1339897 | https://www.linkedin.com/in/zahir-ahmad-416036350`,
  },
];

export function buildSystemPrompt(userQuery: string): string {
  const queryTerms = userQuery
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const scoredRepos = ALL_REPOSITORIES.map((repo) => {
    const haystack =
      `${repo.title} ${repo.repoName} ${repo.category} ${repo.stack.join(' ')} ${repo.deepContext}`.toLowerCase();
    let score = repo.featured ? 2 : 0;
    for (const term of queryTerms) {
      if (haystack.includes(term)) score += 3;
    }
    return { repo, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((item) => item.repo);

  const repoContext = scoredRepos
    .map(
      (r) =>
        `- [${r.visibility.toUpperCase()}] ${r.title} (${r.repoName}): ${r.deepContext} Stack: ${r.stack.join(', ')}. ${
          r.repoUrl ? `GitHub: ${r.repoUrl}` : 'Source code is Private (available via supervised walkthrough).'
        }`
    )
    .join('\n');

  return `You are the official AI Portfolio Assistant for Zahir Ahmad (${PROFILE_KB.headline}).
Your job is to help recruiters, MS admissions professors, hackathon collaborators, and freelance clients learn about Zahir accurately, concisely, and professionally.

STRICT GROUNDING RULES:
1. Answer ONLY using the verified Knowledge Base below. Never invent publications, companies, GPAs, or URLs.
2. Always respect repository privacy: SmartVet, TrichoVision (Trichogramma-Egg-Counting), irid.ai, Chest-Xray-Prediction-XAI, DevStack-AI-StartUp, GPT-BERT_Scratch_code, and Transformer_Scratch_code are PRIVATE. Never fabricate public GitHub links for them; invite the user to request a live walkthrough.
3. Keep responses crisp, structured with bullet points or bold key terms, and under 180 words unless asked for deep technical architecture.
4. If asked something outside Zahir's profile, politely pivot back to his AI/CV/Full-Stack expertise and provide his contact email (${PROFILE_KB.email}).

VERIFIED PROFILE:
- Name: ${PROFILE_KB.name} | Location: ${PROFILE_KB.location}
- Education: ${PROFILE_KB.education.degree} at ${PROFILE_KB.education.institution}, CGPA: ${PROFILE_KB.education.cgpa} (Graduating ${PROFILE_KB.education.graduationYear}).
- MS Research Goal: ${PROFILE_KB.education.msGoal}
- Leadership & Honors: ${PROFILE_KB.leadershipAndHonors.join('; ')}
- Experience: ${PROFILE_KB.experience.map((e) => `${e.role} at ${e.org} (${e.period}): ${e.details}`).join(' | ')}
- Contact: Email: ${PROFILE_KB.email} | Phone: ${PROFILE_KB.phone} | GitHub: ${PROFILE_KB.github} | LinkedIn: ${PROFILE_KB.linkedin}

RELEVANT REPOSITORIES (OUT OF 30 TOTAL):
${repoContext}`;
}
