export interface CustomTheme {
  primary: string; // e.g., 'rgb(239, 68, 68)'
  secondary: string;
  accent: string;
  glowColor: string;
  themeClass: string; // Tailwind class
  bannerStyle: string;
  hudStyle: string;
  effectType: 'hud' | 'shield' | 'lightning' | 'sense' | 'gamma' | 'magic';
}

export interface PowerStats {
  intelligence: number; // 0-100
  strength: number;
  speed: number;
  durability: number;
  energyProjection: number;
  combatSkills: number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  location: string;
  opponents: string[];
  keyOutcome: string;
}

export interface StrategicAsset {
  name: string;
  type: string;
  spec: string;
}

export interface MovieAppearance {
  title: string;
  year: number;
  iconName: string;
}

export interface Ally {
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface Enemy {
  name: string;
  dangerLevel: 'Low' | 'Medium' | 'High' | 'Omega';
  description: string;
}

export interface AvengerProfile {
  id: string;
  universe: 'marvel' | 'dc';
  name: string;
  codename: string;
  alterEgo: string;
  role: string;
  alignment: string;
  quote: string;
  quoteAuthor: string;
  activeYears: string;
  biography: string;
  profilePic: string; // Source of generated asset
  theme: CustomTheme;
  stats: PowerStats;
  timeline: TimelineEvent[];
  assets: StrategicAsset[];
  movies: MovieAppearance[];
  allies: Ally[];
  enemies: Enemy[];
  strengths?: string[];
  weaknesses?: string[];
}
