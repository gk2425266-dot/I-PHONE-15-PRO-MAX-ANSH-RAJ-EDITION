
export type AppID = 'home' | 'lock' | 'settings' | 'minecraft' | 'freefire' | 'gemini' | 'messages' | 'photos' | 'appstore' | 'browser' | 'calculator' | 'weather' | 'clock' | 'multitasking' | 'youtube' | 'camera' | 'phone';

export interface AppConfig {
  id: AppID;
  name: string;
  icon: string;
  color: string;
  isGame?: boolean;
}

export type IslandActivity = 'none' | 'music' | 'call' | 'download' | 'alert';

export interface IslandState {
  activity: IslandActivity;
  title?: string;
  subtitle?: string;
  progress?: number;
  icon?: string;
}
