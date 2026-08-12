import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required').max(100),
  phone: z.string().optional(),
});

export const routeSearchSchema = z.object({
  from: z.string().min(1, 'Origin is required'),
  to: z.string().min(1, 'Destination is required'),
  mode: z.enum(['cheapest', 'fastest', 'balanced']).default('balanced'),
  time: z.string().optional(),
  dayOfWeek: z.number().min(0).max(6).optional(),
});

export const profileUpdateSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  phone: z.string().optional(),
  preferredTransport: z.enum(['bus', 'metro', 'rickshaw', 'cng', 'bike', 'uber', 'walk']).optional(),
  locale: z.enum(['en', 'bn']).optional(),
  theme: z.enum(['light', 'dark', 'system']).optional(),
});

export const savedLocationSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  address: z.string().min(1, 'Address is required'),
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional(),
  type: z.enum(['home', 'work', 'other']).default('other'),
  isFavorite: z.boolean().default(false),
});

export const subscriptionCheckoutSchema = z.object({
  planId: z.enum(['free', 'basic', 'pro', 'family', 'student']),
  billingPeriod: z.enum(['monthly', 'yearly']),
  paymentMethod: z.enum(['bkash', 'nagad', 'sslcommerz']),
  phone: z.string().optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
});