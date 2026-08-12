import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // ── Subscription Plans ──
  const plans = [
    { id: 'free', name: 'Free', price: 0, features: ['5 route searches per day', 'Basic routes (bus + walk)', 'Standard predictions', 'English interface'], isPopular: false },
    { id: 'basic', name: 'Basic', price: 99, features: ['Unlimited route searches', 'Multi-modal routing', 'Historical patterns', 'Voice input', 'Bangla interface'], isPopular: true },
    { id: 'pro', name: 'Pro', price: 249, features: ['All Basic features', 'Real-time GPS tracking', 'Predictive arrival windows', 'Offline route packs', 'Priority support', 'Weather-aware routing'], isPopular: false },
    { id: 'family', name: 'Family', price: 399, features: ['All Pro features', 'Up to 5 family members', 'Individual profiles', 'Family route sharing'], isPopular: false },
    { id: 'student', name: 'Student', price: 49, features: ['Unlimited route searches', 'Multi-modal routing', 'Voice input', 'Student discount', 'Valid student ID required'], isPopular: false },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { id: plan.id },
      update: plan,
      create: plan,
    });
  }
  console.log(`✓ Created ${plans.length} subscription plans`);

  // ── Admin User ──
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@dhakago.com' },
    update: { isAdmin: true },
    create: {
      email: 'admin@dhakago.com',
      passwordHash: adminPassword,
      name: 'Dhaka Go Admin',
      isAdmin: true,
    },
  });
  console.log('✓ Admin user: admin@dhakago.com / admin123');

  // ── Demo User ──
  const demoPassword = await bcrypt.hash('demo123', 12);
  const demo = await prisma.user.upsert({
    where: { email: 'demo@dhakago.com' },
    update: {},
    create: {
      email: 'demo@dhakago.com',
      passwordHash: demoPassword,
      name: 'Demo User',
      preferredTransport: 'bus',
    },
  });
  console.log('✓ Demo user: demo@dhakago.com / demo123');

  // ── Demo user saved locations ──
  const locations = [
    { name: 'Home', address: 'Mirpur DOHS, Dhaka', type: 'home', lat: 23.8223, lng: 90.3654, isFavorite: true },
    { name: 'Office', address: 'Gulistan, Dhaka', type: 'work', lat: 23.7313, lng: 90.4158, isFavorite: true },
    { name: 'University', address: 'DU Main Campus', type: 'other', lat: 23.7330, lng: 90.3924, isFavorite: false },
  ];
  for (const loc of locations) {
    await prisma.savedLocation.create({ data: { userId: demo.id, ...loc } });
  }
  console.log(`✓ Created ${locations.length} saved locations for demo user`);

  // ── Demo user free subscription ──
  await prisma.userSubscription.create({
    data: {
      userId: demo.id,
      planId: 'free',
      status: 'active',
      currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });
  console.log('✓ Demo user subscription (free)');

  console.log('\nSeed complete!');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });