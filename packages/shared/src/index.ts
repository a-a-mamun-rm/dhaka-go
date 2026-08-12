// ============================================================
// Dhaka Go — Shared Types & Constants
// ============================================================

// --- Transport Modes ---
export type TransportMode = 'bus' | 'metro' | 'rickshaw' | 'cng' | 'bike' | 'uber' | 'walk';

export const TRANSPORT_MODES: TransportMode[] = [
  'bus', 'metro', 'rickshaw', 'cng', 'bike', 'uber', 'walk',
];

export const TRANSPORT_MODE_LABELS: Record<TransportMode, string> = {
  bus: 'Bus',
  metro: 'Metro',
  rickshaw: 'Rickshaw',
  cng: 'CNG',
  bike: 'Bike',
  uber: 'Uber / Pathao',
  walk: 'Walk',
};

// --- Recommendation Modes ---
export type RecommendationMode = 'cheapest' | 'fastest' | 'balanced';

// --- Locale ---
export type Locale = 'en' | 'bn';

// --- User ---
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatarUrl?: string;
  preferredTransport?: TransportMode;
  locale: Locale;
  theme: 'light' | 'dark' | 'system';
  isAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserCreateInput {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

export interface UserUpdateInput {
  name?: string;
  phone?: string;
  preferredTransport?: TransportMode;
  locale?: Locale;
  theme?: 'light' | 'dark' | 'system';
}

// --- Auth ---
export interface AuthTokens {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

// --- Saved Locations ---
export type LocationType = 'home' | 'work' | 'other';

export interface SavedLocation {
  id: string;
  userId: string;
  name: string;
  address: string;
  lat?: number;
  lng?: number;
  type: LocationType;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SavedLocationInput {
  name: string;
  address: string;
  lat?: number;
  lng?: number;
  type: LocationType;
  isFavorite?: boolean;
}

// --- Routes ---
export interface RouteSearchInput {
  from: string;
  to: string;
  mode: RecommendationMode;
  time?: string;
  dayOfWeek?: number;
}

export interface RouteStep {
  mode: TransportMode;
  description: string;
  duration: number; // minutes
  cost: number; // BDT
  distance: string;
  from?: string;
  to?: string;
}

export interface RouteOption {
  id: string;
  totalDuration: number;
  totalCost: number;
  steps: RouteStep[];
  isRecommended: boolean;
  confidence: number; // 0-1 prediction confidence
  waitTime?: number;
}

export interface RouteSearchResult {
  routes: RouteOption[];
  from: string;
  to: string;
  cachedAt?: string;
}

export interface RouteHistory {
  id: string;
  userId: string;
  from: string;
  to: string;
  mode: RecommendationMode;
  route: RouteOption;
  createdAt: string;
}

// --- Subscription ---
export type SubscriptionPlanId = 'free' | 'basic' | 'pro' | 'family' | 'student';
export type BillingPeriod = 'monthly' | 'yearly';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  price: number; // BDT
  period: BillingPeriod;
  features: string[];
  isPopular?: boolean;
}

export interface UserSubscription {
  id: string;
  userId: string;
  planId: SubscriptionPlanId;
  status: 'active' | 'canceled' | 'expired' | 'paused';
  billingPeriod: BillingPeriod;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  autoRenew: boolean;
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionCheckoutInput {
  planId: SubscriptionPlanId;
  billingPeriod: BillingPeriod;
  paymentMethod: 'bkash' | 'nagad' | 'sslcommerz';
  phone?: string;
}

// --- Payment ---
export interface Payment {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  method: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  createdAt: string;
}

// --- Admin Dashboard ---
export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalRoutes: number;
  revenue: number;
  avgResponseTime: string;
  predictionAccuracy: string;
  newUsersToday: number;
  activeSubscriptions: number;
  churnRate: string;
}

export interface AdminAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  time: string;
}

export interface TopRoute {
  id: number;
  from: string;
  to: string;
  searches: number;
  avgTime: string;
}

// --- API Response Wrapper ---
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// --- Constants ---
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'monthly',
    features: [
      '5 route searches per day',
      'Basic routes (bus + walk)',
      'Standard predictions',
      'English interface',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 99,
    period: 'monthly',
    features: [
      'Unlimited route searches',
      'Multi-modal routing',
      'Historical patterns',
      'Voice input',
      'Bangla interface',
    ],
    isPopular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 249,
    period: 'monthly',
    features: [
      'All Basic features',
      'Real-time GPS tracking',
      'Predictive arrival windows',
      'Offline route packs',
      'Priority support',
      'Weather-aware routing',
    ],
  },
  {
    id: 'family',
    name: 'Family',
    price: 399,
    period: 'monthly',
    features: [
      'All Pro features',
      'Up to 5 family members',
      'Individual profiles',
      'Family route sharing',
    ],
  },
  {
    id: 'student',
    name: 'Student',
    price: 49,
    period: 'monthly',
    features: [
      'Unlimited route searches',
      'Multi-modal routing',
      'Voice input',
      'Student discount',
      'Valid student ID required',
    ],
  },
];

export const BANGLADESH_BOUNDS = {
  minLat: 20.5,
  maxLat: 26.5,
  minLng: 88.0,
  maxLng: 92.7,
} as const;

export const DHAKA_BOUNDS = {
  minLat: 23.6,
  maxLat: 23.9,
  minLng: 90.3,
  maxLng: 90.5,
} as const;