export interface SkillItem {
  name: string;
  relatedProjectSlugs: string[];
  relatedPublicationSlugs: string[];
}

export interface SkillCategory {
  slug: string;
  title: string;
  items: SkillItem[];
}

const item = (name: string, relatedProjectSlugs: string[] = [], relatedPublicationSlugs: string[] = []): SkillItem => ({
  name,
  relatedProjectSlugs,
  relatedPublicationSlugs,
});

export const skillCategories: SkillCategory[] = [
  {
    slug: 'languages',
    title: 'Languages',
    items: [
      item('Python', ['bayesopt-cuda', 'causalml-prod', 'hate-speech-detection']),
      item('SQL', ['causalml-prod']),
      item('TypeScript', ['intent-driven-atsc-slicing']),
      item('JavaScript', ['pii-detection-web3']),
    ],
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning and AI',
    items: [
      item('Reinforcement Learning', ['trust-rl-plus-plus', 'ai-traffic-management-system'], ['intent-driven-ai-native-network-slicing-atsc']),
      item('Deep Learning', ['deep-learning-library-engine'], ['reevaluating-cnn-filter-dimensions']),
      item('Explainable AI / SHAP', ['trust-rl-plus-plus', 'explainable-ai-loan-system']),
      item('NLP and Transformers', ['hate-speech-detection', 'a-q-legal-system']),
      item('Bayesian Modeling', ['bayesopt-cuda', 'uncertainty-aware-ev-adoption-analysis'], ['uncertainty-aware-spatial-ev-adoption-india']),
      item('Causal Inference', ['causalml-prod']),
      item('Scikit-learn', ['hate-speech-detection', 'explainable-ai-loan-system']),
      item('PyTorch', ['bayesopt-cuda'], ['reevaluating-cnn-filter-dimensions']),
    ],
  },
  {
    slug: 'data-science',
    title: 'Data Science',
    items: [
      item('Pandas', ['causalml-prod', 'hate-speech-detection']),
      item('NumPy', ['deep-learning-library-engine']),
      item('Statistical Analysis', ['uncertainty-aware-ev-adoption-analysis'], ['uncertainty-aware-spatial-ev-adoption-india']),
      item('Spatial Modeling', ['uncertainty-aware-ev-adoption-analysis'], ['uncertainty-aware-spatial-ev-adoption-india']),
    ],
  },
  {
    slug: 'systems-and-deployment',
    title: 'Systems and Deployment',
    items: [
      item('CUDA', ['bayesopt-cuda']),
      item('FastAPI', ['causalml-prod', 'intent-driven-atsc-slicing']),
      item('Docker', ['causalml-prod', 'alpha-evolve-v2']),
      item('Kubernetes', ['astra', 'causalml-prod']),
      item('GitHub Actions', ['causalml-prod', 'alpha-evolve-v2']),
      item('LangGraph and LangChain', ['alpha-evolve-v2', 'a-q-legal-system']),
      item('O-RAN xApps', ['astra']),
    ],
  },
  {
    slug: 'tools',
    title: 'Tools',
    items: [
      item('Git', ['causalml-prod', 'alpha-evolve-v2']),
      item('Linux', ['bayesopt-cuda', 'astra']),
      item('Next.js', ['uncertainty-aware-ev-adoption-analysis', 'intent-driven-atsc-slicing']),
      item('Streamlit', ['causalml-prod', 'explainable-ai-loan-system']),
    ],
  },
];
