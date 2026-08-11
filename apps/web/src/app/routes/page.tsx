'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { RecommendationToggle } from '@/components/recommendation-toggle';

export default function RoutesPage() {
  const { t } = useLocale();
  const [recommendationMode, setRecommendationMode] = useState<'cheapest' | 'fastest' | 'balanced'>(
    'balanced'
  );

  return (
    <div className="flex-1 flex flex-col py-8 px-4">
      <div className="mx-auto max-w-4xl w-full">
        <h1 className="text-2xl font-bold mb-6">{t('routes.title')}</h1>

        {/* Recommendation Toggle */}
        <div className="mb-8">
          <RecommendationToggle
            value={recommendationMode}
            onChange={setRecommendationMode}
          />
        </div>

        {/* Route Results Placeholder */}
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card p-4 sm:p-6 animate-pulse">
              <div className="flex items-center justify-between mb-4">
                <div className="h-6 w-24 bg-muted rounded" />
                <div className="h-6 w-20 bg-muted rounded" />
              </div>
              <div className="space-y-3">
                <div className="h-4 w-full bg-muted rounded" />
                <div className="h-4 w-3/4 bg-muted rounded" />
                <div className="h-4 w-1/2 bg-muted rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
