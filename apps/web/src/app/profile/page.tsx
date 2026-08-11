'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { User, Mail, MapPin, Settings, LogOut, Clock, Star, Shield } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const { t } = useLocale();
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+880 1XXX-XXXXXX',
    preferredTransport: 'bus',
    language: 'en',
    theme: 'system',
  });
  const [savedLocations, setSavedLocations] = useState([
    { id: '1', name: 'Home', address: 'Mirpur DOHS, Dhaka', type: 'home' as const },
    { id: '2', name: 'Office', address: 'Gulistan, Dhaka', type: 'work' as const },
    { id: '3', name: 'University', address: 'DU Main Campus', type: 'other' as const },
  ]);

  const handleUpdate = async () => {
    try {
      await api.users.update(profile);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  return (
    <div className="flex-1 flex flex-col py-8 px-4">
      <div className="mx-auto max-w-4xl w-full space-y-8">
        {/* Profile Header */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
              JD
            </div>
            <div>
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>
          </div>

          {/* Profile Form */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">{t('profile.name')}</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">{t('profile.email')}</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Phone</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="input"
              />
            </div>
          </div>

          <button
            onClick={handleUpdate}
            className="btn btn-primary mt-6"
          >
            Save Changes
          </button>
        </div>

        {/* Saved Locations */}
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            {t('profile.savedLocations')}
          </h2>
          <div className="space-y-3">
            {savedLocations.map((location) => (
              <div key={location.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    location.type === 'home' ? 'bg-green-500/20 text-green-500' :
                    location.type === 'work' ? 'bg-blue-500/20 text-blue-500' :
                    'bg-gray-500/20 text-gray-500'
                  }`}>
                    {location.type === 'home' ? '🏠' : location.type === 'work' ? '💼' : '📍'}
                  </div>
                  <div>
                    <div className="font-medium">{location.name}</div>
                    <div className="text-sm text-muted-foreground">{location.address}</div>
                  </div>
                </div>
                <button className="btn btn-outline btn-sm">Edit</button>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            {t('profile.preferences')}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">{t('profile.transportMode')}</label>
              <select
                value={profile.preferredTransport}
                onChange={(e) => setProfile({ ...profile, preferredTransport: e.target.value })}
                className="input"
              >
                <option value="bus">Bus</option>
                <option value="metro">Metro</option>
                <option value="rickshaw">Rickshaw</option>
                <option value="cng">CNG</option>
                <option value="bike">Bike</option>
                <option value="uber">Uber/Pathao</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">{t('profile.language')}</label>
              <select
                value={profile.language}
                onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                className="input"
              >
                <option value="en">English</option>
                <option value="bn">বাংলা</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Routes Taken</span>
            </div>
            <div className="text-2xl font-bold">142</div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Star className="h-4 w-4" />
              <span className="text-sm">Time Saved</span>
            </div>
            <div className="text-2xl font-bold">48h</div>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Shield className="h-4 w-4" />
              <span className="text-sm">Money Saved</span>
            </div>
            <div className="text-2xl font-bold">৳3,200</div>
          </div>
        </div>

        {/* Logout */}
        <button className="btn btn-destructive w-full">
          <LogOut className="h-4 w-4 mr-2" />
          {t('profile.logout')}
        </button>
      </div>
    </div>
  );
}
