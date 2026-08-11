'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { formatCurrency, formatDuration, getTransportModeIcon, getTransportModeColor } from '@/lib/utils';
import { Clock, Wallet, ChevronRight, Timer, TrendingUp } from 'lucide-react';

interface RouteStep {
  mode: string;
  description: string;
  duration: number;
  cost: number;
  distance: string;
}

interface RouteOption {
  id: string;
  totalDuration: number;
  totalCost: number;
  steps: RouteStep[];
  isRecommended: boolean;
}

interface RouteResultsUIProps {
  routes: RouteOption[];
  from: string;
  to: string;
}

export function RouteResultsUI({ routes, from, to }: RouteResultsUIProps) {
  const { t } = useLocale();
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {from} → {to}
        </h1>
        <p className="text-muted-foreground mt-1">
          {routes.length} route{routes.length !== 1 ? 's' : ''} found
        </p>
      </div>

      <div className="space-y-4">
        {routes.map((route) => (
          <div
            key={route.id}
            className={`card overflow-hidden transition-all ${
              selectedRoute === route.id ? 'ring-2 ring-primary' : ''
            }`}
          >
            {/* Route Summary */}
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  {route.isRecommended && (
                    <span className="badge bg-primary/10 text-primary">
                      {t('routes.balanced')}
                    </span>
                  )}
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">{formatDuration(route.totalDuration)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Wallet className="h-4 w-4" />
                    <span className="font-medium">{formatCurrency(route.totalCost)}</span>
                  </div>
                  <button
                    onClick={() =>
                      setSelectedRoute(selectedRoute === route.id ? null : route.id)
                    }
                    className="btn btn-outline"
                  >
                    {selectedRoute === route.id ? 'Hide' : 'View Details'}
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        selectedRoute === route.id ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Route Steps */}
            {selectedRoute === route.id && (
              <div className="border-t bg-muted/50 p-4 sm:p-6">
                <div className="space-y-4">
                  {route.steps.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${getTransportModeColor(step.mode)} text-white text-sm`}>
                          {getTransportModeIcon(step.mode)}
                        </div>
                        {index < route.steps.length - 1 && (
                          <div className="h-8 w-0.5 bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{step.description}</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Timer className="h-3 w-3" />
                            {formatDuration(step.duration)}
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {step.distance}
                          </span>
                          <span>{formatCurrency(step.cost)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
