'use client';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(typeof window !== 'undefined' && localStorage.getItem('token')
        ? { Authorization: `Bearer ${localStorage.getItem('token')}` }
        : {}),
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Auth
  auth: {
    login: (credentials: { email: string; password: string }) =>
      apiFetch<{ token: string; user: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
    register: (data: { email: string; password: string; name: string }) =>
      apiFetch<{ token: string; user: any }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    google: () => `${API_BASE}/auth/google`,
    facebook: () => `${API_BASE}/auth/facebook`,
  },

  // Routes
  routes: {
    search: (params: {
      from: string;
      to: string;
      mode: 'cheapest' | 'fastest' | 'balanced';
      time?: string;
      dayOfWeek?: number;
    }) =>
      apiFetch<{ routes: any[] }>('/routes/search', {
        method: 'POST',
        body: JSON.stringify(params),
      }),
    history: () => apiFetch<any[]>('/routes/history'),
    save: (route: any) =>
      apiFetch<any>('/routes/save', {
        method: 'POST',
        body: JSON.stringify(route),
      }),
  },

  // Users
  users: {
    profile: () => apiFetch<any>('/users/profile'),
    update: (data: any) =>
      apiFetch<any>('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    locations: () => apiFetch<any[]>('/users/locations'),
    saveLocation: (location: any) =>
      apiFetch<any>('/users/locations', {
        method: 'POST',
        body: JSON.stringify(location),
      }),
  },

  // Subscriptions
  subscriptions: {
    plans: () => apiFetch<any[]>('/subscriptions/plans'),
    checkout: (data: { planId: string; billingPeriod: 'monthly' | 'yearly'; paymentMethod: string; phone?: string }) =>
      apiFetch<{ checkoutUrl: string }>('/subscriptions/checkout', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    current: () => apiFetch<any>('/subscriptions/current'),
    cancel: () =>
      apiFetch<any>('/subscriptions/cancel', {
        method: 'POST',
      }),
    payments: () => apiFetch<any[]>('/subscriptions/payments'),
  },

  // Admin
  admin: {
    stats: () => apiFetch<any>('/admin/stats'),
    users: (params: { page?: number; limit?: number }) =>
      apiFetch<any>(`/admin/users?${new URLSearchParams(params as any).toString()}`),
    topRoutes: () => apiFetch<any>('/admin/routes/top'),
    alerts: () => apiFetch<any>('/admin/alerts'),
    subscriptions: (params: { page?: number; limit?: number }) =>
      apiFetch<any>(`/admin/subscriptions?${new URLSearchParams(params as any).toString()}`),
  },
};
