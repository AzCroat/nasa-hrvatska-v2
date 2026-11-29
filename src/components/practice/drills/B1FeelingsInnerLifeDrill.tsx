// src/components/practice/drills/B1FeelingsInnerLifeDrill.tsx
//
// Engine-backed drill for the B1 lesson `feelings-inner-life`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/feelingsInnerLifeDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  FEELINGS_INNER_LIFE_DRILL_DATA,
  FEELINGS_INNER_LIFE_MODE_LABELS,
} from '../../../data/drills/b1/feelingsInnerLifeDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1FeelingsInnerLifeDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1feelingsinnerlife"
      title={'💗 Osjećaji'}
      subtitle="Practice what the lesson taught"
      modeLabels={FEELINGS_INNER_LIFE_MODE_LABELS}
      data={FEELINGS_INNER_LIFE_DRILL_DATA}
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
