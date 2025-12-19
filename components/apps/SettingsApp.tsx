
import React from 'react';

interface SettingsAppProps {
  onClose: () => void;
  connectivity: {
    wifi: boolean;
    bluetooth: boolean;
    data: boolean;
    airplane: boolean;
  };
  toggleConnectivity: (key: any) => void;
}

const SettingsApp: React.FC<SettingsAppProps> = ({ onClose, connectivity, toggleConnectivity }) => {
  return (
    <div className="w-full h-full bg-zinc-50 animate-ios-zoom flex flex-col pt-12">
      <div className="px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-black">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-6 pb-20">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center px-4 py-3 space-x-4 border-b border-zinc-100 active:bg-zinc-50 cursor-pointer">
            <div className="w-12 h-12 bg-zinc-200 rounded-full flex items-center justify-center text-xl">👤</div>
            <div className="flex-1">
              <p className="text-lg font-semibold text-black">ANSH RAJ</p>
              <p className="text-xs text-zinc-500">Apple ID, iCloud+, Media & Purchases</p>
            </div>
            <span className="text-zinc-400 text-lg">›</span>
          </div>
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          {[
            { id: 'airplane', name: 'Airplane Mode', icon: '✈️', color: 'bg-orange-400' },
            { id: 'wifi', name: 'Wi-Fi', icon: '📶', color: 'bg-blue-500', value: connectivity.wifi ? 'Raj_WiFi' : 'Off' },
            { id: 'bluetooth', name: 'Bluetooth', icon: '💎', color: 'bg-blue-600', value: connectivity.bluetooth ? 'On' : 'Off' },
            { id: 'data', name: 'Cellular', icon: '📶', color: 'bg-green-500', value: connectivity.data ? 'On' : 'Off' }
          ].map((item, i) => (
            <div key={i} className="flex items-center px-4 py-3 border-b border-zinc-100 last:border-0">
              <div className={`w-7 h-7 ${item.color} rounded-lg flex items-center justify-center text-white text-xs mr-3`}>
                {item.icon}
              </div>
              <span className="flex-1 text-black font-medium">{item.name}</span>
              {item.value && <span className="text-zinc-400 text-sm mr-2">{item.value}</span>}
              <div 
                onClick={() => toggleConnectivity(item.id as any)}
                className={`w-12 h-6 rounded-full p-1 transition-all duration-300 cursor-pointer ${connectivity[item.id as keyof typeof connectivity] ? 'bg-green-500' : 'bg-zinc-200'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${connectivity[item.id as keyof typeof connectivity] ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 py-4 space-y-2">
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Device Information</h2>
            <div className="flex justify-between text-sm py-1">
              <span className="text-zinc-500">Model Name</span>
              <span className="text-black font-medium">iPhone 15 Pro Max</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span className="text-zinc-500">Software Version</span>
              <span className="text-black font-medium">iOS 17.5.1</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span className="text-zinc-500">Developer</span>
              <span className="text-indigo-600 font-bold underline cursor-pointer">ANSH RAJ</span>
            </div>
          </div>
        </div>

        <div className="text-center text-zinc-400 text-[10px] leading-relaxed px-4">
          This iOS simulator was custom engineered for high performance gaming and AI integration. 
          All rights reserved © 2024 ANSH RAJ.
        </div>
      </div>
    </div>
  );
};

export default SettingsApp;
