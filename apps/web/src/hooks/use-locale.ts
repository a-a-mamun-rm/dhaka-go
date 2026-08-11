'use client';

import { useLocale as useLocaleContext } from '@/lib/locale-context';

export function useLocale() {
  return useLocaleContext();
}
