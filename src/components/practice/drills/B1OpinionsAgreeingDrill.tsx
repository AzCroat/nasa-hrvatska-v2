// src/components/practice/drills/B1OpinionsAgreeingDrill.tsx
//
// Engine-backed drill for the B1 lesson `opinions-agreeing`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/opinionsAgreeingDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  OPINIONS_AGREEING_DRILL_DATA,
  OPINIONS_AGREEING_MODE_LABELS,
} from '../../../data/drills/b1/opinionsAgreeingDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1OpinionsAgreeingDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1opinionsagreeing"
      title={'🗣️ Mišljenje i slaganje'}
      subtitle="Practice what the lesson taught"
      modeLabels={OPINIONS_AGREEING_MODE_LABELS}
      data={OPINIONS_AGREEING_DRILL_DATA}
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
