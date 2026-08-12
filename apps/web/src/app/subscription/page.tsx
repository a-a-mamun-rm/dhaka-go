'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { Check, X, Clock, Users, GraduationCap, Zap } from 'lucide-react';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  isPopular?: boolean;
  icon: any;
}

export default function SubscriptionPage() {
  const { t } = useLocale();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const plans: Plan[] = [
    {
      id: 'free',
      name: t('subscription.free'),
      price: 0,
      period: t('subscription.monthly'),
      icon: Zap,
      features: [
        '5 route searches per day',
        'Basic routes (bus + walk)',
        'Standard predictions',
        'English interface',
      ],
    },
    {
      id: 'basic',
      name: t('subscription.basic'),
      price: 99,
      period: t('subscription.monthly'),
      icon: Clock,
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
      name: t('subscription.pro'),
      price: 249,
      period: t('subscription.monthly'),
      icon: Users,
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
      name: t('subscription.family'),
      price: 399,
      period: t('subscription.monthly'),
      icon: Users,
      features: [
        'All Pro features',
        'Up to 5 family members',
        'Individual profiles',
        'Family route sharing',
        'Group discounts',
      ],
    },
    {
      id: 'student',
      name: t('subscription.student'),
      price: 49,
      period: t('subscription.monthly'),
      icon: GraduationCap,
      features: [
        'All Basic features',
        'Verified student discount',
        'Campus route optimization',
        'Exam period predictions',
      ],
    },
  ];

  const handleSubscribe = async (planId: string) => {
    setIsProcessing(true);
    try {
      const result = await api.subscriptions.checkout({
        planId,
        billingPeriod: billingPeriod as 'monthly' | 'yearly',
        paymentMethod: 'sslcommerz',
      });
      // Redirect to payment
      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      }
    } catch (error) {
      console.error('Subscription failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col py-8 px-4">
      <div className="mx-auto max-w-6xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('subscription.title')}</h1>
          <p className="text-muted-foreground">{t('subscription.subtitle')}</p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center rounded-lg bg-muted p-1">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingPeriod === 'monthly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('subscription.monthly')}
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingPeriod === 'yearly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('subscription.yearly')}
              <span className="ml-2 text-xs text-success-600 font-semibold">
                {t('subscription.save')} 20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = billingPeriod === 'yearly' ? plan.price * 10 : plan.price;
            return (
              <div
                key={plan.id}
                className={`card relative overflow-hidden transition-all ${
                  plan.isPopular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1">
                    POPULAR
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                  </div>
                  <div className="mb-4">
                    <div className="text-3xl font-bold">{formatCurrency(price)}</div>
                    <div className="text-sm text-muted-foreground">
                      /{billingPeriod === 'yearly' ? 'year' : t('subscription.monthly')}
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-success-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={isProcessing || plan.id === 'free'}
                    className={`btn w-full ${
                      plan.id === 'free' ? 'btn-outline' : 'btn-primary'
                    }`}
                  >
                    {isProcessing && selectedPlan === plan.id ? 'Processing...' : plan.id === 'free' ? 'Current Plan' : t('subscription.choosePlan')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Methods */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p className="mb-2">We accept:</p>
          <div className="flex justify-center gap-4">
            <span className="badge border">bKash</span>
            <span className="badge border">Nagad</span>
            <span className="badge border">SSLCommerz</span>
            <span className="badge border">Cards</span>
          </div>
        </div>
      </div>
    </div>
  );
}
