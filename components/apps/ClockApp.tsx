
import React, { useState, useEffect } from 'react';

interface ClockAppProps {
  onClose: () => void;
  time: Date;
}

const ClockApp: React.FC<ClockAppProps> = ({ onClose, time }) => {
  const [activeTab, setActiveTab] = useState<'world' | 'stopwatch'>('world');
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setStopwatchTime(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-full bg-black animate-ios-zoom flex flex-col pt-12 text-white">
      <div className="px-6 py-4">
        <h1 className="text-3xl font-bold">{activeTab === 'world' ? 'World Clock' : 'Stopwatch'}</h1>
      </div>

      <div className="flex-1 px-4 overflow-y-auto">
        {activeTab === 'world' ? (
          <div className="space-y-4">
            {[
              { city: 'Cupertino', diff: 'Today, +0HRS', time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) },
              { city: 'New Delhi', diff: 'Today, +12.5HRS', time: '5:30 PM' },
              { city: 'London', diff: 'Today, -8HRS', time: '12:00 PM' },
              { city: 'Tokyo', diff: 'Tomorrow, +16HRS', time: '8:00 AM' }
            ].map((clock, i) => (
              <div key={i} className="flex justify-between items-center py-4 border-b border-zinc-800">
                <div>
                  <p className="text-zinc-500 text-xs font-medium uppercase tracking-tight">{clock.diff}</p>
                  <h2 className="text-2xl font-bold">{clock.city}</h2>
                </div>
                <span className="text-4xl font-light">{clock.time}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full space-y-20">
            <div className="text-7xl font-thin tracking-tighter w-full text-center">
              {formatStopwatch(stopwatchTime)}
            </div>
            <div className="flex justify-between w-full px-10">
              <button 
                onClick={() => { setStopwatchTime(0); setIsRunning(false); }}
                className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center font-medium"
              >
                Reset
              </button>
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className={`w-20 h-20 rounded-full flex items-center justify-center font-medium ${isRunning ? 'bg-red-900/40 text-red-500' : 'bg-green-900/40 text-green-500'}`}
              >
                {isRunning ? 'Stop' : 'Start'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="h-24 bg-zinc-900/50 backdrop-blur-md border-t border-zinc-800 flex justify-around items-center px-4 pb-4">
        <div 
          onClick={() => setActiveTab('world')}
          className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${activeTab === 'world' ? 'text-orange-500' : 'text-zinc-500'}`}
        >
          <span className="text-xl">🌐</span>
          <span className="text-[10px] font-medium">World Clock</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-500">
          <span className="text-xl">⏰</span>
          <span className="text-[10px] font-medium">Alarm</span>
        </div>
        <div 
          onClick={() => setActiveTab('stopwatch')}
          className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${activeTab === 'stopwatch' ? 'text-orange-500' : 'text-zinc-500'}`}
        >
          <span className="text-xl">⏱️</span>
          <span className="text-[10px] font-medium">Stopwatch</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-500">
          <span className="text-xl">⏳</span>
          <span className="text-[10px] font-medium">Timer</span>
        </div>
      </div>
    </div>
  );
};

export default ClockApp;
