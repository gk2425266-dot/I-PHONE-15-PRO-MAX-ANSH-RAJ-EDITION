
import React from 'react';

interface StatusBarProps {
  time: Date;
  lightMode?: boolean;
  connectivity?: {
    wifi: boolean;
    bluetooth: boolean;
    data: boolean;
    airplane: boolean;
  };
}

const StatusBar: React.FC<StatusBarProps> = ({ time, lightMode = true, connectivity }) => {
  const textColor = lightMode ? 'text-white' : 'text-zinc-900';

  return (
    <div className={`absolute top-0 left-0 right-0 h-11 px-6 flex items-center justify-between z-[130] ${textColor} font-semibold text-sm pointer-events-none`}>
      <div className="flex-1 flex items-center">
        <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
      </div>
      
      <div className="flex items-center space-x-1.5">
        {connectivity?.airplane && (
          <span>✈️</span>
        )}
        
        {/* Signal */}
        {!connectivity?.airplane && (
          <div className="flex items-end space-x-0.5 h-3">
            <div className={`w-0.5 h-1 ${connectivity?.data ? (lightMode ? 'bg-white' : 'bg-black') : 'bg-white/20'}`} />
            <div className={`w-0.5 h-1.5 ${connectivity?.data ? (lightMode ? 'bg-white' : 'bg-black') : 'bg-white/20'}`} />
            <div className={`w-0.5 h-2 ${connectivity?.data ? (lightMode ? 'bg-white' : 'bg-black') : 'bg-white/20'}`} />
            <div className={`w-0.5 h-2.5 ${connectivity?.data ? (lightMode ? 'bg-white' : 'bg-black') : 'bg-white/20'}`} />
          </div>
        )}

        {/* WiFi */}
        {connectivity?.wifi && !connectivity?.airplane && (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21l-12-18h24z" />
          </svg>
        )}

        {/* Battery */}
        <div className={`w-6 h-3 border rounded-sm relative p-0.5 ${lightMode ? 'border-white/50' : 'border-black/50'}`}>
          <div className={`h-full w-[80%] rounded-px ${lightMode ? 'bg-white' : 'bg-black'}`} />
          <div className={`absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1 rounded-r-sm ${lightMode ? 'bg-white/50' : 'bg-black/50'}`} />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
