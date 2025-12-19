
import React, { useState, useEffect } from 'react';

interface FreeFireAppProps {
  onClose: () => void;
}

const FreeFireApp: React.FC<FreeFireAppProps> = ({ onClose }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reduced from 3000ms to 1000ms
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full bg-black flex flex-col items-center justify-center space-y-4 animate-ios-zoom">
        <div className="relative">
          <div className="w-32 h-32 bg-orange-600 rounded-3xl flex items-center justify-center text-6xl transform rotate-3 shadow-2xl">
            🔥
          </div>
          <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-black font-black px-2 py-1 rounded text-xs">BOOYAH!</div>
        </div>
        <div className="w-48 h-1 bg-zinc-800 mt-10 rounded-full overflow-hidden">
          <div className="h-full bg-orange-500 animate-[loading_1s_linear]" style={{ width: '100%' }} />
        </div>
        <p className="text-orange-500/80 text-[10px] font-bold tracking-[0.3em] uppercase">Quick Start...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-zinc-900 animate-ios-zoom relative flex flex-col overflow-hidden">
       <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-110"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format')` }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

        <div className="relative z-10 flex-1 flex flex-col p-6">
          <div className="flex justify-between items-start">
            <div className="bg-black/50 backdrop-blur-md p-2 rounded-lg flex items-center space-x-2 border border-white/10">
              <div className="w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center">👤</div>
              <div>
                <p className="text-white text-[10px] font-bold">ANSH RAJ</p>
                <div className="flex space-x-0.5">
                  {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />)}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <div className="bg-black/50 p-2 rounded-lg text-yellow-400 text-xs font-bold flex items-center space-x-1">
                <span>💎</span> <span>999,999</span>
              </div>
              <div className="bg-black/50 p-2 rounded-lg text-white text-xs font-bold flex items-center space-x-1">
                <span>💰</span> <span>50,000</span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
             <div className="text-center">
                <h1 className="text-6xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400 drop-shadow-lg">FREE FIRE</h1>
                <p className="text-white/50 text-xs font-bold tracking-widest mt-2">BATTLEGROUNDS</p>
             </div>
          </div>

          <div className="mt-auto mb-8 flex flex-col items-center space-y-4">
             <button className="px-16 py-4 bg-gradient-to-r from-orange-600 to-orange-400 rounded-full text-white font-black text-2xl shadow-[0_0_30px_rgba(234,88,12,0.5)] hover:scale-105 active:scale-95 transition-all">
                START
             </button>
             <div className="flex space-x-8 text-white/60 text-xs font-bold">
               <button className="hover:text-white transition-colors">VAULT</button>
               <button className="hover:text-white transition-colors">PET</button>
               <button className="hover:text-white transition-colors">WEAPON</button>
             </div>
          </div>
        </div>

        <style>{`
          @keyframes loading {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}</style>
    </div>
  );
};

export default FreeFireApp;
