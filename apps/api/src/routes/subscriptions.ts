import { Router } from 'express';
import {
  getAvailablePlans,
  getUserSubscription,
  createCheckout,
  confirmPayment,
  cancelSubscription,
  getPaymentHistory,
} from '../services/subscription-service';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { sendSuccess, sendError } from '../utils/response';
import { subscriptionCheckoutSchema } from '../utils/validators';

export const subscriptionRouter = Router();

// GET /subscriptions/plans
subscriptionRouter.get('/plans', (_req, res, next) => {
  try {
    const plans = getAvailablePlans();
    sendSuccess(res, plans);
  } catch (err) {
    next(err);
  }
});

// All following routes require auth
subscriptionRouter.use(authenticate);

// GET /subscriptions/current
subscriptionRouter.get('/current', async (req: AuthenticatedRequest, res, next) => {
  try {
    const sub = await getUserSubscription(req.user!.userId);
    if (!sub) {
      sendSuccess(res, null, 'No active subscription.');
      return;
    }
    sendSuccess(res, sub);
  } catch (err) {
    next(err);
  }
});

// POST /subscriptions/checkout
subscriptionRouter.post('/checkout', validate(subscriptionCheckoutSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const { planId, billingPeriod, paymentMethod, phone } = req.body;
    const result = await createCheckout(req.user!.userId, planId, billingPeriod, paymentMethod, phone);
    sendSuccess(res, result, 'Checkout created. Redirect user to payment.', 201);
  } catch (err: any) {
    if (err.message?.includes('Invalid subscription plan')) {
      sendError(res, 400, err.message);
      return;
    }
    next(err);
  }
});

// POST /subscriptions/confirm
subscriptionRouter.post('/confirm', async (req: AuthenticatedRequest, res, next) => {
  try {
    const { paymentId } = req.body;
    if (!paymentId) {
      sendError(res, 400, 'Payment ID is required.');
      return;
    }
    const payment = await confirmPayment(paymentId);
    sendSuccess(res, payment, 'Payment confirmed. Subscription activated.');
  } catch (err) {
    next(err);
  }
});

// POST /subscriptions/cancel
subscriptionRouter.post('/cancel', async (req: AuthenticatedRequest, res, next) => {
  try {
    await cancelSubscription(req.user!.userId);
    sendSuccess(res, null, 'Subscription cancelled.');
  } catch (err) {
    next(err);
  }
});

// GET /subscriptions/payments
subscriptionRouter.get('/payments', async (req: AuthenticatedRequest, res, next) => {
  try {
    const payments = await getPaymentHistory(req.user!.userId);
    sendSuccess(res, payments);
  } catch (err) {
    next(err);
  }
});