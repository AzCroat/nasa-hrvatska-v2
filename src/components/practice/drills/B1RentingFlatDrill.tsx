// src/components/practice/drills/B1RentingFlatDrill.tsx
//
// Engine-backed drill for the B1 lesson `renting-flat`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/rentingFlatDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  RENTING_FLAT_DRILL_DATA,
  RENTING_FLAT_MODE_LABELS,
} from '../../../data/drills/b1/rentingFlatDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1RentingFlatDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1rentingflat"
      title={'🏠 Najam stana'}
      subtitle="Practice what the lesson taught"
      modeLabels={RENTING_FLAT_MODE_LABELS}
      data={RENTING_FLAT_DRILL_DATA}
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
