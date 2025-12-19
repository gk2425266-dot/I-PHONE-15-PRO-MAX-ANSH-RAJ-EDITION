
import React, { useRef } from 'react';
import { IslandState, AppID } from '../types';

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (id: AppID) => void;
  connectivity: {
    wifi: boolean;
    bluetooth: boolean;
    data: boolean;
    airplane: boolean;
  };
  toggleConnectivity: (key: any) => void;
  brightness: number;
  setBrightness: (val: number) => void;
  volume: number;
  setVolume: (val: number) => void;
  islandState: IslandState;
  setIslandState: (state: IslandState) => void;
}

const ControlCenter: React.FC<ControlCenterProps> = ({ 
  isOpen, 
  onClose, 
  onOpenApp,
  connectivity, 
  toggleConnectivity,
  brightness,
  setBrightness,
  volume,
  setVolume,
  islandState,
  setIslandState
}) => {
  const brightnessRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleSliderUpdate = (e: React.MouseEvent | React.TouchEvent, ref: React.RefObject<HTMLDivElement | null>, setter: (val: number) => void) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    const y = clientY - rect.top;
    const height = rect.height;
    const percentage = Math.max(0, Math.min(100, 100 - (y / height) * 100));
    setter(Math.round(percentage));
  };

  const handleDrag = (e: React.MouseEvent | React.TouchEvent, ref: React.RefObject<HTMLDivElement | null>, setter: (val: number) => void) => {
    const onMove = (moveEvent: MouseEvent | TouchEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const clientY = 'touches' in moveEvent ? moveEvent.touches[0].clientY : (moveEvent as MouseEvent).clientY;
      const y = clientY - rect.top;
      const percentage = Math.max(0, Math.min(100, 100 - (y / rect.height) * 100));
      setter(Math.round(percentage));
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
  };

  const quickAccessItems: { icon: string, label: string, appId?: AppID }[] = [
    { icon: '🔦', label: 'Flash' },
    { icon: '⏲️', label: 'Timer', appId: 'clock' },
    { icon: '➕', label: 'Calc', appId: 'calculator' },
    { icon: '📷', label: 'Cam', appId: 'camera' },
    { icon: '🔋', label: 'Battery' },
    { icon: '🏠', label: 'Home' },
    { icon: '🔍', label: 'Magnify' },
    { icon: '🎙️', label: 'Memo' }
  ];

  return (
    <div 
      className="absolute inset-0 z-[120] ios-blur flex flex-col p-8 pt-16 space-y-5 animate-slide-up"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="grid grid-cols-2 gap-4">
        {/* Connectivity Module */}
        <div className="bg-white/10 rounded-[2.2rem] p-5 grid grid-cols-2 gap-4 shadow-2xl border border-white/5">
          {[
            { id: 'airplane', icon: '✈️', color: 'bg-orange-500' },
            { id: 'data', icon: '📶', color: 'bg-green-500' },
            { id: 'wifi', icon: '🌐', color: 'bg-blue-500' },
            { id: 'bluetooth', icon: '💎', color: 'bg-blue-600' }
          ].map(conn => (
            <div 
              key={conn.id}
              onClick={() => toggleConnectivity(conn.id as any)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 active:scale-75 cursor-pointer ${connectivity[conn.id as keyof typeof connectivity] ? `${conn.color} text-white shadow-lg` : 'bg-white/10 text-white opacity-60'}`}
            >
              {conn.icon}
            </div>
          ))}
        </div>

        {/* Music Module */}
        <div 
          onClick={() => setIslandState(islandState.activity === 'music' ? { activity: 'none' } : { activity: 'music', title: 'Booyah Anthem', subtitle: 'Free Fire OST' })}
          className={`bg-white/10 rounded-[2.2rem] p-5 flex flex-col items-center justify-center space-y-3 active:bg-white/20 transition-all cursor-pointer border border-white/5 ${islandState.activity === 'music' ? 'ring-2 ring-orange-500/40' : ''}`}
        >
          <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">{islandState.activity === 'music' ? 'Playing' : 'No Media'}</p>
          <div className="flex space-x-5 text-xl text-white">
            <span className="active:scale-75 transition-transform">⏮</span>
            <span className="active:scale-75 transition-transform">⏯</span>
            <span className="active:scale-75 transition-transform">⏭</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 h-44">
        <div className="grid grid-rows-2 gap-4">
          <div className="bg-white/10 rounded-[1.8rem] flex items-center justify-center text-white text-2xl cursor-pointer active:scale-95 transition-all border border-white/5 shadow-lg">🔄</div>
          <div 
            onClick={() => setIslandState(islandState.activity === 'call' ? { activity: 'none' } : { activity: 'call', title: 'ANSH RAJ' })}
            className={`bg-white/10 rounded-[1.8rem] flex items-center justify-center text-white text-sm font-black space-x-2 cursor-pointer active:scale-95 transition-all border border-white/5 shadow-lg ${islandState.activity === 'call' ? 'bg-green-500/30' : ''}`}
          >
            <span>📞</span> <span>Call</span>
          </div>
        </div>

        {/* Sliders */}
        <div className="flex space-x-4">
          <div 
            ref={brightnessRef}
            onMouseDown={(e) => { handleSliderUpdate(e, brightnessRef, setBrightness); handleDrag(e, brightnessRef, setBrightness); }}
            onTouchStart={(e) => { handleSliderUpdate(e, brightnessRef, setBrightness); handleDrag(e, brightnessRef, setBrightness); }}
            className="flex-1 bg-white/10 rounded-[1.8rem] relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform shadow-lg"
          >
            <div className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-300 ease-out" style={{ height: `${brightness}%` }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-difference text-white text-lg">☀️</div>
          </div>
          <div 
            ref={volumeRef}
            onMouseDown={(e) => { handleSliderUpdate(e, volumeRef, setVolume); handleDrag(e, volumeRef, setVolume); }}
            onTouchStart={(e) => { handleSliderUpdate(e, volumeRef, setVolume); handleDrag(e, volumeRef, setVolume); }}
            className="flex-1 bg-white/10 rounded-[1.8rem] relative overflow-hidden cursor-pointer active:scale-[0.98] transition-transform shadow-lg"
          >
            <div className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-300 ease-out" style={{ height: `${volume}%` }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-difference text-white text-lg">🔊</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 pb-10">
        {quickAccessItems.map((item, i) => (
          <div 
            key={i} 
            onClick={() => { if (item.appId) { onOpenApp(item.appId); onClose(); } }}
            className="aspect-square bg-white/10 rounded-2xl flex flex-col items-center justify-center space-y-1 text-white active:bg-white/30 active:scale-90 transition-all cursor-pointer border border-white/5 shadow-lg"
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[8px] font-black uppercase opacity-40">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="flex-1" />
      <div className="text-center text-white/20 text-[9px] font-black tracking-[0.5em] uppercase pb-8">ANSH RAJ PRO</div>
    </div>
  );
};

export default ControlCenter;
