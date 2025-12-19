
import React from 'react';
import { AppID, AppConfig } from '../types';

interface MultitaskingViewProps {
  onSelectApp: (id: AppID) => void;
  activeApp: AppID;
}

const RUNNING_APPS: AppConfig[] = [
  { id: 'freefire', name: 'Free Fire', icon: '🔥', color: 'bg-orange-600' },
  { id: 'minecraft', name: 'Minecraft', icon: '🧱', color: 'bg-green-700' },
  { id: 'gemini', name: 'Gemini AI', icon: '✨', color: 'bg-indigo-600' },
  { id: 'browser', name: 'Browser', icon: '🌐', color: 'bg-white' },
  { id: 'photos', name: 'Photos', icon: '🖼️', color: 'bg-white' },
  { id: 'settings', name: 'Settings', icon: '⚙️', color: 'bg-zinc-500' },
];

const MultitaskingView: React.FC<MultitaskingViewProps> = ({ onSelectApp }) => {
  return (
    <div className="w-full h-full flex items-center justify-center overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide">
      <div className="flex px-20 space-x-6 items-center">
        {RUNNING_APPS.map((app) => (
          <div 
            key={app.id}
            onClick={() => onSelectApp(app.id)}
            className="snap-center flex-shrink-0 w-64 h-[500px] rounded-[2.5rem] bg-zinc-900 border border-white/10 shadow-2xl relative overflow-hidden group cursor-pointer active:scale-95 transition-all duration-200"
          >
            {/* Card Header */}
            <div className="absolute top-0 left-0 right-0 h-14 px-5 flex items-center space-x-3 bg-gradient-to-b from-black/40 to-transparent z-10">
              <div className={`w-8 h-8 ${app.color} rounded-lg flex items-center justify-center text-lg`}>
                {app.icon}
              </div>
              <span className="text-white font-bold text-sm tracking-tight">{app.name}</span>
            </div>

            {/* Simulated App Background Content */}
            <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-white/10 text-9xl">
              {app.icon}
            </div>

            {/* Hover/Tap Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
        ))}
        
        {/* Empty space at the end to allow snap to center for last item */}
        <div className="w-20 flex-shrink-0" />
      </div>

      <div className="absolute bottom-24 left-0 right-0 flex flex-col items-center pointer-events-none">
        <p className="text-white font-bold text-sm bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
          Select an app to switch
        </p>
      </div>
    </div>
  );
};

export default MultitaskingView;
