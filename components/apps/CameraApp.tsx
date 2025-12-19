
import React, { useEffect, useRef, useState, useMemo } from 'react';

interface CameraAppProps {
  onClose: () => void;
}

type CameraMode = 'photo' | 'video';

interface FilterOption {
  name: string;
  css: string;
}

const FILTERS: FilterOption[] = [
  { name: 'None', css: 'none' },
  { name: 'Mono', css: 'grayscale(100%)' },
  { name: 'Sepia', css: 'sepia(100%)' },
  { name: 'Vivid', css: 'contrast(1.2) saturate(1.4)' },
  { name: 'Cool', css: 'hue-rotate(180deg) saturate(1.2)' },
];

const CameraApp: React.FC<CameraAppProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shutterSoundRef = useRef<HTMLAudioElement | null>(null);
  const viewfinderRef = useRef<HTMLDivElement>(null);
  
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [mode, setMode] = useState<CameraMode>('photo');
  const [isRecording, setIsRecording] = useState(false);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [activeFilterIndex, setActiveFilterIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [zoom, setZoom] = useState(1.0);
  const [capabilities, setCapabilities] = useState<any>(null);
  const [focusPoint, setFocusPoint] = useState<{ x: number, y: number } | null>(null);
  
  const timerRef = useRef<number | null>(null);
  const lastPinchDist = useRef<number | null>(null);

  const startCamera = async (currentMode: CameraMode, currentFacing: 'user' | 'environment') => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      
      const constraints: MediaStreamConstraints = {
        video: { facingMode: currentFacing, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: currentMode === 'video'
      };
      
      const newStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(newStream);
      
      const videoTrack = newStream.getVideoTracks()[0];
      if (videoTrack?.getCapabilities) {
        setCapabilities(videoTrack.getCapabilities());
      }

      if (videoRef.current) videoRef.current.srcObject = newStream;
      setError(null);
      setZoom(1.0);
    } catch (err) {
      setError("Camera access denied.");
    }
  };

  useEffect(() => {
    startCamera(mode, facingMode);
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [facingMode, mode]);

  useEffect(() => {
    shutterSoundRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/702/702-preview.mp3');
    const saved = localStorage.getItem('ios_sim_photos');
    if (saved) {
      try {
        const photos = JSON.parse(saved);
        if (photos.length > 0) setLastPhoto(photos[0]);
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    if (stream && capabilities?.zoom) {
      const track = stream.getVideoTracks()[0];
      const clampedZoom = Math.min(Math.max(zoom, capabilities.zoom.min || 1), capabilities.zoom.max || 5);
      track.applyConstraints({ advanced: [{ zoom: clampedZoom } as any] }).catch(() => {});
    }
  }, [zoom, stream, capabilities]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastPinchDist.current = Math.sqrt(dx * dx + dy * dy);
    } else if (e.touches.length === 1) {
        const rect = viewfinderRef.current?.getBoundingClientRect();
        if (rect) {
            setFocusPoint({ x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top });
            setTimeout(() => setFocusPoint(null), 800);
        }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && lastPinchDist.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const delta = dist / lastPinchDist.current;
      setZoom(z => Math.min(Math.max(z * delta, 1.0), 5.0));
      lastPinchDist.current = dist;
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    shutterSoundRef.current?.play().catch(() => {});
    setIsFlashing(true);
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.filter = FILTERS[activeFilterIndex].css;
      if (facingMode === 'user') { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
      if (!capabilities?.zoom) {
        const sWidth = video.videoWidth / zoom;
        const sHeight = video.videoHeight / zoom;
        ctx.drawImage(video, (video.videoWidth - sWidth) / 2, (video.videoHeight - sHeight) / 2, sWidth, sHeight, 0, 0, canvas.width, canvas.height);
      } else {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setLastPhoto(dataUrl);
      const saved = localStorage.getItem('ios_sim_photos');
      const photos = saved ? JSON.parse(saved) : [];
      localStorage.setItem('ios_sim_photos', JSON.stringify([dataUrl, ...photos].slice(0, 50)));
    }
    setTimeout(() => setIsFlashing(false), 120);
  };

  return (
    <div className="w-full h-full bg-black animate-ios-zoom flex flex-col relative overflow-hidden select-none">
      <canvas ref={canvasRef} className="hidden" />

      {/* Top HUD */}
      <div className="absolute top-12 left-0 right-0 z-20 px-8 flex justify-between items-center text-white">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/5 active:scale-90 transition-transform">⚡</div>
        <div className="flex flex-col items-center">
          {isRecording ? (
            <div className="bg-red-600 px-3 py-1 rounded-full text-[10px] font-black animate-pulse flex items-center space-x-2 shadow-xl shadow-red-600/20">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
              <span>{Math.floor(recordingTime / 60).toString().padStart(2, '0')}:{(recordingTime % 60).toString().padStart(2, '0')}</span>
            </div>
          ) : <div className="bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full text-yellow-400 font-black text-[9px] uppercase tracking-[0.2em] shadow-lg">LIVE</div>}
        </div>
        <button onClick={onClose} className="text-white text-sm font-black tracking-tight opacity-80 hover:opacity-100 transition-opacity">DONE</button>
      </div>

      {/* Viewfinder */}
      <div ref={viewfinderRef} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={() => lastPinchDist.current = null} className="flex-1 relative bg-zinc-900 flex items-center justify-center overflow-hidden">
        {error ? <div className="text-white text-center opacity-40 font-bold p-10">{error}</div> : (
          <video ref={videoRef} autoPlay playsInline muted style={{ filter: FILTERS[activeFilterIndex].css, transform: capabilities?.zoom ? (facingMode === 'user' ? 'scaleX(-1)' : 'none') : `scale(${zoom}) ${facingMode === 'user' ? 'scaleX(-1)' : ''}` }} className="w-full h-full object-cover transition-all duration-500 ease-out" />
        )}
        
        {focusPoint && <div className="absolute w-14 h-14 border border-yellow-400 z-40 pointer-events-none animate-ios-zoom" style={{ left: focusPoint.x - 28, top: focusPoint.y - 28 }}><div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-1 bg-yellow-400" /><div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-1 bg-yellow-400" /><div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-px bg-yellow-400" /><div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-px bg-yellow-400" /></div>}
        
        {!error && <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-xl rounded-full px-4 py-1.5 border border-white/10 text-[10px] font-black text-white tracking-widest shadow-2xl animate-ios-zoom">{zoom.toFixed(1)}x</div>}
        
        <div className={`absolute inset-0 bg-white transition-opacity duration-150 pointer-events-none z-30 ${isFlashing ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* Controls */}
      <div className="h-60 bg-black flex flex-col items-center justify-center space-y-6 pb-12 z-50">
        {showFilters && (
          <div className="flex space-x-5 px-6 overflow-x-auto w-full scrollbar-hide py-2 animate-ios-zoom">
            {FILTERS.map((f, i) => (
              <button key={f.name} onClick={() => setActiveFilterIndex(i)} className={`flex-shrink-0 flex flex-col items-center space-y-2 transition-all duration-300 ${activeFilterIndex === i ? 'scale-110' : 'opacity-40 grayscale'}`}>
                <div className="w-12 h-12 rounded-xl border-2 border-white/20 bg-zinc-800 bg-cover shadow-xl" style={{ filter: f.css, backgroundImage: `url('https://picsum.photos/seed/filter/100/100')` }} />
                <span className="text-[9px] font-black text-white uppercase tracking-widest">{f.name}</span>
              </button>
            ))}
          </div>
        )}

        <div className="flex space-x-8 text-[11px] font-black uppercase tracking-[0.2em]">
          <button onClick={() => setMode('video')} className={`transition-all duration-300 ${mode === 'video' ? 'text-yellow-400' : 'text-white/30'}`}>Video</button>
          <button onClick={() => setMode('photo')} className={`transition-all duration-300 ${mode === 'photo' ? 'text-yellow-400' : 'text-white/30'}`}>Photo</button>
          <button className="text-white/10 cursor-default">Portrait</button>
        </div>

        <div className="flex items-center justify-between w-full px-14">
          <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-white/10 overflow-hidden active:scale-90 transition-transform shadow-lg">{lastPhoto && <img src={lastPhoto} className="w-full h-full object-cover" />}</div>
          <button onClick={mode === 'photo' ? takePhoto : () => setIsRecording(!isRecording)} className="w-20 h-20 rounded-full border-[5px] border-white/30 p-1.5 active:scale-90 transition-all duration-300 shadow-2xl"><div className={`w-full h-full rounded-full transition-all duration-500 ${mode === 'photo' ? 'bg-white' : 'bg-red-600'} ${isRecording ? 'scale-75 rounded-2xl' : 'scale-100'}`} /></button>
          <div className="flex flex-col space-y-3">
            <button onClick={() => setFacingMode(p => p === 'user' ? 'environment' : 'user')} className="w-12 h-12 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-white text-xl active:rotate-180 transition-all duration-700 shadow-lg">🔄</button>
            <button onClick={() => setShowFilters(!showFilters)} className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 shadow-lg ${showFilters ? 'bg-yellow-400 text-black' : 'bg-zinc-900 border border-white/5 text-white'}`}>💠</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraApp;
