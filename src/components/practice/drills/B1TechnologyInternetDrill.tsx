// src/components/practice/drills/B1TechnologyInternetDrill.tsx
//
// Engine-backed drill for the B1 lesson `technology-internet`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/technologyInternetDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  TECHNOLOGY_INTERNET_DRILL_DATA,
  TECHNOLOGY_INTERNET_MODE_LABELS,
} from '../../../data/drills/b1/technologyInternetDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1TechnologyInternetDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1technologyinternet"
      title={'💻 Tehnologija i internet'}
      subtitle="Practice what the lesson taught"
      modeLabels={TECHNOLOGY_INTERNET_MODE_LABELS}
      data={TECHNOLOGY_INTERNET_DRILL_DATA}
      praise={{
        perfect: 'Savršeno! 🏆',
        good: 'Vrlo dobro! 💪',
        more: 'Još malo vježbe.',
      }}
      goBack={goBack}
      award={award}
    />
  );
}
