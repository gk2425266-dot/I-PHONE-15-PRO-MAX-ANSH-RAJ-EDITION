
import React, { useState, useEffect, useRef } from 'react';
import IPhoneFrame from './components/IPhoneFrame';
import LockScreen from './components/LockScreen';
import HomeScreen from './components/HomeScreen';
import SettingsApp from './components/apps/SettingsApp';
import MinecraftApp from './components/apps/MinecraftApp';
import FreeFireApp from './components/apps/FreeFireApp';
import GeminiApp from './components/apps/GeminiApp';
import AppStoreApp from './components/apps/AppStoreApp';
import BrowserApp from './components/apps/BrowserApp';
import CalculatorApp from './components/apps/CalculatorApp';
import WeatherApp from './components/apps/WeatherApp';
import ClockApp from './components/apps/ClockApp';
import MessagesApp from './components/apps/MessagesApp';
import PhotosApp from './components/apps/PhotosApp';
import YouTubeApp from './components/apps/YouTubeApp';
import CameraApp from './components/apps/CameraApp';
import PhoneApp from './components/apps/PhoneApp';
import ControlCenter from './components/ControlCenter';
import MultitaskingView from './components/MultitaskingView';
import DynamicIsland from './components/DynamicIsland';
import StatusBar from './components/StatusBar';
import { AppID, IslandState } from './types';

const App: React.FC = () => {
  const [activeApp, setActiveApp] = useState<AppID>('lock');
  const [isLocked, setIsLocked] = useState(true);
  const [isPoweredOff, setIsPoweredOff] = useState(false);
  const [showPowerMenu, setShowPowerMenu] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [time, setTime] = useState(new Date());
  const [showControlCenter, setShowControlCenter] = useState(false);
  
  // 3D Rotation State with Smoothing
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });
  const requestRef = useRef<number>(null);

  const [islandState, setIslandState] = useState<IslandState>({ activity: 'none' });
  const longPressTimer = useRef<number | null>(null);
  const powerPressTimer = useRef<number | null>(null);

  // iPhone 15 Pro Max Natural Titanium Iconic Wallpaper Replica
  const WALLPAPER_URL = 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2000&auto=format';

  const [connectivity, setConnectivity] = useState({
    wifi: true,
    bluetooth: true,
    data: true,
    airplane: false,
  });

  const [brightness, setBrightness] = useState(100);
  const [volume, setVolume] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Smooth rotation animation loop
  const animate = () => {
    setRotation(prev => ({
      x: prev.x + (targetRotation.current.x - prev.x) * 0.1,
      y: prev.y + (targetRotation.current.y - prev.y) * 0.1
    }));
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleBgMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.target !== e.currentTarget) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    lastMousePos.current = { x: clientX, y: clientY };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - lastMousePos.current.x;
      const deltaY = clientY - lastMousePos.current.y;
      
      targetRotation.current = {
        x: targetRotation.current.x - deltaY * 0.4,
        y: targetRotation.current.y + deltaX * 0.4
      };
      
      lastMousePos.current = { x: clientX, y: clientY };
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const resetRotation = () => {
    targetRotation.current = { x: 0, y: 0 };
  };

  const handleUnlock = () => {
    setIsLocked(false);
    setActiveApp('home');
    setIslandState({ activity: 'alert', title: 'Unlocked' });
    setTimeout(() => setIslandState(prev => prev.activity === 'alert' ? { activity: 'none' } : prev), 2000);
  };

  const handleHomeClick = () => {
    if (isPoweredOff || isRestarting) return;
    if (showControlCenter) {
      setShowControlCenter(false);
      return;
    }
    if (!isLocked) {
      setActiveApp('home');
    }
  };

  const handlePowerDown = () => {
    if (isRestarting) return;
    powerPressTimer.current = window.setTimeout(() => {
      setShowPowerMenu(true);
      powerPressTimer.current = null;
    }, 1500);
  };

  const handlePowerUp = () => {
    if (powerPressTimer.current) {
      clearTimeout(powerPressTimer.current);
      powerPressTimer.current = null;
      if (isPoweredOff) {
        setIsRestarting(true);
        setTimeout(() => {
          setIsRestarting(false);
          setIsPoweredOff(false);
          setIsLocked(true);
          setActiveApp('lock');
        }, 3000);
        return;
      }
      if (showPowerMenu) return;
      if (activeApp !== 'home' && activeApp !== 'lock') {
        setActiveApp('home');
        setIslandState({ activity: 'alert', title: 'Home' });
        setTimeout(() => setIslandState(prev => prev.activity === 'alert' ? { activity: 'none' } : prev), 1500);
      } else if (!isLocked) {
        setIsLocked(true);
        setActiveApp('lock');
      }
    }
  };

  const handlePowerOffAction = () => {
    setShowPowerMenu(false);
    setIsPoweredOff(true);
  };

  const handleRestartAction = () => {
    setShowPowerMenu(false);
    setIsRestarting(true);
    setTimeout(() => {
      setIsRestarting(false);
      setIsPoweredOff(false);
      setIsLocked(true);
      setActiveApp('lock');
    }, 4000);
  };

  const handleVolumeChange = (delta: number) => {
    if (isPoweredOff || isRestarting) return;
    const newVol = Math.max(0, Math.min(100, volume + delta));
    setVolume(newVol);
    setIslandState({ activity: 'alert', title: `Volume: ${newVol}%` });
    setTimeout(() => setIslandState(prev => prev.activity === 'alert' ? { activity: 'none' } : prev), 2000);
  };

  const handleHomeBarMouseDown = () => {
    longPressTimer.current = window.setTimeout(() => {
      if (!isLocked && activeApp !== 'lock') {
        setActiveApp('multitasking');
      }
    }, 400);
  };

  const handleHomeBarMouseUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
      if (activeApp === 'multitasking') {
         setActiveApp('home');
      } else if (activeApp !== 'home') {
         handleHomeClick();
      }
    }
  };

  const renderApp = () => {
    if (isPoweredOff) return <div className="w-full h-full bg-black" />;
    if (isRestarting) return (
      <div className="w-full h-full bg-black flex items-center justify-center">
        <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl animate-ios-zoom">
           <span className="text-black text-4xl"></span>
        </div>
      </div>
    );
    if (isLocked) return <LockScreen onUnlock={handleUnlock} time={time} />;

    return (
      <div className="relative w-full h-full overflow-hidden">
        <div className={`w-full h-full transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] transform ${activeApp === 'home' ? 'scale-100' : 'scale-[0.9] opacity-0 blur-md pointer-events-none absolute'}`}>
           <HomeScreen onOpenApp={setActiveApp} />
        </div>
        
        {activeApp === 'multitasking' && (
          <div className="absolute inset-0 z-[60] ios-blur animate-ios-zoom">
            <MultitaskingView onSelectApp={setActiveApp} activeApp={activeApp} />
          </div>
        )}

        {activeApp !== 'home' && activeApp !== 'multitasking' && (
          <div className="absolute inset-0 z-40 animate-slide-up bg-black">
            {activeApp === 'settings' && (
              <SettingsApp 
                onClose={() => setActiveApp('home')} 
                connectivity={connectivity} 
                toggleConnectivity={(key) => setConnectivity(p => ({ ...p, [key]: !p[key]}))} 
              />
            )}
            {activeApp === 'minecraft' && <MinecraftApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'freefire' && <FreeFireApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'gemini' && <GeminiApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'appstore' && <AppStoreApp onClose={() => setActiveApp('home')} onDownloadState={setIslandState} />}
            {activeApp === 'browser' && <BrowserApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'calculator' && <CalculatorApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'weather' && <WeatherApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'clock' && <ClockApp onClose={() => setActiveApp('home')} time={time} />}
            {activeApp === 'messages' && <MessagesApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'photos' && <PhotosApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'youtube' && <YouTubeApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'camera' && <CameraApp onClose={() => setActiveApp('home')} />}
            {activeApp === 'phone' && (
              <PhoneApp 
                onClose={() => setActiveApp('home')} 
                onCallStart={(name) => setIslandState({ activity: 'call', title: name })}
              />
            )}
          </div>
        )}

        <ControlCenter 
          isOpen={showControlCenter} 
          onClose={() => setShowControlCenter(false)}
          onOpenApp={setActiveApp}
          connectivity={connectivity}
          toggleConnectivity={(key) => setConnectivity(p => ({ ...p, [key]: !p[key]}))}
          brightness={brightness}
          setBrightness={setBrightness}
          volume={volume}
          setVolume={setVolume}
          islandState={islandState}
          setIslandState={setIslandState}
        />
      </div>
    );
  };

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden perspective-2000 touch-none select-none"
      onMouseDown={handleBgMouseDown}
      onTouchStart={handleBgMouseDown}
    >
      <div className="fixed top-6 left-6 z-[200] space-y-1 pointer-events-none opacity-50">
        <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white text-[9px] font-black tracking-widest uppercase">
          Dynamic 3D View
        </div>
      </div>

      {(rotation.x !== 0 || rotation.y !== 0) && (
        <button 
          onClick={resetRotation}
          className="fixed top-6 right-6 z-[200] bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-[11px] font-bold transition-all active:scale-90"
        >
          Reset View
        </button>
      )}

      <div 
        className="preserve-3d"
        style={{ 
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          willChange: 'transform'
        }}
      >
        <IPhoneFrame 
          onHomeClick={handleHomeClick} 
          onPowerDown={handlePowerDown}
          onPowerUp={handlePowerUp}
          onVolumeUp={() => handleVolumeChange(10)}
          onVolumeDown={() => handleVolumeChange(-10)}
        >
          <div 
            className="relative w-full h-full overflow-hidden bg-black transition-all duration-300"
            style={{ filter: `brightness(${0.4 + (brightness / 100) * 0.6})` }}
          >
            {!isPoweredOff && !isRestarting && (
              <div 
                className={`wallpaper-container absolute inset-0 bg-cover bg-center ${!isLocked && (activeApp !== 'home' || activeApp === 'multitasking' || showControlCenter) ? 'scale-110 blur-2xl brightness-50' : 'scale-100'}`}
                style={{ backgroundImage: `url('${WALLPAPER_URL}')` }}
              />
            )}
            
            {!isPoweredOff && !isRestarting && (
              <>
                <DynamicIsland state={islandState} />
                {!isLocked && (
                  <div 
                    className="absolute top-0 right-0 w-32 h-14 z-[110] cursor-pointer" 
                    onClick={() => setShowControlCenter(true)}
                  />
                )}
                <StatusBar 
                  time={time} 
                  lightMode={activeApp === 'home' || activeApp === 'lock' || activeApp === 'weather' || activeApp === 'appstore' || showControlCenter} 
                  connectivity={connectivity}
                />
              </>
            )}

            <div className="relative w-full h-full">{renderApp()}</div>

            {showPowerMenu && (
              <div className="absolute inset-0 z-[300] ios-blur flex flex-col items-center justify-center p-8 space-y-6 animate-ios-zoom">
                <div className="text-white text-center mb-10">
                    <h3 className="text-2xl font-bold tracking-tight">System</h3>
                    <p className="text-white/60 text-sm mt-1">Select an action</p>
                </div>
                <button onClick={handlePowerOffAction} className="w-full bg-red-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-3 shadow-lg active:scale-95 transition-transform">
                    <span className="text-xl">⏻</span> <span>Power Off</span>
                </button>
                <button onClick={handleRestartAction} className="w-full bg-zinc-800 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-3 shadow-lg active:scale-95 transition-transform">
                    <span className="text-xl">↺</span> <span>Restart</span>
                </button>
                <button onClick={() => setShowPowerMenu(false)} className="mt-4 text-white font-semibold opacity-60 hover:opacity-100">Cancel</button>
              </div>
            )}
            
            {!isLocked && !isPoweredOff && !isRestarting && (
              <div 
                className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 z-[150] cursor-pointer flex items-center justify-center group"
                onMouseDown={handleHomeBarMouseDown}
                onMouseUp={handleHomeBarMouseUp}
                onTouchStart={handleHomeBarMouseDown}
                onTouchEnd={handleHomeBarMouseUp}
              >
                 <div className={`w-full h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                   activeApp === 'home' ? 'bg-white/30' : 'bg-white/70 group-hover:bg-white'
                 }`} />
              </div>
            )}
          </div>
        </IPhoneFrame>
      </div>
      
      <div className="fixed bottom-6 text-zinc-700 text-[10px] font-black tracking-[0.4em] uppercase pointer-events-none opacity-40">
        Developed by <span className="text-zinc-500">ANSH RAJ</span>
      </div>
    </div>
  );
};

export default App;
