
import React, { useState } from 'react';
import { IslandState } from '../../types';

interface AppStoreAppProps {
  onClose: () => void;
  onDownloadState?: (state: IslandState) => void;
}

const AppStoreApp: React.FC<AppStoreAppProps> = ({ onClose, onDownloadState }) => {
  const [downloading, setDownloading] = useState<Record<number, number>>({});

  const handleDownload = (id: number, name: string) => {
    if (downloading[id] !== undefined) return;
    setDownloading(prev => ({ ...prev, [id]: 0 }));
    
    // Notify Dynamic Island
    if (onDownloadState) {
      onDownloadState({ activity: 'download', title: name });
    }

    // Increased speed of download simulation
    const interval = setInterval(() => {
      setDownloading(prev => {
        const newProgress = prev[id] + 5;
        if (newProgress >= 100) {
          clearInterval(interval);
          // Auto-clear island after download
          setTimeout(() => {
            if (onDownloadState) onDownloadState({ activity: 'none' });
          }, 1000);
          return { ...prev, [id]: 100 };
        }
        return { ...prev, [id]: newProgress };
      });
    }, 100);
  };

  const apps = [
    { id: 1, name: 'Minecraft', dev: 'Mojang', icon: '🧱' },
    { id: 2, name: 'Roblox', dev: 'Roblox Corp', icon: '🎮' },
    { id: 3, name: 'Among Us', dev: 'Innersloth', icon: '🚀' },
    { id: 4, name: 'Discord', dev: 'Discord Inc', icon: '💬' },
    { id: 5, name: 'Instagram', dev: 'Meta', icon: '📸' }
  ];

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12">
      <div className="px-6 py-2">
        <p className="text-zinc-500 text-xs font-bold uppercase">Featured for ANSH RAJ</p>
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-black">Today</h1>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">AR</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-6 pt-4 pb-20 scrollbar-hide">
        <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group active:scale-95 transition-transform">
          <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format" className="absolute inset-0 w-full h-full object-cover" alt="Featured" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
            <p className="text-white/70 text-xs font-bold uppercase">Dev Highlight</p>
            <h2 className="text-white text-2xl font-black">Built by Ansh Raj</h2>
            <p className="text-white/80 text-sm mt-1">Discover high performance simulators.</p>
          </div>
        </div>

        <div className="bg-zinc-100 rounded-2xl p-4 mb-4">
          <h3 className="text-black font-bold text-lg mb-4">Trending Now</h3>
          {apps.map((app) => (
            <div key={app.id} className="flex items-center justify-between py-3 border-b border-zinc-200 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-zinc-300 rounded-xl flex items-center justify-center text-2xl">{app.icon}</div>
                <div>
                  <p className="text-black font-semibold text-sm">{app.name}</p>
                  <p className="text-zinc-500 text-xs">{app.dev}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDownload(app.id, app.name)}
                className={`min-w-[70px] px-4 py-1 rounded-full text-xs font-bold transition-all ${
                  downloading[app.id] === undefined ? 'bg-zinc-200 text-blue-600' :
                  downloading[app.id] < 100 ? 'bg-zinc-300 text-zinc-500 relative overflow-hidden' :
                  'bg-zinc-200 text-zinc-400'
                }`}
              >
                {downloading[app.id] === undefined ? 'GET' :
                 downloading[app.id] < 100 ? (
                   <>
                     <div className="absolute inset-0 bg-blue-500/20" style={{ width: `${downloading[app.id]}%` }} />
                     {downloading[app.id]}%
                   </>
                 ) : 'OPEN'}
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-t border-zinc-200 flex justify-around items-center px-6">
        <div className="flex flex-col items-center space-y-1 text-blue-500">
          <span className="text-xl">📅</span>
          <span className="text-[10px] font-medium">Today</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">🎮</span>
          <span className="text-[10px] font-medium">Games</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">📱</span>
          <span className="text-[10px] font-medium">Apps</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">🔍</span>
          <span className="text-[10px] font-medium">Search</span>
        </div>
      </div>
    </div>
  );
};

export default AppStoreApp;
