import { prisma } from '../utils/prisma';
import {
  SUBSCRIPTION_PLANS,
  type SubscriptionPlan,
  type UserSubscription,
  type SubscriptionPlanId,
  type BillingPeriod,
  type Payment,
} from '@dhaka-go/shared';
import { v4 as uuid } from 'uuid';

export function getAvailablePlans(): SubscriptionPlan[] {
  return SUBSCRIPTION_PLANS;
}

export async function getUserSubscription(userId: string): Promise<UserSubscription | null> {
  const sub = await prisma.userSubscription.findFirst({
    where: { userId, status: 'active' },
    orderBy: { createdAt: 'desc' },
  });

  if (!sub) return null;

  return {
    id: sub.id,
    userId: sub.userId,
    planId: sub.planId as SubscriptionPlanId,
    status: sub.status as 'active' | 'canceled' | 'expired' | 'paused',
    billingPeriod: sub.billingPeriod as BillingPeriod,
    currentPeriodStart: sub.currentPeriodStart.toISOString(),
    currentPeriodEnd: sub.currentPeriodEnd.toISOString(),
    autoRenew: sub.autoRenew,
    paymentMethod: sub.paymentMethod ?? undefined,
    createdAt: sub.createdAt.toISOString(),
    updatedAt: sub.updatedAt.toISOString(),
  };
}

export async function createCheckout(
  userId: string,
  planId: SubscriptionPlanId,
  billingPeriod: BillingPeriod,
  paymentMethod: string,
  _phone?: string,
): Promise<{ checkoutUrl: string; payment: Payment }> {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
  if (!plan) {
    throw new Error('Invalid subscription plan.');
  }

  const price = billingPeriod === 'yearly' ? plan.price * 10 : plan.price; // 2 months free on yearly

  // Cancel any existing active subscription
  await prisma.userSubscription.updateMany({
    where: { userId, status: 'active' },
    data: { status: 'canceled', cancelledAt: new Date() },
  });

  const periodEnd = new Date();
  periodEnd.setMonth(periodEnd.getMonth() + (billingPeriod === 'yearly' ? 12 : 1));

  const subscription = await prisma.userSubscription.create({
    data: {
      userId,
      planId,
      status: 'active',
      billingPeriod,
      currentPeriodStart: new Date(),
      currentPeriodEnd: periodEnd,
      paymentMethod,
    },
  });

  // Create payment record
  const payment = await prisma.payment.create({
    data: {
      userId,
      subscriptionId: subscription.id,
      amount: price,
      method: paymentMethod,
      status: 'pending',
      transactionId: `TXN-${uuid().slice(0, 8).toUpperCase()}`,
    },
  });

  // In production: redirect to bKash/Nagad/SSLCommerz checkout
  const checkoutUrl = `/api/payments/checkout?paymentId=${payment.id}`;

  return {
    checkoutUrl,
    payment: {
      id: payment.id,
      userId: payment.userId,
      subscriptionId: payment.subscriptionId,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      status: payment.status as 'pending' | 'completed' | 'failed' | 'refunded',
      transactionId: payment.transactionId ?? undefined,
      createdAt: payment.createdAt.toISOString(),
    },
  };
}

export async function confirmPayment(paymentId: string): Promise<Payment> {
  const payment = await prisma.payment.update({
    where: { id: paymentId },
    data: { status: 'completed' },
  });

  // Activate the subscription
  await prisma.userSubscription.update({
    where: { id: payment.subscriptionId },
    data: { status: 'active' },
  });

  return {
    id: payment.id,
    userId: payment.userId,
    subscriptionId: payment.subscriptionId,
    amount: payment.amount,
    currency: payment.currency,
    method: payment.method,
    status: 'completed',
    transactionId: payment.transactionId ?? undefined,
    createdAt: payment.createdAt.toISOString(),
  };
}

export async function cancelSubscription(userId: string): Promise<void> {
  await prisma.userSubscription.updateMany({
    where: { userId, status: 'active' },
    data: { status: 'canceled', cancelledAt: new Date(), autoRenew: false },
  });
}

export async function getPaymentHistory(userId: string): Promise<Payment[]> {
  const payments = await prisma.payment.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return payments.map((p) => ({
    id: p.id,
    userId: p.userId,
    subscriptionId: p.subscriptionId,
    amount: p.amount,
    currency: p.currency,
    method: p.method,
    status: p.status as 'pending' | 'completed' | 'failed' | 'refunded',
    transactionId: p.transactionId ?? undefined,
    createdAt: p.createdAt.toISOString(),
  }));
}