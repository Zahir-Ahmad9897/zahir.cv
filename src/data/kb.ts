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
  isResearch?: boolean;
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
  researchFocus: [
    'SmartVet: Offline cattle disease diagnostic VQA using INT4 quantized Small Vision-Language Models (Qwen-VL) with Urdu and Pashto local language support.',
    'TrichoVision: High-precision YOLOv8 tiled-inference automated egg counting system for biological pest control with the Agriculture Dept. Bio-Lab Mardan.',
    'Chest Pneumonia XAI: Comprehensive explainable AI benchmark evaluating 8 deep architectures (CNNs & Big Transfer) using Grad-CAM, Grad-CAM++, and LIME interpretability.',
  ],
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
        'Leading 3 core research systems: SmartVet (supervised by Prof. Dr. Sadaqat Jan), TrichoVision for automated bio-lab counting, and Chest Pneumonia XAI clinical auditing benchmark.',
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

// 6 Core Featured Projects on main UI, rest loaded under 'Show More'
export const ALL_REPOSITORIES: ProjectItem[] = [
  // 1. Research Project 1
  {
    id: 'smartvet',
    repoName: 'SMARTVET',
    title: 'SmartVet — Offline Cattle Disease SVLM & VQA',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    isResearch: true,
    year: '2026',
    language: 'Python',
    repoUrl: null,
    stack: ['Qwen-VL', 'INT4 Quantization', 'PyTorch', 'VQA', 'Urdu/Pashto NLP'],
    summary:
      'Research Project (FYP) supervised by Prof. Dr. Sadaqat Jan: offline-capable quantized Small Vision-Language Model diagnosing cattle diseases in Urdu & Pashto.',
    deepContext:
      'SmartVet is Zahir Ahmad’s primary BS Final Year Research Project at UET Mardan supervised by Prof. Dr. Sadaqat Jan. It builds a specialized multi-modal VQA dataset and an INT4 quantized Small Vision-Language Model (SVLM) pipeline leveraging Qwen backbones to identify Lumpy Skin Disease (LSD), Foot-and-Mouth Disease (FMD), and bovine ocular disorders offline on edge devices with Urdu and Pashto reasoning.',
  },
  // 2. Research Project 2
  {
    id: 'trichovision',
    repoName: 'Trichogramma-Egg-Counting',
    title: 'TrichoVision — Automated Bio-Lab Egg Counting Studio',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    isResearch: true,
    year: '2026',
    language: 'TypeScript',
    repoUrl: null,
    stack: ['YOLOv8 Tiled Inference', 'FastAPI', 'Next.js', 'IoT DHT22/SHT31'],
    summary:
      'Research collaboration with Agriculture Dept. Bio-Lab Mardan: high-resolution tiled YOLOv8 micro-egg detection paired with an automated annotation studio.',
    deepContext:
      'Engineered in direct partnership with the Agriculture Department Bio-Lab in Mardan for biological pest control. Employs tiled high-resolution YOLOv8 inference to automate counting of microscopic Trichogramma chilonis parasitoid eggs on host cards, complete with an interactive Next.js/FastAPI studio and IoT microclimate telemetry.',
  },
  // 3. Research Project 3
  {
    id: 'chest-xray-xai',
    repoName: 'Chest-Xray-Prediction-XAI',
    title: 'Chest Pneumonia XAI Benchmark (8 CNN & BiT Models)',
    category: 'CV & Vision',
    visibility: 'Private',
    featured: true,
    isResearch: true,
    year: '2026',
    language: 'Python',
    repoUrl: null,
    stack: ['PyTorch', 'Big Transfer (BiT)', 'Grad-CAM++', 'LIME'],
    summary:
      'Research benchmark evaluating 8 deep convolutional & Big Transfer (BiT) architectures on chest radiographs with clinical saliency interpretability.',
    deepContext:
      'Academic research study comparing 8 deep convolutional and Big Transfer (BiT) architectures on chest pneumonia radiographs, auditing clinical saliency faithfulness using Grad-CAM, Grad-CAM++, and LIME interpretability techniques to verify model decision bounds.',
  },
  // 4. Flagship Open Source Agentic Project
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
      '9-agent crisis response platform built for #AISeekho 2026 Google Antigravity Hackathon for real-time disaster detection and resource allocation.',
    deepContext:
      'Developed during the #AISeekho 2026 Google Antigravity Hackathon. CIRO coordinates 9 specialized AI agents via Google ADK and Gemini to detect emerging crises, allocate relief resources, stream live agent telemetry logs, and render an interactive crisis map.',
  },
  // 5. Flagship Biometric Security Project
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
      'Biometric attendance platform combining iResNet + ArcFace QAT, passive anti-spoofing liveness checks, and automated scheduling.',
    deepContext:
      'Enterprise biometric security system featuring iResNet + ArcFace embeddings optimized via Quantization-Aware Training (QAT), known-vs-unknown face verification, passive anti-spoofing liveness checks, and timetable generation. Informed technical advisory to KP IT Board.',
  },
  // 6. Flagship Full-Stack Production Utility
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
      'Zero-friction web utility for high-speed domain segmentation, provider filtering (Gmail, Yahoo, Outlook), and lead deduplication.',
    deepContext:
      'MailFilter Studio is a Next.js 14 and TypeScript application built with low-cognitive-load UI principles to parse, filter, deduplicate, and export large email lead lists across major enterprise domains.',
  },
  // Remaining 24 Projects (Loaded seamlessly in Show More / All)
  {
    id: 'zahir-cv-portfolio',
    repoName: 'zahir.cv',
    title: 'Zahir Ahmad Portfolio — Next.js 14 AI Agent Edition',
    category: 'Full-Stack & Systems',
    visibility: 'Public',
    featured: false,
    year: '2026',
    language: 'TypeScript',
    repoUrl: 'https://github.com/Zahir-Ahmad9897/zahir.cv',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Groq', 'Gemini'],
    summary:
      'Current live production portfolio with embedded AI assistant, dual light/dark editorial theme, and comprehensive project archive.',
    deepContext:
      'Production portfolio site featuring responsive editorial aesthetics, dual theme switching with zero FOUC, edge runtime API chat route with Groq Llama 3.3 and Gemini fallback.',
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
      '92% accurate edge biometric attendance pipeline deployed on Raspberry Pi and Jetson Nano with automated reports.',
    deepContext:
      'Edge-deployed facial recognition attendance system utilizing MTCNN alignment and ArcFace embeddings on Raspberry Pi and NVIDIA Jetson Nano hardware.',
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
      'Constraint-programming solver automating conflict-free university lecture and lab scheduling.',
    deepContext:
      'Automated course timetable generator powered by Google OR-Tools CP-SAT constraint satisfaction modeling to eliminate faculty overlaps and room collisions.',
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
      'Cyclic graph-based conversational AI agent supporting persistent thread checkpoints and conditional tool routing.',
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
      'Localized agronomy assistant providing crop disease guidance and seasonal farming recommendations.',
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
      'Lightweight framework for tracking state transitions across multi-step LLM agent executions.',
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
      'Instrumentation pipeline capturing token latency, tool-call traces, and regression metrics.',
    deepContext:
      'Observability and evaluation setup using LangSmith to trace multi-step LLM chains and measure latency bottlenecks.',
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
      'Reference architectures for hierarchical supervisor-worker agent delegation and reflection loops.',
    deepContext:
      'Experimental notebooks implementing multi-agent coordination topologies including supervisor routing and self-critique reflection.',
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
      'Automated arXiv literature miner extracting 18 structured comparative metrics per PDF with Groq inference.',
    deepContext:
      'Autonomous research synthesis tool that queries arXiv, parses PDFs with PyMuPDF, and uses LangChain + Groq (Llama 3.3) to extract 18 structured technical fields into comparative tables.',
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
      'Private full-stack startup codebase integrating multi-tenant client portals with automated AI service pipelines.',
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
      'End-to-end word embedding and SimpleRNN sentiment classifier trained on the IMDB 50k corpus.',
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
      'Stacked LSTM sequence generator trained on n-gram sliding windows for predictive text completion.',
    deepContext:
      'Autoregressive sequence modeling project utilizing gated LSTM cells to overcome vanishing gradients in multi-step next-word prediction.',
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
      'First-principles PyTorch implementations of bidirectional BERT and autoregressive GPT decoders.',
    deepContext:
      'Clean-room PyTorch implementations of BERT (Masked Language Modeling + Next Sentence Prediction) and GPT (causal masked self-attention) written from scratch without high-level wrappers.',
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
      'Ground-up implementation of scaled dot-product attention and encoder-decoder stacks.',
    deepContext:
      'From-scratch PyTorch implementation of the original Vaswani et al. Transformer architecture including multi-head attention and layer normalization.',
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
      'Computer vision benchmark spanning image classification, bounding-box detection, and pixel segmentation.',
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
      'Low-latency facial bounding-box detection and landmark alignment pipeline for downstream biometrics.',
    deepContext:
      'Real-time face detection and facial landmark extraction module built with OpenCV and cascade/MTCNN detectors.',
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
      'Lightweight MobileNet classifier trained on Roboflow-annotated facial dermatology imagery.',
    deepContext:
      'Transfer-learning vision model leveraging depthwise separable convolutions in MobileNet to classify facial skin conditions.',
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
      'Multi-layer perceptron regression pipeline with feature scaling and loss diagnostics.',
    deepContext:
      'Artificial Neural Network regression model predicting continuous banking salary targets with hyperparameter tuning.',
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
      'Binary classification neural network identifying high-risk customer attrition.',
    deepContext:
      'Tabular deep learning classifier utilizing dropout regularization and Adam optimization to forecast customer churn.',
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
      'Collection of undergraduate software engineering lab systems and portals at UET Mardan.',
    deepContext:
      'Repository of academic software engineering deliverables covering relational schema design and authentication.',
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
      'Dynamic GitHub profile configuration highlighting AI/ML and engineering metrics.',
    deepContext:
      'Profile README repository documenting technical stack, research focus, and open-source projects.',
  },
];

export const PREDEFINED_AGENT_PROMPTS = [
  {
    id: 'about-zahir',
    question: 'Who is Zahir Ahmad?',
    instantAnswer: `Zahir Ahmad is a **7th-semester BS Computer Software Engineering** student at **UET Mardan** (CGPA **3.25/4.00**, graduating 2027) and President of the Southern Students Society (SSS).

He is an **AI/ML Engineer, Computer Vision Researcher, and Full-Stack Developer** specializing in:
- **3 Core Research Projects:** SmartVet (Offline VLM), TrichoVision (Microscopic Tiled CV), and Chest Pneumonia XAI.
- **Agentic & GenAI Systems:** Multi-agent architectures (CIRO 9-Agent), LangGraph, and RAG pipelines.
- **Full-Stack Engineering:** High-performance Next.js 14, TypeScript, FastAPI, and Docker deployments.
- **Future Direction:** Preparing Fall 2027 MS applications in **AI for Software Engineering (AI4SE / SE4AI)**.`,
  },
  {
    id: 'research-projects',
    question: 'What are Zahir’s 3 main research projects?',
    instantAnswer: `Zahir has engineered **3 primary research projects**:

1. **SmartVet (FYP — Private):**
   - **Focus:** Offline-capable quantized Small Vision-Language Model (Qwen-VL INT4) diagnosing cattle diseases (Lumpy Skin Disease, Foot-and-Mouth Disease, Pinkeye).
   - **Innovation:** Native bilingual reasoning in **Urdu and Pashto** directly on resource-constrained mobile hardware. Supervised by **Prof. Dr. Sadaqat Jan**.

2. **TrichoVision (Bio-Lab Collaboration — Private):**
   - **Focus:** High-resolution **tiled YOLOv8 inference** for automated counting of microscopic *Trichogramma chilonis* eggs on host cards.
   - **Impact:** Engineered in collaboration with the **Agriculture Dept. Bio-Lab in Mardan** for biological pest control, paired with an interactive Next.js/FastAPI studio and IoT microclimate telemetry.

3. **Chest Pneumonia XAI Benchmark (Research Manuscript — Private):**
   - **Focus:** Systematic auditing of **8 deep architectures** (CNN backbones and Big Transfer / BiT models) on pneumonia radiographs.
   - **Innovation:** Evaluates clinical saliency faithfulness using **Grad-CAM, Grad-CAM++, and LIME** to establish reliable clinical guardrails.`,
  },
  {
    id: 'ms-research',
    question: 'What are his Fall 2027 MS research plans?',
    instantAnswer: `Zahir is applying for **Fall 2027 MS programs** in **AI for Software Engineering (AI4SE / SE4AI)**.

His research direction explores:
- Testing, evaluating, and bounding **quantized Small Vision-Language Models (SVLMs)** for edge safety.
- Automated defect and security auditing in UI/UX and multi-modal software systems.
- Explainable AI (XAI) circuit breakers and verification frameworks for autonomous multi-agent software.`,
  },
  {
    id: 'freelance-hire',
    question: 'Can I hire Zahir for freelance AI or Full-Stack work?',
    instantAnswer: `**Yes.** Zahir is actively available for contract and freelance engineering roles across:
- **Computer Vision & VLM Pipelines:** YOLOv8/v11, edge quantization, document/image parsing.
- **Agentic AI & RAG:** Multi-agent workflows with LangGraph, Google ADK, and Groq/Gemini LLM integrations.
- **Full-Stack Apps:** Fast, production-ready Next.js 14 and FastAPI web platforms.

**Contact:**
- 📧 Email: **zahirahmad9897@gmail.com**
- 📱 Phone: **+92 334 1339897**
- 💼 LinkedIn: [linkedin.com/in/zahir-ahmad-416036350](https://www.linkedin.com/in/zahir-ahmad-416036350)`,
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
    let score = repo.featured ? 3 : 0;
    if (repo.isResearch) score += 4;
    for (const term of queryTerms) {
      if (haystack.includes(term)) score += 3;
    }
    return { repo, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((item) => item.repo);

  const repoContext = scoredRepos
    .map(
      (r) =>
        `- [${r.visibility.toUpperCase()}${r.isResearch ? ' | RESEARCH' : ''}] ${r.title}: ${r.deepContext} Stack: ${r.stack.join(', ')}. ${
          r.repoUrl ? `Link: ${r.repoUrl}` : 'Code is Private (request live walkthrough via email).'
        }`
    )
    .join('\n');

  return `You are Zahir Ahmad's official AI Portfolio Assistant.
Your goal is to answer questions about Zahir Ahmad, his 3 main research projects (SmartVet, TrichoVision, Chest Pneumonia XAI), his open-source work, technical skills, and Fall 2027 MS research plans accurately, professionally, and concisely.

CORE IDENTITY & FACTS ABOUT ZAHIR:
- Name: ${PROFILE_KB.name} | Location: ${PROFILE_KB.location}
- Degree: ${PROFILE_KB.education.degree} at ${PROFILE_KB.education.institution} (CGPA: ${PROFILE_KB.education.cgpa}, Graduating ${PROFILE_KB.education.graduationYear}).
- Leadership: ${PROFILE_KB.leadershipAndHonors[0]}
- 3 Core Research Projects:
  1) SmartVet: Offline cattle disease diagnostic VLM (Qwen-VL INT4) with Urdu & Pashto VQA, supervised by Prof. Dr. Sadaqat Jan.
  2) TrichoVision: High-res tiled YOLOv8 micro-egg counter with Agriculture Dept. Bio-Lab Mardan + IoT sensors.
  3) Chest Pneumonia XAI: 8-model CNN & BiT benchmark with Grad-CAM, Grad-CAM++, and LIME interpretability.
- Open Source Highlights: CIRO (9-agent crisis response built with Google ADK), MailFilter Studio (Next.js 14).
- MS Research: Fall 2027 applications focused on AI4SE (AI for Software Engineering) and SVLM edge reliability.
- Contact: Email ${PROFILE_KB.email} | Phone ${PROFILE_KB.phone} | GitHub ${PROFILE_KB.github} | LinkedIn ${PROFILE_KB.linkedin}

RELEVANT PROJECT REPOSITORIES:
${repoContext}

STRICT INSTRUCTIONS:
1. Speak in first/third person as Zahir's AI Assistant ("Zahir is...", "He developed...").
2. Answer specifically based on the facts above. If asked about his research, highlight SmartVet, TrichoVision, and Chest Pneumonia XAI.
3. Keep answers crisp, structured with bullet points and bold highlights, typically under 150 words.
4. For private research repositories, explain that code walkthroughs can be scheduled by emailing ${PROFILE_KB.email}.`;
}
