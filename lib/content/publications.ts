export enum PublicationStatus {
  Accepted = 'accepted',
  Presented = 'presented',
  CopyrightPending = 'copyright-pending',
}

export enum PresentationType {
  Oral = 'oral',
  Presented = 'presented',
}

/** Display labels shared by the homepage, research explorer, and terminal. */
export const publicationStatusLabels: Record<PublicationStatus, string> = {
  [PublicationStatus.Accepted]: 'Accepted',
  [PublicationStatus.Presented]: 'Presented',
  [PublicationStatus.CopyrightPending]: 'IEEE copyright pending',
};

export const presentationLabels: Record<PresentationType, string> = {
  [PresentationType.Oral]: 'Oral presentation',
  [PresentationType.Presented]: 'Presented',
};

export interface Publication {
  slug: string;
  title: string;
  authors?: string[];
  venue: string;
  year: number;
  status: PublicationStatus;
  presentation?: PresentationType;
  topics: string[];
  methodology: string[];
  award?: string;
  paperId?: string;
  abstract?: string;
  doi?: string;
  url?: string;
}

export const publications: Publication[] = [
  {
    slug: 'intent-driven-ai-native-network-slicing-atsc',
    title: 'Intent-Driven AI-Native Network Slicing for Rural Broadcasting over ATSC 3.0/B2X: A Reinforcement Learning Approach',
    venue: 'WOCC 2026',
    year: 2026,
    status: PublicationStatus.Accepted,
    presentation: PresentationType.Oral,
    topics: ['AI-native networks', 'Network slicing', 'Rural broadcasting', 'ATSC 3.0/B2X'],
    methodology: ['Reinforcement learning', 'Intent-driven automation'],
    doi: '10.1109/wocc69802.2026.11556186',
  },
  {
    slug: 'uncertainty-aware-spatial-ev-adoption-india',
    title: 'Uncertainty-Aware Spatial Modeling of Electric Vehicle Adoption in India Using Bayesian and Machine Learning Techniques',
    venue: 'ICETEA 2026',
    year: 2026,
    status: PublicationStatus.Presented,
    presentation: PresentationType.Presented,
    topics: ['Electric vehicle adoption', 'Spatial modeling', 'Uncertainty quantification'],
    methodology: ['Bayesian modeling', 'Machine learning'],
    award: 'Best Paper in Section',
    paperId: '643',
  },
  {
    slug: 'reevaluating-cnn-filter-dimensions',
    title: 'Reevaluating CNN Filter Dimensions: Experimental Findings on CIFAR-10 and Fashion-MNIST for Modern Network Architectures',
    venue: '7th ICICV 2026',
    year: 2026,
    status: PublicationStatus.CopyrightPending,
    presentation: PresentationType.Oral,
    topics: ['Convolutional neural networks', 'CIFAR-10', 'Fashion-MNIST', 'Network architectures'],
    methodology: ['Controlled experiments on CNN filter dimensions', 'Benchmark evaluation'],
  },
];
