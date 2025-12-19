
import React, { useState, useEffect, useCallback } from 'react';

interface MinecraftAppProps {
  onClose: () => void;
}

type BlockType = 'air' | 'grass' | 'dirt' | 'stone' | 'wood' | 'leaves' | 'cobblestone';

interface BlockInfo {
  type: BlockType;
  emoji: string;
  color: string;
}

const BLOCKS: Record<BlockType, BlockInfo> = {
  air: { type: 'air', emoji: '', color: 'bg-sky-300/30' },
  grass: { type: 'grass', emoji: '🌿', color: 'bg-[#5da132]' },
  dirt: { type: 'dirt', emoji: '🟫', color: 'bg-[#855e42]' },
  stone: { type: 'stone', emoji: '🪨', color: 'bg-[#7d7d7d]' },
  wood: { type: 'wood', emoji: '🪵', color: 'bg-[#614126]' },
  leaves: { type: 'leaves', emoji: '🍃', color: 'bg-[#3b5e2b]' },
  cobblestone: { type: 'cobblestone', emoji: '🧱', color: 'bg-[#5a5a5a]' },
};

const WORLD_WIDTH = 10;
const WORLD_HEIGHT = 14;

const MinecraftApp: React.FC<MinecraftAppProps> = ({ onClose }) => {
  const [view, setView] = useState<'loading' | 'menu' | 'playing'>('loading');
  const [world, setWorld] = useState<BlockType[][]>([]);
  const [selectedBlock, setSelectedBlock] = useState<BlockType>('grass');
  const [isBreaking, setIsBreaking] = useState(false);

  // Initialize or load world
  useEffect(() => {
    const savedWorld = localStorage.getItem('minecraft_world');
    if (savedWorld) {
      try {
        setWorld(JSON.parse(savedWorld));
      } catch (e) {
        generateNewWorld();
      }
    } else {
      generateNewWorld();
    }

    const timer = setTimeout(() => setView('menu'), 1200);
    return () => clearTimeout(timer);
  }, []);

  const generateNewWorld = () => {
    const newWorld: BlockType[][] = [];
    for (let y = 0; y < WORLD_HEIGHT; y++) {
      const row: BlockType[] = [];
      for (let x = 0; x < WORLD_WIDTH; x++) {
        if (y > 9) row.push('stone');
        else if (y > 7) row.push('dirt');
        else if (y === 7) row.push('grass');
        else row.push('air');
      }
      newWorld.push(row);
    }
    setWorld(newWorld);
  };

  const saveWorld = useCallback((currentWorld: BlockType[][]) => {
    localStorage.setItem('minecraft_world', JSON.stringify(currentWorld));
  }, []);

  const handleBlockAction = (x: number, y: number) => {
    const newWorld = [...world.map(row => [...row])];
    if (isBreaking) {
      newWorld[y][x] = 'air';
    } else {
      if (newWorld[y][x] === 'air' || isBreaking) {
        newWorld[y][x] = selectedBlock;
      }
    }
    setWorld(newWorld);
    saveWorld(newWorld);
  };

  if (view === 'loading') {
    return (
      <div className="w-full h-full bg-[#1e1e1e] flex flex-col items-center justify-center space-y-6 animate-ios-zoom">
        <div className="w-32 h-32 bg-green-700 rounded-xl flex items-center justify-center text-6xl shadow-2xl border-b-8 border-green-900">
          🧱
        </div>
        <div className="w-48 h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 animate-[loading_1.2s_ease-in-out]" style={{ width: '100%' }} />
        </div>
        <p className="text-white font-mono text-sm tracking-widest uppercase animate-pulse">Mojang Studios</p>
      </div>
    );
  }

  if (view === 'menu') {
    return (
      <div className="w-full h-full bg-[#3c3c3c] animate-ios-zoom relative flex flex-col overflow-hidden select-none">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=800&auto=format')] bg-cover bg-center" />
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
          <h1 className="text-5xl font-black text-white drop-shadow-[0_6px_0_rgba(0,0,0,0.8)] text-center mb-16 italic tracking-tighter">
            MINECRAFT
          </h1>
          <div className="w-full space-y-4 max-w-[280px]">
            <button 
              onClick={() => setView('playing')}
              className="w-full py-4 bg-[#707070] border-b-4 border-black text-white font-bold text-xl hover:bg-[#808080] active:translate-y-1 active:border-b-0 transition-all shadow-lg"
            >
              Play
            </button>
            <button className="w-full py-4 bg-[#707070] border-b-4 border-black text-white font-bold text-xl opacity-60 cursor-not-allowed shadow-lg">
              Settings
            </button>
            <button className="w-full py-4 bg-[#707070] border-b-4 border-black text-white font-bold text-xl opacity-60 cursor-not-allowed shadow-lg">
              Marketplace
            </button>
          </div>
        </div>
        <div className="relative z-10 p-6 flex justify-between items-end">
          <span className="text-white font-bold text-[10px] bg-black/50 px-2 py-1 rounded">v1.21.ANSRAJ</span>
          <button onClick={onClose} className="text-white/50 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">Exit Game</button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#87ceeb] animate-ios-zoom relative flex flex-col select-none overflow-hidden">
      {/* HUD Top */}
      <div className="absolute top-12 left-0 right-0 z-20 px-4 flex justify-between items-center pointer-events-none">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-red-500 text-lg drop-shadow-md">❤️</span>)}
        </div>
        <button 
          onClick={() => setView('menu')}
          className="pointer-events-auto bg-zinc-800/80 text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border-b-2 border-black"
        >
          Pause
        </button>
      </div>

      {/* World Grid */}
      <div className="flex-1 grid grid-cols-10 grid-rows-14 gap-px bg-white/5">
        {world.map((row, y) => 
          row.map((type, x) => (
            <div 
              key={`${x}-${y}`}
              onClick={() => handleBlockAction(x, y)}
              className={`w-full h-full flex items-center justify-center text-xs transition-all duration-75 ${BLOCKS[type].color} ${type === 'air' ? '' : 'border-b-2 border-black/20 shadow-inner'}`}
            >
              {BLOCKS[type].emoji}
            </div>
          ))
        )}
      </div>

      {/* Toolbar */}
      <div className="h-32 bg-[#3c3c3c] border-t-4 border-black flex flex-col items-center justify-center px-4 space-y-4 pb-4">
        <div className="flex space-x-2 bg-black/40 p-1 rounded-lg">
          <button 
            onClick={() => setIsBreaking(false)}
            className={`px-4 py-1 rounded text-[10px] font-black uppercase tracking-widest transition-all ${!isBreaking ? 'bg-green-600 text-white shadow-lg' : 'text-white/40'}`}
          >
            Place
          </button>
          <button 
            onClick={() => setIsBreaking(true)}
            className={`px-4 py-1 rounded text-[10px] font-black uppercase tracking-widest transition-all ${isBreaking ? 'bg-red-600 text-white shadow-lg' : 'text-white/40'}`}
          >
            Break
          </button>
        </div>

        <div className="flex justify-between w-full overflow-x-auto scrollbar-hide space-x-2">
          {(Object.keys(BLOCKS) as BlockType[]).filter(k => k !== 'air').map((type) => (
            <button
              key={type}
              onClick={() => { setSelectedBlock(type); setIsBreaking(false); }}
              className={`flex-shrink-0 w-12 h-12 rounded-md flex items-center justify-center text-xl transition-all border-b-4 ${selectedBlock === type && !isBreaking ? 'bg-white/20 border-white scale-110 shadow-xl' : 'bg-black/20 border-black/40'}`}
            >
              {BLOCKS[type].emoji}
            </button>
          ))}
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

export default MinecraftApp;
