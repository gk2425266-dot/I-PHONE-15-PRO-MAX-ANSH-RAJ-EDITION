
import React from 'react';
import { AppID, AppConfig } from '../types';

interface HomeScreenProps {
  onOpenApp: (id: AppID) => void;
}

const APPS: AppConfig[] = [
  { id: 'freefire', name: 'Free Fire', icon: '🔥', color: 'bg-orange-600', isGame: true },
  { id: 'minecraft', name: 'Minecraft', icon: '🧱', color: 'bg-green-700', isGame: true },
  { id: 'youtube', name: 'YouTube', icon: '📺', color: 'bg-white' },
  { id: 'camera', name: 'Camera', icon: '📷', color: 'bg-zinc-200 text-black' },
  { id: 'appstore', name: 'App Store', icon: '🅰️', color: 'bg-blue-500' },
  { id: 'browser', name: 'Browser', icon: '🌐', color: 'bg-white text-black' },
  { id: 'gemini', name: 'Gemini AI', icon: '✨', color: 'bg-indigo-600' },
  { id: 'weather', name: 'Weather', icon: '☀️', color: 'bg-sky-400' },
  { id: 'calculator', name: 'Calculator', icon: '➕', color: 'bg-orange-500' },
  { id: 'clock', name: 'Clock', icon: '🕒', color: 'bg-black' },
  { id: 'settings', name: 'Settings', icon: '⚙️', color: 'bg-zinc-500' },
  { id: 'messages', name: 'Messages', icon: '💬', color: 'bg-green-500' },
  { id: 'photos', name: 'Photos', icon: '🖼️', color: 'bg-white' },
];

const DOCK_APPS: { id: AppID, icon: string, color: string }[] = [
  { id: 'phone', icon: '📞', color: 'bg-green-500' },
  { id: 'browser', icon: '🧭', color: 'bg-white' },
  { id: 'gemini', icon: '✨', color: 'bg-indigo-600' },
  { id: 'messages', icon: '📧', color: 'bg-blue-500' },
];

const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenApp }) => {
  return (
    <div className="w-full h-full pt-16 px-6 pb-24 flex flex-col justify-between overflow-y-auto scrollbar-hide">
      <div className="grid grid-cols-4 gap-y-8 gap-x-4">
        {APPS.map((app) => (
          <div 
            key={app.id} 
            className="flex flex-col items-center space-y-1 group active:scale-90 transition-all duration-150 cursor-pointer"
            onClick={() => onOpenApp(app.id)}
          >
            <div className={`w-[60px] h-[60px] ${app.color} rounded-[18px] flex items-center justify-center text-3xl shadow-lg overflow-hidden group-active:brightness-90`}>
              {app.id === 'youtube' ? (
                <div className="flex flex-col items-center justify-center">
                  <span className="text-red-600">▶️</span>
                </div>
              ) : app.icon}
            </div>
            <span className="text-[11px] font-medium text-white tracking-wide truncate w-full text-center drop-shadow-md">{app.name}</span>
          </div>
        ))}
      </div>

      {/* Dock */}
      <div className="bg-white/20 backdrop-blur-xl rounded-[2.5rem] p-4 flex justify-around items-center mb-6 shadow-2xl border border-white/10">
        {DOCK_APPS.map((app) => (
          <div 
            key={app.id} 
            onClick={() => onOpenApp(app.id)}
            className={`w-[54px] h-[54px] ${app.color} rounded-[16px] flex items-center justify-center text-3xl shadow-lg cursor-pointer active:scale-90 transition-transform`}
          >
            {app.icon}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
