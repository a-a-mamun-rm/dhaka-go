'use client';

import { useLocale } from '@/hooks/use-locale';
import { Clock, Wallet, Scale } from 'lucide-react';

interface RecommendationToggleProps {
  value: 'cheapest' | 'fastest' | 'balanced';
  onChange: (value: 'cheapest' | 'fastest' | 'balanced') => void;
}

export function RecommendationToggle({ value, onChange }: RecommendationToggleProps) {
  const { t } = useLocale();

  const options = [
    {
      key: 'cheapest' as const,
      label: t('routes.cheapest'),
      icon: Wallet,
      description: 'Save money',
    },
    {
      key: 'fastest' as const,
      label: t('routes.fastest'),
      icon: Clock,
      description: 'Save time',
    },
    {
      key: 'balanced' as const,
      label: t('routes.balanced'),
      icon: Scale,
      description: 'Best overall',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map((option) => {
        const Icon = option.icon;
        const isSelected = value === option.key;
        return (
          <button
            key={option.key}
            onClick={() => onChange(option.key)}
            className={`card p-3 text-center transition-all ${
              isSelected
                ? 'ring-2 ring-primary bg-primary/5'
                : 'hover:bg-accent'
            }`}
          >
            <Icon className={`h-5 w-5 mx-auto mb-1 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
            <div className="text-sm font-medium">{option.label}</div>
            <div className="text-xs text-muted-foreground">{option.description}</div>
          </button>
        );
      })}
    </div>
  );
}
