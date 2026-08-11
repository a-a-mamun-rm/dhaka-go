'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Locale = 'en' | 'bn';

interface Translations {
  nav: {
    home: string;
    routes: string;
    profile: string;
    subscription: string;
    admin: string;
    voice: string;
  };
  home: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    fromPlaceholder: string;
    toPlaceholder: string;
    searchButton: string;
    voiceButton: string;
    recentRoutes: string;
    popularRoutes: string;
    features: string;
  };
  routes: {
    title: string;
    searchButton: string;
    cheapest: string;
    fastest: string;
    balanced: string;
    totalDuration: string;
    totalCost: string;
    steps: string;
    walk: string;
    wait: string;
    ride: string;
    transfer: string;
    arriveAt: string;
  };
  subscription: {
    title: string;
    subtitle: string;
    free: string;
    basic: string;
    pro: string;
    family: string;
    student: string;
    monthly: string;
    yearly: string;
    save: string;
    choosePlan: string;
    features: string;
    currentPlan: string;
    manageSubscription: string;
    cancelSubscription: string;
  };
  profile: {
    title: string;
    name: string;
    email: string;
    savedLocations: string;
    preferences: string;
    transportMode: string;
    language: string;
    theme: string;
    voice: string;
    logout: string;
  };
}

const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      home: 'Home',
      routes: 'Routes',
      profile: 'Profile',
      subscription: 'Subscription',
      admin: 'Admin',
      voice: 'Voice',
    },
    home: {
      title: 'Smart Route Intelligence for Dhaka',
      subtitle:
        'Multi-modal route recommendations. Find the best routes by time, cost, or balance.',
      searchPlaceholder: 'Where are you going?',
      fromPlaceholder: 'From',
      toPlaceholder: 'To',
      searchButton: 'Search Routes',
      voiceButton: 'Search by Voice',
      recentRoutes: 'Recent Routes',
      popularRoutes: 'Popular Routes',
      features: 'Features',
    },
    routes: {
      title: 'Route Recommendations',
      searchButton: 'Search',
      cheapest: 'Cheapest',
      fastest: 'Fastest',
      balanced: 'Balanced',
      totalDuration: 'Total Duration',
      totalCost: 'Total Cost',
      steps: 'Steps',
      walk: 'Walk',
      wait: 'Wait',
      ride: 'Ride',
      transfer: 'Transfer',
      arriveAt: 'Arrive At',
    },
    subscription: {
      title: 'Choose Your Plan',
      subtitle: 'Unlock the best route intelligence for Dhaka',
      free: 'Free',
      basic: 'Basic',
      pro: 'Pro',
      family: 'Family',
      student: 'Student',
      monthly: 'month',
      yearly: 'year',
      save: 'Save',
      choosePlan: 'Choose Plan',
      features: 'Features',
      currentPlan: 'Current Plan',
      manageSubscription: 'Manage Subscription',
      cancelSubscription: 'Cancel Subscription',
    },
    profile: {
      title: 'Profile',
      name: 'Name',
      email: 'Email',
      savedLocations: 'Saved Locations',
      preferences: 'Preferences',
      transportMode: 'Preferred Transport Mode',
      language: 'Language',
      theme: 'Theme',
      voice: 'Voice Settings',
      logout: 'Logout',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      routes: 'রুট',
      profile: 'প্রোফাইল',
      subscription: 'সাবস্ক্রিপশন',
      admin: 'অ্যাডমিন',
      voice: 'ভয়েস',
    },
    home: {
      title: 'ঢাকার জন্য স্মার্ট রুট ইন্টেলিজেন্স',
      subtitle: 'মাল্টি-মোডাল রুট রেকমেন্ডেশন। সময়, খরচ বা ভারসাম্য অনুযায়ী সেরা রুট খুঁজুন।',
      searchPlaceholder: 'আপনি কোথা যাচ্ছেন?',
      fromPlaceholder: 'কথা থেকে',
      toPlaceholder: 'এ',
      searchButton: 'রুট খুঁজুন',
      voiceButton: 'ভয়েসে খুঁজুন',
      recentRoutes: 'সাম্প্রতিক রুট',
      popularRoutes: 'জনপ্রিয় রুট',
      features: 'ফিচার',
    },
    routes: {
      title: 'রুট রেকমেন্ডেশন',
      searchButton: 'খুঁজুন',
      cheapest: 'সস্তা',
      fastest: 'দ্রুত',
      balanced: 'ভারসাম্য',
      totalDuration: 'মোট সময়',
      totalCost: 'মোট খরচ',
      steps: 'ধাপসমূহ',
      walk: 'হাঁটুন',
      wait: 'অপেক্ষা',
      ride: 'পথে',
      transfer: 'ট্রান্সফার',
      arriveAt: 'পৌঁছান',
    },
    subscription: {
      title: 'আপনার প্ল্যান বেছে নিন',
      subtitle: 'ঢাকার জন্য সেরা রুট ইন্টেলিজেন্স আনলক করুন',
      free: 'ফ্রি',
      basic: 'বেসিক',
      pro: 'প্রো',
      family: 'ফ্যামিলি',
      student: 'শিক্ষার্থী',
      monthly: 'মাস',
      yearly: 'বছর',
      save: 'সাশ্রয়',
      choosePlan: 'প্ল্যান বেছে নিন',
      features: 'ফিচার',
      currentPlan: 'বর্তমান প্ল্যান',
      manageSubscription: 'সাবস্ক্রিপশন পরিচালনা',
      cancelSubscription: 'সাবস্ক্রিপশন বাতিল',
    },
    profile: {
      title: 'প্রোফাইল',
      name: 'নাম',
      email: 'ইমেইল',
      savedLocations: 'সংরক্ষিত অবস্থান',
      preferences: 'পছন্দ',
      transportMode: 'পছন্দের পরিবহন মোড',
      language: 'ভাষা',
      theme: 'থিম',
      voice: 'ভয়েস সেটিংস',
      logout: 'লগআউট',
    },
  },
};

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('dhakago-locale') as Locale;
    if (saved && (saved === 'en' || saved === 'bn')) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('dhakago-locale', newLocale);
  }, []);

  const t = useCallback(
    (key: string) => {
      const keys = key.split('.');
      let obj: any = translations[locale];
      for (const k of keys) {
        if (obj && obj[k] !== undefined) {
          obj = obj[k];
        } else {
          return key;
        }
      }
      return obj;
    },
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
