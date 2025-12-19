
import React from 'react';

interface IPhoneFrameProps {
  children: React.ReactNode;
  onHomeClick: () => void;
  onPowerDown?: () => void;
  onPowerUp?: () => void;
  onVolumeUp?: () => void;
  onVolumeDown?: () => void;
}

const IPhoneFrame: React.FC<IPhoneFrameProps> = ({ 
  children, 
  onPowerDown,
  onPowerUp,
  onVolumeUp,
  onVolumeDown 
}) => {
  // Provided back of phone image URL
  const BACK_IMAGE_URL = 'https://storage.googleapis.com/shm-api-v1-prod/media/2a97cf1e-6240-4107-afb9-4a9497e5ea75/input_file_0.png';

  return (
    <div 
      className="relative preserve-3d" 
      style={{ width: '375px', height: '812px' }}
    >
      {/* Front Face (Screen) */}
      <div 
        className="absolute inset-0 bg-zinc-900 border-[8px] border-zinc-800 rounded-[3.5rem] overflow-hidden z-10 shadow-2xl"
        style={{ transform: 'translateZ(10px)', backfaceVisibility: 'hidden' }}
      >
        <div className="w-full h-full relative z-10 rounded-[2.8rem] overflow-hidden">
          {children}
        </div>
      </div>

      {/* Back Face (Casing) - Using the provided image */}
      <div 
        className="absolute inset-0 bg-white border-[2px] border-zinc-200 rounded-[3.5rem] z-0 flex flex-col items-center justify-center shadow-inner overflow-hidden bg-cover bg-center"
        style={{ 
          transform: 'translateZ(-10px) rotateY(180deg)', 
          backfaceVisibility: 'hidden',
          backgroundImage: `url('${BACK_IMAGE_URL}')`,
          backgroundSize: '100% 100%'
        }}
      >
        {/* Discreet Developer Branding Overlay */}
        <div className="absolute bottom-16 text-center pointer-events-none w-full">
          <p className="text-zinc-400 text-[9px] font-bold uppercase tracking-[0.4em] opacity-30">Ansh Raj Edition</p>
        </div>
      </div>

      {/* Thickness / Sides - Silver/Aluminum Finish */}
      <div 
        className="absolute inset-0 bg-zinc-100 border-x-[12px] border-zinc-200 rounded-[3.5rem] opacity-100 shadow-[inset_0_0_15px_rgba(0,0,0,0.1)]" 
        style={{ transform: 'translateZ(0px)' }}
      />

      {/* Buttons */}
      {/* Side Button - Power (Right Side) */}
      <button 
        onMouseDown={onPowerDown}
        onMouseUp={onPowerUp}
        onMouseLeave={onPowerUp}
        onTouchStart={onPowerDown}
        onTouchEnd={onPowerUp}
        className="absolute top-40 -right-[12px] w-[6px] h-24 bg-zinc-300 rounded-l-md hover:bg-zinc-400 active:translate-x-[-2px] transition-all z-[100] cursor-pointer outline-none shadow-sm border border-zinc-200"
        style={{ transform: 'translateZ(5px)' }}
        aria-label="Power Button"
      />

      {/* Side Buttons - Volume (Left Side) */}
      <button 
        onClick={onVolumeUp}
        className="absolute top-32 -left-[12px] w-[6px] h-14 bg-zinc-300 rounded-r-md hover:bg-zinc-400 active:translate-x-[2px] transition-all z-[100] cursor-pointer outline-none shadow-sm border border-zinc-200"
        style={{ transform: 'translateZ(5px)' }}
        aria-label="Volume Up"
      />
      <button 
        onClick={onVolumeDown}
        className="absolute top-48 -left-[12px] w-[6px] h-14 bg-zinc-300 rounded-r-md hover:bg-zinc-400 active:translate-x-[2px] transition-all z-[100] cursor-pointer outline-none shadow-sm border border-zinc-200"
        style={{ transform: 'translateZ(5px)' }}
        aria-label="Volume Down"
      />
      
      {/* Mute Switch */}
      <div 
        className="absolute top-24 -left-[12px] w-[4px] h-8 bg-zinc-300 rounded-r-sm shadow-sm"
        style={{ transform: 'translateZ(5px)' }}
      />

      <style>{`
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </div>
  );
};

export default IPhoneFrame;
