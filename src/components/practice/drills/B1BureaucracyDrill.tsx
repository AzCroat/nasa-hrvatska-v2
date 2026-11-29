// src/components/practice/drills/B1BureaucracyDrill.tsx
//
// Engine-backed drill for the B1 lesson `bureaucracy`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/bureaucracyDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  BUREAUCRACY_DRILL_DATA,
  BUREAUCRACY_MODE_LABELS,
} from '../../../data/drills/b1/bureaucracyDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1BureaucracyDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1bureaucracy"
      title={'🏛️ Šalter i uredi'}
      subtitle="Practice what the lesson taught"
      modeLabels={BUREAUCRACY_MODE_LABELS}
      data={BUREAUCRACY_DRILL_DATA}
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
