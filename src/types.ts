export interface Edition {
  id: string;
  name: string;
  tagline: string;
  category: 'Flagship & Personal' | 'Enterprise & Core' | 'Academic';
  description: string;
  badge: string;
  highlights: string[];
  specs: {
    kernel: string;
    memoryMin: string;
    storageMin: string;
    targetAudience: string;
  };
  isoFilename: string;
  size: string;
  checksum: string;
  featured?: boolean;
}

export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'ur' | 'ar';

export interface DesktopApp {
  id: string;
  title: string;
  icon: string;
  category: string;
}
