'use client';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function formatCurrency(amount: number): string {
  return `৳${amount.toFixed(0)}`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export function getTransportModeIcon(mode: string) {
  switch (mode) {
    case 'bus':
      return '🚌';
    case 'metro':
      return '🚇';
    case 'rickshaw':
      return '🛺';
    case 'cng':
      return '🚐';
    case 'bike':
      return '🏍️';
    case 'uber':
      return '🚗';
    case 'walk':
      return '🚶';
    default:
      return '📍';
  }
}

export function getTransportModeColor(mode: string): string {
  switch (mode) {
    case 'bus':
      return 'bg-blue-500';
    case 'metro':
      return 'bg-red-500';
    case 'rickshaw':
      return 'bg-green-500';
    case 'cng':
      return 'bg-yellow-500';
    case 'bike':
      return 'bg-orange-500';
    case 'uber':
      return 'bg-purple-500';
    case 'walk':
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function debounce<T extends (...args: never[]) => void>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout;
  const debounced = (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
  return debounced as T;
}

export function throttle<T extends (...args: never[]) => void>(func: T, limit: number): T {
  let inThrottle: boolean;
  const throttled = (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
  return throttled as T;
}
