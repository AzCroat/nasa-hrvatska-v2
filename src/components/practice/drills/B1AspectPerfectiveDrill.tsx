// src/components/practice/drills/B1AspectPerfectiveDrill.tsx
//
// Engine-backed drill for the B1 lesson `aspect-perfective`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/aspectPerfectiveDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  ASPECT_PERFECTIVE_DRILL_DATA,
  ASPECT_PERFECTIVE_MODE_LABELS,
} from '../../../data/drills/b1/aspectPerfectiveDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1AspectPerfectiveDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1aspectperfective"
      title={'✅ Svršeni vid'}
      subtitle="Practice what the lesson taught"
      modeLabels={ASPECT_PERFECTIVE_MODE_LABELS}
      data={ASPECT_PERFECTIVE_DRILL_DATA}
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
