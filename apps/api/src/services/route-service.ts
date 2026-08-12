import { prisma } from '../utils/prisma';
import type { RouteOption, RouteSearchInput, RouteHistory, RecommendationMode } from '@dhaka-go/shared';

// ── Mock Route Data ──
// In production, this calls the route-engine Python service
const MOCK_ROUTES: RouteOption[] = [
  {
    id: 'route-1',
    totalDuration: 52,
    totalCost: 65,
    isRecommended: true,
    confidence: 0.94,
    steps: [
      { mode: 'walk', description: 'Walk to Gulistan Bus Stop', duration: 3, cost: 0, distance: '200m' },
      { mode: 'bus', description: 'Bus 293 from Gulistan to Mohakhali', duration: 25, cost: 20, distance: '8km', from: 'Gulistan', to: 'Mohakhali' },
      { mode: 'walk', description: 'Walk to Metro Station', duration: 2, cost: 0, distance: '150m' },
      { mode: 'metro', description: 'Metro from Mohakhali to Farmgate', duration: 12, cost: 30, distance: '5km', from: 'Mohakhali', to: 'Farmgate' },
      { mode: 'rickshaw', description: 'Rickshaw to final destination', duration: 10, cost: 15, distance: '1.5km' },
    ],
  },
  {
    id: 'route-2',
    totalDuration: 45,
    totalCost: 120,
    isRecommended: false,
    confidence: 0.88,
    steps: [
      { mode: 'rickshaw', description: 'Rickshaw to Farmgate', duration: 15, cost: 30, distance: '2km' },
      { mode: 'bus', description: 'Bus 4 from Farmgate to Mohakhali', duration: 20, cost: 15, distance: '7km', from: 'Farmgate', to: 'Mohakhali' },
      { mode: 'walk', description: 'Walk to destination', duration: 10, cost: 0, distance: '800m' },
    ],
  },
  {
    id: 'route-3',
    totalDuration: 68,
    totalCost: 35,
    isRecommended: false,
    confidence: 0.91,
    steps: [
      { mode: 'walk', description: 'Walk to Gulistan Bus Stand', duration: 5, cost: 0, distance: '300m' },
      { mode: 'bus', description: 'Bus 2 from Gulistan to Mohakhali', duration: 40, cost: 15, distance: '10km', from: 'Gulistan', to: 'Mohakhali' },
      { mode: 'bus', description: 'Bus 9 from Mohakhali to Farmgate', duration: 18, cost: 10, distance: '5km', from: 'Mohakhali', to: 'Farmgate' },
      { mode: 'walk', description: 'Walk to destination', duration: 5, cost: 0, distance: '300m' },
    ],
  },
];

export async function searchRoutes(input: RouteSearchInput): Promise<{
  routes: RouteOption[];
  from: string;
  to: string;
}> {
  // In production: call route-engine service
  // For now, return mock data slightly adjusted by mode
  const sorted = [...MOCK_ROUTES].sort((a, b) => {
    switch (input.mode) {
      case 'cheapest': return a.totalCost - b.totalCost;
      case 'fastest': return a.totalDuration - b.totalDuration;
      case 'balanced': return (a.totalCost + a.totalDuration) - (b.totalCost + b.totalDuration);
      default: return 0;
    }
  });

  // Mark first as recommended
  const routes = sorted.map((r, i) => ({ ...r, isRecommended: i === 0 }));

  return {
    routes,
    from: input.from,
    to: input.to,
  };
}

export async function saveRouteHistory(
  userId: string,
  from: string,
  to: string,
  mode: string,
  route: RouteOption,
): Promise<RouteHistory> {
  const savedMode = (mode || 'balanced') as RecommendationMode;
  const history = await prisma.routeHistory.create({
    data: {
      userId,
      from,
      to,
      mode: savedMode,
      routeJson: JSON.parse(JSON.stringify(route)),
    },
  });

  return {
    id: history.id,
    userId: history.userId,
    from: history.from,
    to: history.to,
    mode: savedMode,
    route,
    createdAt: history.createdAt.toISOString(),
  };
}

export async function getRouteHistory(userId: string, limit = 20): Promise<RouteHistory[]> {
  const histories = await prisma.routeHistory.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });

  return histories.map((h) => ({
    id: h.id,
    userId: h.userId,
    from: h.from,
    to: h.to,
    mode: h.mode as RecommendationMode,
    route: h.routeJson as unknown as RouteOption,
    createdAt: h.createdAt.toISOString(),
  }));
}

export async function checkDailySearchLimit(userId: string): Promise<{ allowed: boolean; remaining: number }> {
  const subscription = await prisma.userSubscription.findFirst({
    where: { userId, status: 'active' },
    orderBy: { createdAt: 'desc' },
  });

  const planId = subscription?.planId || 'free';

  // Free plan: 5 searches/day. Others: unlimited
  if (planId !== 'free') {
    return { allowed: true, remaining: 1000 };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const count = await prisma.routeHistory.count({
    where: {
      userId,
      createdAt: { gte: today, lt: tomorrow },
    },
  });

  const maxSearches = 5;
  const remaining = Math.max(0, maxSearches - count);
  return { allowed: remaining > 0, remaining };
}