// src/components/practice/drills/B1EnvironmentNatureDrill.tsx
//
// Engine-backed drill for the B1 lesson `environment-nature`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/environmentNatureDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  ENVIRONMENT_NATURE_DRILL_DATA,
  ENVIRONMENT_NATURE_MODE_LABELS,
} from '../../../data/drills/b1/environmentNatureDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1EnvironmentNatureDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1environmentnature"
      title={'🌿 Okoliš i priroda'}
      subtitle="Practice what the lesson taught"
      modeLabels={ENVIRONMENT_NATURE_MODE_LABELS}
      data={ENVIRONMENT_NATURE_DRILL_DATA}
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
