
import React, { useState, useEffect } from 'react';
import { IslandState } from '../types';

interface DynamicIslandProps {
  state: IslandState;
  onTap?: () => void;
}

const DynamicIsland: React.FC<DynamicIslandProps> = ({ state, onTap }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (state.activity === 'none') {
      setIsExpanded(false);
    }
  }, [state.activity]);

  const getIslandWidth = () => {
    if (isExpanded) return 'w-[340px]';
    if (state.activity === 'music') return 'w-[190px]';
    if (state.activity === 'call') return 'w-[170px]';
    if (state.activity === 'download') return 'w-[150px]';
    if (state.activity === 'alert') return 'w-[210px]';
    return 'w-32';
  };

  const getIslandHeight = () => {
    if (isExpanded) return 'h-[170px]';
    return 'h-7';
  };

  if (state.activity === 'none' && !isExpanded) {
    return (
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full z-[200] flex items-center justify-center space-x-2 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
        <div className="w-2 h-2 rounded-full bg-zinc-900" />
        <div className="w-10 h-1.5 rounded-full bg-zinc-950" />
      </div>
    );
  }

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className={`absolute top-2 left-1/2 -translate-x-1/2 ${getIslandWidth()} ${getIslandHeight()} bg-black rounded-[2.2rem] z-[200] shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] overflow-hidden cursor-pointer flex flex-col active:scale-95`}
    >
      {!isExpanded && (
        <div className="w-full h-full flex items-center justify-between px-4 animate-ios-zoom">
          {state.activity === 'music' && (
            <>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-orange-500 rounded-sm flex items-center justify-center text-[10px] shadow-lg shadow-orange-500/20">🎵</div>
              </div>
              <div className="flex space-x-0.5 items-end h-3">
                <div className="w-0.5 bg-orange-500 animate-[wave_0.6s_ease-in-out_infinite]" style={{height: '60%'}} />
                <div className="w-0.5 bg-orange-500 animate-[wave_0.8s_ease-in-out_infinite]" style={{height: '100%'}} />
                <div className="w-0.5 bg-orange-500 animate-[wave_0.7s_ease-in-out_infinite]" style={{height: '40%'}} />
              </div>
            </>
          )}
          {state.activity === 'call' && (
            <>
              <div className="flex items-center space-x-1.5">
                <span className="text-green-500 text-[11px] font-black">04:12</span>
              </div>
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-[8px] animate-pulse">📞</div>
            </>
          )}
          {state.activity === 'download' && (
            <>
              <span className="text-[10px] font-black text-white/80 tracking-wider">DOWNLOADING</span>
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </>
          )}
          {state.activity === 'alert' && (
            <div className="w-full flex items-center justify-center space-x-2">
              <span className="text-xs font-black text-white tracking-tight">{state.title}</span>
              <span className="text-yellow-400">🔔</span>
            </div>
          )}
        </div>
      )}

      {isExpanded && (
        <div className="flex-1 p-6 flex flex-col justify-between animate-ios-zoom">
          {state.activity === 'music' && (
            <>
              <div className="flex space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-600 rounded-2xl shadow-xl flex items-center justify-center text-3xl">🎸</div>
                <div className="flex flex-col justify-center">
                  <h3 className="text-white font-black text-lg leading-none mb-1">Booyah Anthem</h3>
                  <p className="text-white/40 text-sm font-medium">Free Fire OST</p>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-1/3 transition-all duration-500" />
                </div>
                <div className="flex justify-between text-[10px] text-white/30 font-black tracking-widest uppercase">
                  <span>1:24</span>
                  <span>-2:45</span>
                </div>
                <div className="flex justify-center space-x-12 text-white text-3xl pt-2">
                  <span className="active:scale-75 transition-transform">⏮</span>
                  <span className="active:scale-75 transition-transform">⏯</span>
                  <span className="active:scale-75 transition-transform">⏭</span>
                </div>
              </div>
            </>
          )}
          {state.activity === 'call' && (
            <>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-3xl shadow-xl border border-white/5">👤</div>
                <div className="flex flex-col">
                  <h3 className="text-white font-black text-xl">ANSH RAJ</h3>
                  <p className="text-green-500 text-sm font-bold">Calling • 04:12</p>
                </div>
              </div>
              <div className="flex justify-around items-center pt-4">
                <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl shadow-xl active:scale-90 transition-transform">📞</div>
                <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center text-white text-2xl active:scale-90 transition-transform">🎙️</div>
                <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center text-white text-2xl active:scale-90 transition-transform">🔊</div>
              </div>
            </>
          )}
          {state.activity === 'download' && (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-4xl shadow-2xl animate-bounce">🧱</div>
              <div className="text-center">
                <h3 className="text-white font-black text-lg">Minecraft</h3>
                <p className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mt-1">Installing Assets</p>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-1000" style={{width: '60%'}} />
              </div>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes wave {
          0%, 100% { height: 40%; transform: scaleY(0.8); }
          50% { height: 100%; transform: scaleY(1.1); }
        }
      `}</style>
    </div>
  );
};

export default DynamicIsland;
