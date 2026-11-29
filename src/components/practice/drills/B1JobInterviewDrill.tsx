// src/components/practice/drills/B1JobInterviewDrill.tsx
//
// Engine-backed drill for the B1 lesson `job-interview`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/jobInterviewDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  JOB_INTERVIEW_DRILL_DATA,
  JOB_INTERVIEW_MODE_LABELS,
} from '../../../data/drills/b1/jobInterviewDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1JobInterviewDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1jobinterview"
      title={'💼 Razgovor za posao'}
      subtitle="Practice what the lesson taught"
      modeLabels={JOB_INTERVIEW_MODE_LABELS}
      data={JOB_INTERVIEW_DRILL_DATA}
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
