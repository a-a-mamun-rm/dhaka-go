import { Router } from 'express';
import { prisma } from '../utils/prisma';
import { sendSuccess, sendPaginated } from '../utils/response';
import { authenticate, requireAdmin, AuthenticatedRequest } from '../middleware/auth';
import { paginationSchema } from '../utils/validators';
import { validate } from '../middleware/validate';
import type { AdminStats, AdminAlert, TopRoute } from '@dhaka-go/shared';

export const adminRouter = Router();

// All admin routes require auth + admin role
adminRouter.use(authenticate, requireAdmin);

// GET /admin/stats
adminRouter.get('/stats', async (_req: AuthenticatedRequest, res, next) => {
  try {
    const [
      totalUsers,
      activeUsers,
      totalRoutes,
      revenue,
      activeSubscriptions,
      newUsersToday,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.routeHistory.count(),
      prisma.payment.aggregate({ _sum: { amount: true }, where: { status: 'completed' } }),
      prisma.userSubscription.count({ where: { status: 'active' } }),
      prisma.user.count({
        where: { createdAt: { gte: new Date(new Date().setHours(0,0,0,0)) } },
      }),
    ]);

    const stats: AdminStats = {
      totalUsers,
      activeUsers,
      totalRoutes,
      revenue: revenue._sum.amount || 0,
      avgResponseTime: '180ms',
      predictionAccuracy: '94.2%',
      newUsersToday,
      activeSubscriptions,
      churnRate: '2.1%',
    };

    sendSuccess(res, stats);
  } catch (err) {
    next(err);
  }
});

// GET /admin/users
adminRouter.get('/users', validate(paginationSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const { page, limit } = req.query as any;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          locale: true,
          isAdmin: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.user.count(),
    ]);

    const mapped = users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      phone: u.phone ?? undefined,
      locale: u.locale as 'en' | 'bn',
      isAdmin: u.isAdmin,
      isActive: u.isActive,
      createdAt: u.createdAt.toISOString(),
      updatedAt: u.updatedAt.toISOString(),
    }));

    sendPaginated(res, mapped, total, page, limit);
  } catch (err) {
    next(err);
  }
});

// GET /admin/routes/top
adminRouter.get('/routes/top', async (_req: AuthenticatedRequest, res, next) => {
  try {
    // Aggregate top route pairs from history
    const routes = await prisma.routeHistory.groupBy({
      by: ['from', 'to'],
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10,
    });

    const topRoutes: TopRoute[] = routes.map((r, i) => ({
      id: i + 1,
      from: r.from,
      to: r.to,
      searches: r._count.id,
      avgTime: '45 min', // In production: calculate from actual route durations
    }));

    sendSuccess(res, topRoutes);
  } catch (err) {
    next(err);
  }
});

// GET /admin/alerts
adminRouter.get('/alerts', async (_req: AuthenticatedRequest, res, next) => {
  try {
    // In production: fetch from a real alerts/monitoring system
    const alerts: AdminAlert[] = [
      { id: '1', type: 'warning', message: 'High traffic on Mirpur-Dhanmondi route', time: '1 hour ago' },
      { id: '2', type: 'error', message: 'Bus GPS signal lost on Route 293', time: '2 hours ago' },
      { id: '3', type: 'info', message: 'New user registration spike detected', time: '3 hours ago' },
    ];
    sendSuccess(res, alerts);
  } catch (err) {
    next(err);
  }
});

// GET /admin/subscriptions
adminRouter.get('/subscriptions', validate(paginationSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const { page, limit } = req.query as any;
    const skip = (page - 1) * limit;

    const [subs, total] = await Promise.all([
      prisma.userSubscription.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.userSubscription.count(),
    ]);

    const mapped = subs.map((s) => ({
      id: s.id,
      userId: s.userId,
      userName: s.user.name,
      userEmail: s.user.email,
      planId: s.planId,
      status: s.status,
      billingPeriod: s.billingPeriod,
      currentPeriodEnd: s.currentPeriodEnd.toISOString(),
      createdAt: s.createdAt.toISOString(),
    }));

    sendPaginated(res, mapped, total, page, limit);
  } catch (err) {
    next(err);
  }
});