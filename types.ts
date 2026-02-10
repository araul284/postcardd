
export enum AppView {
  WELCOME = 'welcome',
  ONBOARDING = 'onboarding',
  AESTHETICS = 'aesthetics',
  AUTH = 'auth',
  HOME = 'home',
  EXPLORE = 'explore',
  CREATE = 'create',
  COLLECTIONS = 'collections',
  PROFILE = 'profile',
  SETTINGS = 'settings'
}

export enum PostcardMood {
  NOSTALGIA = 'nostalgia',
  HOPE = 'hope',
  LOVE = 'love',
  GRIEF = 'grief',
  WAITING = 'waiting',
  BECOMING = 'becoming'
}

export interface Postcard {
  id: string;
  imageUrl: string;
  message: string;
  sender: string;
  location: string;
  date: string;
  mood: PostcardMood;
  isAnonymous: boolean;
  isSaved?: boolean;
  stampId?: string;
}

export interface UserPreferences {
  colorMood: 'warm' | 'neutral' | 'faded';
  fontStyle: 'script' | 'serif' | 'typewriter';
  viewLimit: number;
  quietMode: boolean;
}
