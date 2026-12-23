export interface Education {
  degree: string;
  institution: string;
  location?: string;
  cgpa?: string;
}

export interface Profile {
  name: string;
  headline: string;
  positioning: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  education: Education[];
  researchInterests: string[];
}

export const profile: Profile = {
  name: 'Manas Sharma',
  headline: 'MSc Data and Computational Science at UCD',
  positioning: 'Research and engineering in reinforcement learning, explainable AI, and intelligent systems, based in Dublin.',
  location: 'Dublin, Ireland',
  email: 'manassharma8114@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/manas-sharma-516539407',
  githubUrl: 'https://github.com/Manas8114',
  education: [
    {
      degree: 'MSc Data and Computational Science',
      institution: 'University College Dublin (UCD)',
      location: 'Dublin, Ireland',
    },
    {
      degree: 'B.Tech in Data Science',
      institution: 'SRM Institute of Science & Technology',
      cgpa: '8.49/10',
    },
  ],
  researchInterests: [
    'Reinforcement Learning',
    'Explainable AI (XAI)',
    'Machine Learning Systems',
    'Intelligent Network Optimization',
    'AI-Native Communication Systems',
  ],
};
