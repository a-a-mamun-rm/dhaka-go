import { prisma } from '../utils/prisma';
import type { User, UserUpdateInput, SavedLocation, SavedLocationInput } from '@dhaka-go/shared';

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

export async function updateProfile(userId: string, input: UserUpdateInput): Promise<User> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: input,
  });
  return toUserResponse(user);
}

export async function getSavedLocations(userId: string): Promise<SavedLocation[]> {
  const locations = await prisma.savedLocation.findMany({
    where: { userId },
    orderBy: [{ isFavorite: 'desc' }, { createdAt: 'desc' }],
  });
  return locations.map((l) => ({
    id: l.id,
    userId: l.userId,
    name: l.name,
    address: l.address,
    lat: l.lat ?? undefined,
    lng: l.lng ?? undefined,
    type: l.type as 'home' | 'work' | 'other',
    isFavorite: l.isFavorite,
    createdAt: l.createdAt.toISOString(),
    updatedAt: l.updatedAt.toISOString(),
  }));
}

export async function createSavedLocation(
  userId: string,
  input: SavedLocationInput,
): Promise<SavedLocation> {
  const location = await prisma.savedLocation.create({
    data: {
      userId,
      name: input.name,
      address: input.address,
      lat: input.lat,
      lng: input.lng,
      type: input.type,
      isFavorite: input.isFavorite ?? false,
    },
  });
  return {
    id: location.id,
    userId: location.userId,
    name: location.name,
    address: location.address,
    lat: location.lat ?? undefined,
    lng: location.lng ?? undefined,
    type: location.type as 'home' | 'work' | 'other',
    isFavorite: location.isFavorite,
    createdAt: location.createdAt.toISOString(),
    updatedAt: location.updatedAt.toISOString(),
  };
}

export async function updateSavedLocation(
  locationId: string,
  _userId: string,
  input: Partial<SavedLocationInput>,
): Promise<SavedLocation> {
  const location = await prisma.savedLocation.update({
    where: { id: locationId },
    data: input,
  });
  return {
    id: location.id,
    userId: location.userId,
    name: location.name,
    address: location.address,
    lat: location.lat ?? undefined,
    lng: location.lng ?? undefined,
    type: location.type as 'home' | 'work' | 'other',
    isFavorite: location.isFavorite,
    createdAt: location.createdAt.toISOString(),
    updatedAt: location.updatedAt.toISOString(),
  };
}

export async function deleteSavedLocation(locationId: string, userId: string): Promise<void> {
  await prisma.savedLocation.deleteMany({
    where: { id: locationId, userId },
  });
}