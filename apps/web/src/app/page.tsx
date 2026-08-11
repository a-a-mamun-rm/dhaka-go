'use client';

import { RouteSearchUI } from '@/components/route-search-ui';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Smart Route Intelligence for <span className="text-primary">Dhaka</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Multi-modal route recommendations. Find the best routes by time, cost, or balance.
            Voice-first. Bangla-native.
          </p>
        </div>

        {/* Route Search */}
        <RouteSearchUI />
      </section>

      {/* Features Section */}
      <section className="border-t py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Dhaka Go?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Multi-Modal Routing',
                description: 'Combine bus, metro, rickshaw, CNG, and walking for optimal routes.',
              },
              {
                title: 'Historical Patterns',
                description: 'Learn from millions of journeys to predict travel times accurately.',
              },
              {
                title: 'Bangla Voice',
                description: 'Search and navigate using voice commands in Bangla or English.',
              },
            ].map((feature) => (
              <div key={feature.title} className="card p-6">
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
