'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { Mic, Search, MapPin, Clock } from 'lucide-react';
import { useVoiceInput } from '@/hooks/use-voice-input';
import { api } from '@/lib/api';

export function RouteSearchUI() {
  const { t } = useLocale();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const voice = useVoiceInput({
    onResult: (text) => {
      // Simple parsing: "from X to Y" or "X theke Y e jabo"
      const match = text.match(/from\s+(\S+)\s+to\s+(\S+)/i);
      if (match) {
        setFrom(match[1]);
        setTo(match[2]);
      } else {
        const bnMatch = text.match(/(\S+)\s+theke\s+(\S+)/);
        if (bnMatch) {
          setFrom(bnMatch[1]);
          setTo(bnMatch[2]);
        }
      }
    },
  });

  const handleSearch = async () => {
    if (!from || !to) return;
    setIsSearching(true);
    try {
      const result = await api.routes.search({
        from,
        to,
        mode: 'balanced',
      });
      // Navigate to results page
      window.location.href = `/routes?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">{t('home.searchPlaceholder')}</h2>

        {/* From/To Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder={t('home.fromPlaceholder')}
              className="input pl-10"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder={t('home.toPlaceholder')}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Search Button */}
        <div className="flex gap-4">
          <button
            onClick={handleSearch}
            disabled={isSearching || !from || !to}
            className="btn btn-primary flex-1 flex items-center justify-center gap-2"
          >
            <Search className="h-5 w-5" />
            {t('home.searchButton')}
          </button>

          {/* Voice Input Button */}
          <button
            onClick={() => voice.isListening && voice.stop() || voice.start()}
            className={`btn ${voice.isListening ? 'btn-destructive' : 'btn-outline'}`}
            title={t('home.voiceButton')}
          >
            <Mic className="h-5 w-5" />
            {voice.isListening ? '...' : ''}
          </button>
        </div>

        {/* Voice Listening Indicator */}
        {voice.isListening && (
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            {t('home.voiceButton')}...
          </div>
        )}
      </div>

      {/* Recent Routes */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-muted-foreground" />
          {t('home.recentRoutes')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['Gulistan → Mohakhali', 'Farmgate → Savar', 'Mirpur → Airport'].map((route) => (
            <button
              key={route}
              className="card p-4 text-left hover:bg-accent transition-colors"
            >
              <div className="font-medium">{route}</div>
              <div className="text-sm text-muted-foreground">2 days ago</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
