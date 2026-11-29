// src/components/practice/drills/B1AspectImperfectiveDrill.tsx
//
// Engine-backed drill for the B1 lesson `aspect-imperfective`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/aspectImperfectiveDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  ASPECT_IMPERFECTIVE_DRILL_DATA,
  ASPECT_IMPERFECTIVE_MODE_LABELS,
} from '../../../data/drills/b1/aspectImperfectiveDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1AspectImperfectiveDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1aspectimperfective"
      title={'⏳ Nesvršeni vid'}
      subtitle="Practice what the lesson taught"
      modeLabels={ASPECT_IMPERFECTIVE_MODE_LABELS}
      data={ASPECT_IMPERFECTIVE_DRILL_DATA}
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
