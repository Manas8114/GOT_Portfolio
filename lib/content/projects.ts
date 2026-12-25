export interface ProjectMetric {
  value: string;
  label: string;
  baseline?: string;
  unit?: string;
  hardware?: string;
  conditions?: string;
}

export interface Project {
  slug: string;
  title: string;
  featured: boolean;
  summary: string;
  problem: string;
  approach: string;
  architecture: string[];
  documentedResults: string[];
  technologies: string[];
  evidence: string[];
  metrics: ProjectMetric[];
  repositoryUrl?: string;
  demoUrl?: string;
}

export interface ArchiveProject {
  slug: string;
  featured: false;
  title: string;
  summary: string;
  technologies: string[];
  repositoryUrl: string;
}

export const featuredProjects: Project[] = [
  {
    slug: 'trust-rl-plus-plus',
    title: 'TRUST-RL++',
    featured: true,
    summary: 'Safe, explainable reinforcement learning for 6G network optimisation.',
    problem: 'Network optimisation agents must act effectively while remaining safe, inspectable, and accountable to human operators.',
    approach: 'PPO/MAPPO policies are wrapped in a three-tier safety shield and paired with SHAP, counterfactual, and tree explanations plus a five-component trust score.',
    architecture: ['PPO/MAPPO policy layer', 'CBF safety tier', 'Lyapunov safety tier', 'Human-in-the-loop tier', 'Explanation and trust scoring layer'],
    documentedResults: ['Three-tier CBF, Lyapunov, and human-in-the-loop safety shield documented.', 'Five-component trust score documented.'],
    technologies: ['PPO', 'MAPPO', 'SHAP', 'Counterfactual explanations', 'Reinforcement learning'],
    evidence: ['Safety shield design', 'Explanation methods', 'Trust score components'],
    metrics: [],
    repositoryUrl: 'https://github.com/Manas8114/TRUST-RL',
  },
  {
    slug: 'bayesopt-cuda',
    title: 'BayesOpt-CUDA',
    featured: true,
    summary: 'GPU-accelerated Bayesian optimisation with a custom tiled RBF covariance kernel.',
    problem: 'Bayesian optimisation covariance computations become a bottleneck when repeated at GPU scale.',
    approach: 'A tiled 16x16 RBF covariance kernel and FP16 mixed precision accelerate the covariance workload. The kernel-level tiled-kernel claim and the FP16 mixed-precision claim are kept distinct.',
    architecture: ['Tiled 16x16 RBF covariance kernel', 'FP16 mixed-precision path', 'PyTorch baseline comparison'],
    documentedResults: ['Tiled kernel documented at 3.26x over baseline PyTorch.', 'FP16 mixed precision documented at 2.21x speed-up on RTX 5080 / Blackwell.'],
    technologies: ['CUDA', 'PyTorch', 'Bayesian optimisation', 'FP16 mixed precision', 'RBF kernels'],
    evidence: ['Documented kernel benchmark', 'Documented mixed-precision benchmark'],
    metrics: [
      { value: '3.26', label: 'Tiled 16x16 RBF covariance kernel speed-up', baseline: 'PyTorch', unit: 'x', conditions: 'Kernel-level' },
      { value: '2.21', label: 'FP16 mixed-precision speed-up', unit: 'x', hardware: 'RTX 5080 / Blackwell' },
    ],
    repositoryUrl: 'https://github.com/Manas8114/BayesOpt-CUDA',
  },
  {
    slug: 'astra',
    title: 'ASTRA',
    featured: true,
    summary: 'O-RAN xApp for autonomous 5G RAN self-healing.',
    problem: 'Manual network operations centre response to RAN faults is documented against a 2-3 day baseline.',
    approach: 'ASTRA detects and classifies faults, simulates the response in a digital twin, then heals through the E2 interface, using Elastic Weight Consolidation against forgetting.',
    architecture: ['O-RAN xApp', 'Fault detection and classification', 'Digital-twin simulation', 'E2 healing interface', 'Kubernetes-deployed CI/CD pipeline'],
    documentedResults: ['Detect, classify, digital-twin simulate, and E2-heal documented in approximately 11.4 seconds.', 'Manual NOC baseline documented at 2-3 days.'],
    technologies: ['O-RAN', 'xApp', 'E2 interface', 'Elastic Weight Consolidation', 'Kubernetes', 'CI/CD'],
    evidence: ['Documented healing time', 'Documented manual baseline', 'Kubernetes CI/CD pipeline'],
    metrics: [
      { value: '11.4', label: 'Approximate detect-to-heal time', baseline: '2-3 day manual NOC baseline', unit: 'seconds', conditions: 'Documented end-to-end self-healing sequence' },
    ],
    repositoryUrl: 'https://github.com/Manas8114/ASTRA',
  },
  {
    slug: 'causalml-prod',
    title: 'CausalML-Prod',
    featured: true,
    summary: 'Production causal-inference platform from identification through sensitivity analysis.',
    problem: 'Causal estimates need identification, estimation, refutation, and sensitivity checks before they can support production decisions.',
    approach: 'The platform covers identification, ATE/IPW/DML estimation, refutation tests, and E-value sensitivity analysis behind a FastAPI service with a Streamlit DAG editor.',
    architecture: ['Identification layer', 'ATE/IPW/DML estimation', 'Refutation tests', 'E-value sensitivity analysis', 'FastAPI service', 'Streamlit DAG editor'],
    documentedResults: ['Identification, estimation, refutation, and sensitivity workflow documented.', 'Docker, Kubernetes, and GitHub Actions delivery documented.'],
    technologies: ['Causal inference', 'DML', 'IPW', 'FastAPI', 'Streamlit', 'Docker', 'Kubernetes', 'GitHub Actions'],
    evidence: ['Documented estimation methods', 'Documented refutation and sensitivity analysis', 'Documented deployment pipeline'],
    metrics: [],
    repositoryUrl: 'https://github.com/Manas8114/CausalML-Prod',
  },
  {
    slug: 'alpha-evolve-v2',
    title: 'Alpha Evolve v2.0',
    featured: true,
    summary: 'Privacy-first multi-agent healthcare-provider validator.',
    problem: 'Healthcare-provider records need validation without compromising the privacy of the underlying data.',
    approach: 'A LangGraph and LangChain multi-agent workflow validates providers with privacy-first design, shipped as a finalist project with Docker and GitHub Actions CI.',
    architecture: ['LangGraph multi-agent workflow', 'LangChain agent tooling', 'Privacy-first validation layer', 'Docker packaging', 'GitHub Actions CI'],
    documentedResults: ['Finalist project documented.', 'Shipped with Docker and GitHub Actions CI.'],
    technologies: ['LangGraph', 'LangChain', 'Multi-agent systems', 'Docker', 'GitHub Actions'],
    evidence: ['Finalist status', 'Documented CI pipeline'],
    metrics: [],
    repositoryUrl: 'https://github.com/Manas8114/alphaevolve-provider-validator',
  },
  {
    slug: 'hate-speech-detection',
    title: 'Hate-Speech Detection',
    featured: true,
    summary: 'End-to-end NLP pipeline combining TF-IDF, SVM, and a DistilBERT fine-tune.',
    problem: 'Hate-speech classification needs a pipeline that spans classical features and transformer fine-tuning with measurable quality.',
    approach: 'TF-IDF features with an SVM baseline are combined with a DistilBERT fine-tune in an end-to-end pipeline built during the Personifwy @ 1stop internship.',
    architecture: ['TF-IDF feature pipeline', 'SVM classifier', 'DistilBERT fine-tune', 'Internal benchmark evaluation'],
    documentedResults: ['Documented at F1 = 0.85 on an internal benchmark.'],
    technologies: ['NLP', 'TF-IDF', 'SVM', 'DistilBERT', 'Transformers'],
    evidence: ['Documented internal benchmark result', 'Internship context: Personifwy @ 1stop'],
    metrics: [
      { value: '0.85', label: 'F1 score', unit: 'F1', conditions: 'Internal benchmark during the Personifwy @ 1stop internship' },
    ],
  },
];

export const archiveProjects: ArchiveProject[] = [
  { slug: 'uncertainty-aware-ev-adoption-analysis', featured: false, title: 'Uncertainty-Aware EV Adoption Analysis', summary: 'Bayesian hierarchical model with spatial ICAR for EV adoption prediction with rigorous uncertainty quantification.', technologies: ['Python', 'PyMC', 'Bayesian Statistics', 'Spatial Modeling', 'Next.js'], repositoryUrl: 'https://github.com/Manas8114/Uncertainty-Aware-EV-Adoption-Analysis' },
  { slug: 'intent-driven-atsc-slicing', featured: false, title: 'Intent-Driven ATSC Slicing', summary: 'AI-native network slicing for rural broadcasting over ATSC 3.0. Built for ITU FG-AINN Build-a-thon 4.0.', technologies: ['TypeScript', 'Next.js', 'FastAPI', 'Network Simulation', 'AI/ML'], repositoryUrl: 'https://github.com/Manas8114/intent-driven-atsc-slicing' },
  { slug: 'a-q-legal-system', featured: false, title: 'A-Q Legal System', summary: 'Domain-specific NLP system for legal document analysis and question answering.', technologies: ['Python', 'Transformers', 'NLP', 'LangChain'], repositoryUrl: 'https://github.com/Manas8114/A-Q_legal' },
  { slug: 'ai-traffic-management-system', featured: false, title: 'AI Traffic Management System', summary: 'Real-time traffic optimization using ML models for intelligent signal control.', technologies: ['Python', 'TensorFlow', 'Reinforcement Learning', 'OpenCV'], repositoryUrl: 'https://github.com/Manas8114/AI-traffic-management-system' },
  { slug: 'pii-detection-web3', featured: false, title: 'PII Detection with Web3', summary: 'Privacy-preserving PII detection system with Web3 blockchain integration and IPFS storage.', technologies: ['HTML', 'JavaScript', 'Web3', 'NLP', 'IPFS'], repositoryUrl: 'https://github.com/Manas8114/Pii-web3' },
  { slug: 'multi-agent-etl-pipeline', featured: false, title: 'Multi-Agent ETL Pipeline', summary: 'ETL pipeline automation system powered by multi-agent architecture for intelligent data processing.', technologies: ['Python', 'Multi-Agent', 'Data Engineering', 'Automation'], repositoryUrl: 'https://github.com/Manas8114/ETL-Pipeline-Automation-System-with-Multi-Agent-Architecture' },
  { slug: 'explainable-ai-loan-system', featured: false, title: 'Explainable AI Loan System', summary: 'XAI-powered loan approval system with SHAP explainability and transparent decision-making.', technologies: ['Python', 'XAI', 'SHAP', 'Scikit-learn', 'Streamlit'], repositoryUrl: 'https://github.com/Manas8114/XAI_loan_system' },
  { slug: 'deep-learning-library-engine', featured: false, title: 'Deep Learning Library Engine', summary: 'Custom deep learning library engine for model building, training, and fine-tuning.', technologies: ['Python', 'Deep Learning', 'NumPy', 'Neural Networks'], repositoryUrl: 'https://github.com/Manas8114/DLL_Engine' },
];

// Structured measurements consumed by CudaBenchmarkExplorer. The validator
// locks these and the summary metrics above to the documented claims.
export interface CudaBenchmarkMeasurement {
  id: 'kernel' | 'fp16';
  scope: string;
  measurement: string;
  chartLabel: string;
  value: number;
  baseline: string;
  hardware: string;
  conditions: string;
}

export const bayesOptCudaMeasurements: readonly CudaBenchmarkMeasurement[] = [
  {
    id: 'kernel',
    scope: 'Kernel-level',
    measurement: 'Tiled 16x16 RBF covariance kernel speed-up',
    chartLabel: 'Kernel-level',
    value: 3.26,
    baseline: 'PyTorch',
    hardware: 'Not documented',
    conditions: 'Kernel-level scope; hardware not documented',
  },
  {
    id: 'fp16',
    scope: 'FP16 mixed precision',
    measurement: 'FP16 mixed-precision speed-up',
    chartLabel: 'FP16 mixed precision',
    value: 2.21,
    baseline: 'Not documented',
    hardware: 'RTX 5080 / Blackwell',
    conditions: 'FP16 mixed precision; baseline not documented',
  },
];

