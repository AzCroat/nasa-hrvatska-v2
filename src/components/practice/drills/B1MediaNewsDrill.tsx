// src/components/practice/drills/B1MediaNewsDrill.tsx
//
// Engine-backed drill for the B1 lesson `media-news`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/mediaNewsDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  MEDIA_NEWS_DRILL_DATA,
  MEDIA_NEWS_MODE_LABELS,
} from '../../../data/drills/b1/mediaNewsDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1MediaNewsDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1medianews"
      title={'📰 Mediji i vijesti'}
      subtitle="Practice what the lesson taught"
      modeLabels={MEDIA_NEWS_MODE_LABELS}
      data={MEDIA_NEWS_DRILL_DATA}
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
