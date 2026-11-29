// src/components/practice/drills/B1FoodCookingDrill.tsx
//
// Engine-backed drill for the B1 lesson `food-cooking`, built from Razgovarajte s nama A2-B1. The content is in
// ../../../data/drills/b1/foodCookingDrill. Lazy-loaded so the bank stays off the first-paint path (firstPaintGraph).

import React from 'react';
import ModeDrill from '../ModeDrill';
import {
  FOOD_COOKING_DRILL_DATA,
  FOOD_COOKING_MODE_LABELS,
} from '../../../data/drills/b1/foodCookingDrill';

interface Props {
  goBack: () => void;
  award?: (xp: number, celebrate?: boolean, activityType?: string) => void;
}

export default function B1FoodCookingDrill({ goBack, award }: Props) {
  return (
    <ModeDrill
      id="b1foodcooking"
      title={'🍳 Hrana i kuhanje'}
      subtitle="Practice what the lesson taught"
      modeLabels={FOOD_COOKING_MODE_LABELS}
      data={FOOD_COOKING_DRILL_DATA}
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
