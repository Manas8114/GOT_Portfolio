export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Note {
  slug: string;
  title: string;
  /** Shorter title used for the social card, where space is limited. */
  cardTitle: string;
  summary: string;
  /** ISO date (yyyy-mm-dd) the note was published. */
  date: string;
  topics: string[];
  relatedProjectSlugs: string[];
  sections: NoteSection[];
  /** Things a reader might assume the note proves, listed so the boundary stays visible. */
  notClaimed: string[];
}

export const notes: Note[] = [
  {
    slug: 'three-tier-safety-shield-trust-rl',
    title: 'Wrapping a PPO policy in a three-tier safety shield',
    cardTitle: 'Three-tier safety shield',
    summary:
      'How TRUST-RL++ keeps learning, safety, and human governance in separate layers, and why the RL playground on this site is a teaching aid rather than evidence.',
    date: '2026-12-25',
    topics: ['Reinforcement learning', 'Safety', 'Explainable AI'],
    relatedProjectSlugs: ['trust-rl-plus-plus'],
    sections: [
      {
        heading: 'The problem with a policy on its own',
        paragraphs: [
          'A reinforcement-learning agent optimising a 6G network can raise its reward while taking actions an operator would never approve. TRUST-RL++ was built around that gap: the PPO or MAPPO policy is not the only thing standing between a decision and the network.',
        ],
      },
      {
        heading: 'Three tiers between policy and action',
        paragraphs: [
          'The documented safety shield has three tiers, in order from the policy outward:',
        ],
        bullets: [
          'CBF safety tier',
          'Lyapunov safety tier',
          'Human-in-the-loop tier',
        ],
      },
      {
        heading: 'Explanations and a trust score',
        paragraphs: [
          'On top of the policy and shield, the project documents SHAP, counterfactual, and tree explanations and pairs them with a five-component trust score. This note stops at the count of components, because their individual names and weights are not documented on this site.',
          'The public repository README describes the stack as safe, explainable, and human-governed reinforcement learning infrastructure for real-time network optimisation. The repository is linked from the TRUST-RL++ case study.',
        ],
      },
      {
        heading: 'About the playground on this site',
        paragraphs: [
          'The TRUST-RL++ case study includes an illustrative reinforcement-learning playground: a six-by-six Q-learning grid with a fixed start, a fixed goal, and epsilon-greedy exploration. Obstacles can be repainted with a click, or with the arrow keys and Space.',
          'It is a teaching aid for watching value updates after the maze changes. It is not research evidence, it does not run the TRUST-RL++ policy or environment, and it does not show TRUST-RL++ results.',
        ],
      },
    ],
    notClaimed: [
      'No numeric performance result for TRUST-RL++ is claimed; none is documented on this site.',
      'The names or weights of the five trust-score components are not claimed here.',
      'The playground does not reproduce the TRUST-RL++ environment, policy, or safety shield.',
      'No claim is made that the three tiers are sufficient for any specific network or deployment.',
    ],
  },
  {
    slug: 'tiling-rbf-covariance-kernel',
    title: 'Tiling an RBF covariance kernel, and keeping two speed-ups apart',
    cardTitle: 'Tiling an RBF kernel, two speed-ups',
    summary:
      'Why the BayesOpt-CUDA 3.26x kernel-level result and the 2.21x FP16 result stay as two separate measurements instead of one headline number.',
    date: '2026-12-25',
    topics: ['CUDA', 'Bayesian optimisation', 'Performance'],
    relatedProjectSlugs: ['bayesopt-cuda'],
    sections: [
      {
        heading: 'The bottleneck',
        paragraphs: [
          'Bayesian optimisation repeats covariance computations across candidate points. At GPU scale that inner workload becomes the bottleneck, which is where BayesOpt-CUDA starts.',
        ],
      },
      {
        heading: 'What was built and what was measured',
        paragraphs: [
          'The project documents two changes: a tiled 16x16 RBF covariance kernel, and an FP16 mixed-precision path. Each change has its own measurement:',
        ],
        bullets: [
          'Kernel-level result: tiled 16x16 RBF covariance kernel, 3.26x over a PyTorch baseline. Hardware is not documented for this measurement.',
          'FP16 mixed precision: 2.21x speed-up on RTX 5080 / Blackwell. The comparison baseline is not documented for this measurement.',
        ],
      },
      {
        heading: 'Why the two figures stay separate',
        paragraphs: [
          'Each measurement has its own scope, and each is missing a different piece of context. Putting them in one sentence or multiplying them together would imply a combined pipeline result that was never measured.',
          'The case-study metrics table therefore gives each figure its own row, its own baseline, its own hardware, and its own conditions, and leaves the gaps labelled as not documented rather than filling them in.',
        ],
      },
      {
        heading: 'What the benchmark explorer shows',
        paragraphs: [
          'The interactive CUDA benchmark explorer on the case study plots exactly the two measurements from the metrics table in visual form. It does not add, average, or extrapolate any measurements.',
        ],
      },
    ],
    notClaimed: [
      'No end-to-end Bayesian optimisation speed-up is claimed; the 3.26x figure is kernel-level only.',
      'No hardware is claimed for the 3.26x measurement because none is documented.',
      'No comparison baseline is claimed for the 2.21x FP16 measurement because none is documented.',
      'The two figures are not multiplied or combined into a single speed-up.',
    ],
  },
  {
    slug: 'astra-detect-to-heal-loop',
    title: 'ASTRA detect-to-heal loop, with the clock where it was documented',
    cardTitle: 'ASTRA detect-to-heal loop',
    summary:
      'The four documented stages of the ASTRA self-healing sequence, the one end-to-end timing that was recorded, and the stage durations that were not.',
    date: '2026-12-25',
    topics: ['O-RAN', '5G', 'Self-healing'],
    relatedProjectSlugs: ['astra'],
    sections: [
      {
        heading: 'An O-RAN xApp for self-healing RAN',
        paragraphs: [
          'ASTRA is an O-RAN xApp for autonomous 5G radio access network self-healing. It detects and classifies faults, simulates a response in a digital twin, then heals through the E2 interface. Elastic Weight Consolidation is used against forgetting, and the project ships with Kubernetes deployment and a CI/CD pipeline.',
        ],
      },
      {
        heading: 'The loop, stage by stage',
        paragraphs: [
          'The documented sequence has four stages, run in order:',
        ],
        bullets: [
          'Detect the fault',
          'Classify the fault',
          'Simulate the response in the digital twin',
          'Heal through the E2 interface',
        ],
      },
      {
        heading: 'What the timing covers',
        paragraphs: [
          'The single documented timing is approximately 11.4 seconds for the end-to-end detect, classify, simulate, and heal sequence. The manual network operations centre baseline is documented at 2-3 days.',
          'Intermediate stage durations were not documented, so this note and the interactive timeline do not divide the 11.4 seconds between the four stages. Comparing the end-to-end figure with the manual baseline is the only timing comparison shown.',
        ],
      },
      {
        heading: 'Using the interactive timeline',
        paragraphs: [
          'The timeline on the ASTRA case study plays through the four stages in order so the sequence and the end-to-end figure sit beside the manual baseline. The stages are not drawn to a time scale, because the per-stage data needed to do so was never recorded.',
        ],
      },
    ],
    notClaimed: [
      'No per-stage duration is claimed; intermediate timings were not documented.',
      'The interactive timeline is not drawn to a time scale.',
      'No claim is made about healing performance outside the documented sequence.',
      'No further speed comparison is calculated beyond the documented 11.4 seconds against 2-3 days.',
    ],
  },
];

const WORDS_PER_MINUTE = 200;

export function noteReadingMinutes(note: Note): number {
  const words = [
    note.title,
    note.summary,
    ...note.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...note.notClaimed,
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const noteDateFormatter = new Intl.DateTimeFormat('en-IE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatNoteDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? isoDate : noteDateFormatter.format(parsed);
}
