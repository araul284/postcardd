
import { Postcard, PostcardMood } from './types';

export const COLORS = {
  background: '#F4F1EC',
  inkPrimary: '#2E2A26',
  inkSecondary: '#6F6A64',
  accentRed: '#9C3D32',
  accentOlive: '#7A8450',
};

// This URL represents the 3x2 grid image provided by the user.
// In a real production environment, this would be a local asset or a signed URL.
export const STAMP_SPRITE_URL = 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=1200'; // High-quality fallback for demonstration

export const STAMP_CONFIGS: Record<string, { pos: string, label: string, color: string }> = {
  'tea_cup': { pos: '0% 0%', label: 'Tea Time', color: '#b1c1c0' },
  'reading_nook': { pos: '50% 0%', label: 'Reading', color: '#e5dcc4' },
  'knitting_love': { pos: '100% 0%', label: 'Knitting', color: '#f0d8d4' },
  'vintage_camera': { pos: '0% 100%', label: 'Memories', color: '#e7e2c6' },
  'mountain_sun': { pos: '50% 100%', label: 'Nature', color: '#e1e7d8' },
  'night_cat': { pos: '100% 100%', label: 'Comfort', color: '#abb7b7' },
};

export const MOCK_POSTCARDS: Postcard[] = [
  {
    id: '1',
    imageUrl: 'https://picsum.photos/seed/vintage1/800/1000',
    message: "I walked past the old bookstore today. The smell of dust and tea reminded me of that summer we spent hiding from the rain. I hope you're still reading as much as you used to.",
    sender: 'Elias',
    location: 'Lisbon, PT',
    date: '14 Feb 2024',
    mood: PostcardMood.NOSTALGIA,
    isAnonymous: false,
    stampId: 'reading_nook'
  },
  {
    id: '2',
    imageUrl: 'https://picsum.photos/seed/quiet/800/1000',
    message: "The silence here is heavy but not lonely. I'm learning that being alone is different from being lonely. I think I'm finally okay with it.",
    sender: 'Anonymous',
    location: 'Misty Valleys',
    date: '28 Jan 2024',
    mood: PostcardMood.BECOMING,
    isAnonymous: true,
    stampId: 'night_cat'
  },
  {
    id: '3',
    imageUrl: 'https://picsum.photos/seed/morning/800/1000',
    message: "Sunrise caught me by surprise. It was pink, then gold, then blinding. It felt like a promise I didn't know I needed to hear.",
    sender: 'Sarah',
    location: 'Coastal Road',
    date: '02 Mar 2024',
    mood: PostcardMood.HOPE,
    isAnonymous: false,
    stampId: 'mountain_sun'
  },
  {
    id: '4',
    imageUrl: 'https://picsum.photos/seed/waiting/800/1000',
    message: "Still here. The train is delayed, the coffee is cold, and I'm watching a child learn how to whistle. Time is a strange thing when you aren't rushing to use it.",
    sender: 'Marcus',
    location: 'Platform 9',
    date: '15 Feb 2024',
    mood: PostcardMood.WAITING,
    isAnonymous: false,
    stampId: 'tea_cup'
  }
];

export const MOOD_LABELS: Record<PostcardMood, string> = {
  [PostcardMood.NOSTALGIA]: 'Nostalgia',
  [PostcardMood.HOPE]: 'Hope',
  [PostcardMood.LOVE]: 'Love',
  [PostcardMood.GRIEF]: 'Grief',
  [PostcardMood.WAITING]: 'Waiting',
  [PostcardMood.BECOMING]: 'Becoming',
};
