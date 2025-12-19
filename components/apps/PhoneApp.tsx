
import React, { useState } from 'react';

interface PhoneAppProps {
  onClose: () => void;
  onCallStart?: (name: string) => void;
}

type PhoneTab = 'favorites' | 'recents' | 'contacts' | 'keypad' | 'voicemail';

const PhoneApp: React.FC<PhoneAppProps> = ({ onClose, onCallStart }) => {
  const [activeTab, setActiveTab] = useState<PhoneTab>('keypad');
  const [dialedNumber, setDialedNumber] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const [currentCallName, setCurrentCallName] = useState('');

  const keypad = [
    { num: '1', sub: '' }, { num: '2', sub: 'ABC' }, { num: '3', sub: 'DEF' },
    { num: '4', sub: 'GHI' }, { num: '5', sub: 'JKL' }, { num: '6', sub: 'MNO' },
    { num: '7', sub: 'PQRS' }, { num: '8', sub: 'TUV' }, { num: '9', sub: 'WXYZ' },
    { num: '*', sub: '' }, { num: '0', sub: '+' }, { num: '#', sub: '' },
  ];

  const recents = [
    { name: 'Ansh Raj', type: 'Mobile', time: '10:42 AM', missed: false },
    { name: '9876543210', type: 'Unknown', time: '9:15 AM', missed: true },
    { name: 'Free Fire Team', type: 'Work', time: 'Yesterday', missed: false },
    { name: 'Minecraft Support', type: 'Support', time: 'Monday', missed: false },
  ];

  const handleKeyPress = (val: string) => {
    if (dialedNumber.length < 15) {
      setDialedNumber(prev => prev + val);
    }
  };

  const handleCall = (nameOrNum?: string) => {
    const target = nameOrNum || dialedNumber || 'Unknown';
    if (!target) return;
    setCurrentCallName(target);
    setIsCalling(true);
    if (onCallStart) onCallStart(target);
  };

  const endCall = () => {
    setIsCalling(false);
  };

  if (isCalling) {
    return (
      <div className="w-full h-full bg-zinc-900 animate-ios-zoom flex flex-col items-center pt-24 text-white">
        <div className="flex flex-col items-center space-y-2 mb-20">
          <h2 className="text-3xl font-medium">{currentCallName}</h2>
          <p className="text-zinc-400 font-medium">calling...</p>
        </div>

        <div className="grid grid-cols-3 gap-8 mb-24">
          {['mute', 'keypad', 'speaker', 'add call', 'FaceTime', 'contacts'].map((btn, i) => (
            <div key={i} className="flex flex-col items-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-xl">
                {btn === 'mute' ? '🎙️' : btn === 'keypad' ? '🔢' : btn === 'speaker' ? '🔊' : btn === 'add call' ? '➕' : btn === 'FaceTime' ? '📹' : '👤'}
              </div>
              <span className="text-[10px] font-medium capitalize">{btn}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={endCall}
          className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-3xl shadow-xl active:scale-90 transition-transform"
        >
          📞
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12 select-none">
      {/* Header */}
      <div className="px-6 py-2">
        {activeTab === 'recents' && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-blue-500 text-sm font-medium">Edit</span>
            <div className="bg-zinc-100 rounded-lg p-0.5 flex">
              <button className="px-4 py-1 rounded-md bg-white shadow-sm text-xs font-bold text-black">All</button>
              <button className="px-4 py-1 rounded-md text-xs font-bold text-zinc-500">Missed</button>
            </div>
            <div className="w-8" />
          </div>
        )}
        <h1 className="text-3xl font-bold text-black capitalize">{activeTab}</h1>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-20 scrollbar-hide">
        {activeTab === 'keypad' && (
          <div className="flex flex-col items-center h-full pt-8">
            <div className="h-16 flex items-center justify-center mb-8">
              <span className="text-4xl text-black font-light tracking-widest">{dialedNumber}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
              {keypad.map((k) => (
                <button
                  key={k.num}
                  onClick={() => handleKeyPress(k.num)}
                  className="w-20 h-20 bg-zinc-100 rounded-full flex flex-col items-center justify-center text-black active:bg-zinc-200 transition-colors"
                >
                  <span className="text-3xl font-normal leading-none">{k.num}</span>
                  <span className="text-[8px] font-bold tracking-[0.2em] mt-1 opacity-60 h-2">{k.sub}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center space-x-12">
              <div className="w-16" />
              <button 
                onClick={() => handleCall()}
                className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-3xl text-white shadow-lg active:scale-95 transition-transform"
              >
                📞
              </button>
              <button 
                onClick={() => setDialedNumber(prev => prev.slice(0, -1))}
                className="w-16 h-16 flex items-center justify-center text-2xl text-zinc-300 active:text-zinc-500 transition-colors"
              >
                ⌫
              </button>
            </div>
          </div>
        )}

        {activeTab === 'recents' && (
          <div className="divide-y divide-zinc-100 mt-4">
            {recents.map((call, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between py-3 active:bg-zinc-50 cursor-pointer"
                onClick={() => handleCall(call.name)}
              >
                <div className="flex flex-col">
                  <span className={`font-bold ${call.missed ? 'text-red-500' : 'text-black'}`}>{call.name}</span>
                  <span className="text-xs text-zinc-400 font-medium">{call.type}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-zinc-400 font-medium">{call.time}</span>
                  <span className="text-blue-500 text-lg">ⓘ</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'favorites' || activeTab === 'contacts' || activeTab === 'voicemail') && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-400">
            <span className="text-5xl mb-4">📭</span>
            <p className="font-medium">No {activeTab} yet</p>
          </div>
        )}
      </div>

      {/* Tab Bar */}
      <div className="h-24 bg-white/95 backdrop-blur-md border-t border-zinc-200 flex justify-around items-center px-4 pb-8 z-50">
        {[
          { id: 'favorites', icon: '⭐', label: 'Favorites' },
          { id: 'recents', icon: '🕒', label: 'Recents' },
          { id: 'contacts', icon: '👤', label: 'Contacts' },
          { id: 'keypad', icon: '🔢', label: 'Keypad' },
          { id: 'voicemail', icon: '📼', label: 'Voicemail' },
        ].map((tab) => (
          <div 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as PhoneTab)}
            className={`flex flex-col items-center space-y-1 cursor-pointer transition-colors ${activeTab === tab.id ? 'text-blue-500' : 'text-zinc-400'}`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-[9px] font-bold">{tab.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhoneApp;
