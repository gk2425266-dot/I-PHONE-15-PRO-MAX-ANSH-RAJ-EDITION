
import React from 'react';

interface WeatherAppProps {
  onClose: () => void;
}

const WeatherApp: React.FC<WeatherAppProps> = ({ onClose }) => {
  return (
    <div className="w-full h-full bg-gradient-to-b from-sky-500 to-sky-300 animate-ios-zoom flex flex-col pt-16 overflow-y-auto">
      <div className="flex flex-col items-center text-white space-y-1">
        <h1 className="text-3xl font-normal">Cupertino</h1>
        <p className="text-7xl font-thin">72°</p>
        <p className="text-lg font-medium">Mostly Sunny</p>
        <p className="text-lg font-medium">H:80° L:58°</p>
      </div>

      <div className="px-6 mt-12 space-y-4 pb-20">
        <div className="bg-sky-400/30 backdrop-blur-md rounded-2xl p-4 text-white">
          <p className="text-xs font-bold uppercase border-b border-white/20 pb-2 mb-3">Hourly Forecast</p>
          <div className="flex space-x-6 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { t: 'Now', i: '☀️', d: '72°' },
              { t: '1PM', i: '☀️', d: '75°' },
              { t: '2PM', i: '🌤️', d: '78°' },
              { t: '3PM', i: '🌤️', d: '80°' },
              { t: '4PM', i: '☁️', d: '77°' },
              { t: '5PM', i: '🌧️', d: '72°' }
            ].map((h, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 flex-shrink-0">
                <span className="text-[10px] font-bold">{h.t}</span>
                <span className="text-xl">{h.i}</span>
                <span className="text-sm font-bold">{h.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-sky-400/30 backdrop-blur-md rounded-2xl p-4 text-white">
          <p className="text-xs font-bold uppercase border-b border-white/20 pb-2 mb-3">10-Day Forecast</p>
          {[
            { d: 'Today', i: '☀️', h: '80°', l: '58°' },
            { d: 'Thu', i: '🌤️', h: '78°', l: '56°' },
            { d: 'Fri', i: '⛈️', h: '68°', l: '52°' },
            { d: 'Sat', i: '☁️', h: '70°', l: '54°' },
            { d: 'Sun', i: '☀️', h: '74°', l: '55°' }
          ].map((day, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
              <span className="w-12 text-sm font-medium">{day.d}</span>
              <span className="text-xl">{day.i}</span>
              <div className="flex space-x-3 w-16 justify-end">
                <span className="text-sm opacity-60">{day.l}</span>
                <span className="text-sm font-medium">{day.h}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
