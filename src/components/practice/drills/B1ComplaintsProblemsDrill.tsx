// src/components/practice/drills/B1ComplaintsProblemsDrill.tsx
//
// Engine-backed drill for the B1 lesson `complaints-problems`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/complaintsProblemsDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  COMPLAINTS_PROBLEMS_DRILL_DATA,
  COMPLAINTS_PROBLEMS_MODE_LABELS,
} from '../../../data/drills/b1/complaintsProblemsDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1ComplaintsProblemsDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1complaintsproblems"
      title={'😤 Žalbe i problemi'}
      subtitle="Practice what the lesson taught"
      modeLabels={COMPLAINTS_PROBLEMS_MODE_LABELS}
      data={COMPLAINTS_PROBLEMS_DRILL_DATA}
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
