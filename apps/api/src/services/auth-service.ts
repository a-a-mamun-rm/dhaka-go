import bcrypt from 'bcryptjs';
import { prisma } from '../utils/prisma';
import { generateTokens, TokenPayload } from '../utils/jwt';
import type { AuthResponse, User } from '@dhaka-go/shared';

const SALT_ROUNDS = 12;

function toUserResponse(user: any): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    phone: user.phone ?? undefined,
    avatarUrl: user.avatarUrl ?? undefined,
    preferredTransport: user.preferredTransport ?? undefined,
    locale: user.locale as 'en' | 'bn',
    theme: user.theme as 'light' | 'dark' | 'system',
    isAdmin: user.isAdmin,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export async function registerUser(
  email: string,
  password: string,
  name: string,
  phone?: string,
): Promise<AuthResponse> {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('A user with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: { email, passwordHash, name, phone },
  });

  const payload: TokenPayload = { userId: user.id, email: user.email, isAdmin: user.isAdmin };
  const tokens = generateTokens(payload);

  // Assign free subscription on registration
  await prisma.userSubscription.create({
    data: {
      userId: user.id,
      planId: 'free',
      status: 'active',
      currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });

  return { user: toUserResponse(user), tokens };
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid email or password.');
  }

  if (!user.isActive) {
    throw new Error('Account has been deactivated.');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new Error('Invalid email or password.');
  }

  const payload: TokenPayload = { userId: user.id, email: user.email, isAdmin: user.isAdmin };
  const tokens = generateTokens(payload);

  return { user: toUserResponse(user), tokens };
}

export async function getUserById(userId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user ? toUserResponse(user) : null;
}