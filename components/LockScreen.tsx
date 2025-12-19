
import React, { useState, useEffect } from 'react';

interface LockScreenProps {
  onUnlock: () => void;
  time: Date;
}

const LockScreen: React.FC<LockScreenProps> = ({ onUnlock, time }) => {
  const [showPasscode, setShowPasscode] = useState(false);
  const [passcode, setPasscode] = useState<string>('');
  const [isError, setIsError] = useState(false);
  
  const CORRECT_PASSCODE = '5588';

  const dayName = time.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = time.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  const handleKeyPress = (num: string) => {
    if (passcode.length < 4) {
      const newPass = passcode + num;
      setPasscode(newPass);
      
      if (newPass.length === 4) {
        if (newPass === CORRECT_PASSCODE) {
          setTimeout(onUnlock, 150);
        } else {
          setIsError(true);
          setTimeout(() => {
            setPasscode('');
            setIsError(false);
          }, 500);
        }
      }
    }
  };

  const deleteLast = () => {
    setPasscode(passcode.slice(0, -1));
  };

  if (!showPasscode) {
    return (
      <div 
        className="w-full h-full flex flex-col items-center justify-between py-16 cursor-pointer"
        onClick={() => setShowPasscode(true)}
      >
        <div className="text-center text-white mt-10">
          <p className="text-xl font-medium opacity-90">{dayName}, {monthDay}</p>
          <h1 className="text-8xl font-bold tracking-tighter mt-2 drop-shadow-lg">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
          </h1>
        </div>

        <div className="flex flex-col items-center space-y-8 mb-4">
          <div className="flex space-x-12">
            <div className="w-12 h-12 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="w-12 h-12 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          
          <div className="text-white text-sm font-medium tracking-wide animate-pulse">
            Swipe up to open
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-black/40 backdrop-blur-2xl animate-slide-up flex flex-col items-center justify-center pt-12">
      <h2 className="text-white text-lg font-semibold mb-6">Enter Passcode</h2>
      
      {/* Passcode Dots */}
      <div className={`flex space-x-6 mb-16 ${isError ? 'animate-shake' : ''}`}>
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`w-3.5 h-3.5 rounded-full border border-white transition-all duration-200 ${
              passcode.length > i ? 'bg-white' : 'bg-transparent'
            }`} 
          />
        ))}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-x-6 gap-y-4">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
          <button
            key={num}
            onClick={() => handleKeyPress(num)}
            className="w-20 h-20 bg-white/10 rounded-full flex flex-col items-center justify-center text-white active:bg-white/30 transition-colors"
          >
            <span className="text-3xl font-normal leading-none">{num}</span>
            <span className="text-[10px] font-bold tracking-widest mt-0.5 opacity-60">
              {num === '2' ? 'ABC' : num === '3' ? 'DEF' : num === '4' ? 'GHI' : num === '5' ? 'JKL' : num === '6' ? 'MNO' : num === '7' ? 'PQRS' : num === '8' ? 'TUV' : num === '9' ? 'WXYZ' : ''}
            </span>
          </button>
        ))}
        <div />
        <button
          onClick={() => handleKeyPress('0')}
          className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-white text-3xl font-normal active:bg-white/30 transition-colors"
        >
          0
        </button>
        <div />
      </div>

      <div className="absolute bottom-16 flex justify-between w-full px-16 text-white text-sm font-semibold">
        <button onClick={() => setShowPasscode(false)}>Emergency</button>
        {passcode.length > 0 ? (
          <button onClick={deleteLast}>Delete</button>
        ) : (
          <button onClick={() => setShowPasscode(false)}>Cancel</button>
        )}
      </div>
    </div>
  );
};

export default LockScreen;
