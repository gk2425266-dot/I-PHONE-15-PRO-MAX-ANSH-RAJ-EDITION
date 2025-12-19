
import React, { useState, useEffect } from 'react';

interface PhotosAppProps {
  onClose: () => void;
}

const PhotosApp: React.FC<PhotosAppProps> = ({ onClose }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [userPhotos, setUserPhotos] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('ios_sim_photos');
    if (saved) {
      try {
        setUserPhotos(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved photos", e);
      }
    }
  }, []);

  const placeholderImages = Array.from({ length: 15 }).map((_, i) => `https://picsum.photos/seed/photo-${i}/400/400`);
  const allImages = [...userPhotos, ...placeholderImages];

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12 select-none">
      <div className="px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-black">Photos</h1>
        <span className="text-blue-500 font-medium">Select</span>
      </div>

      <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
        <div className="px-6 mb-6">
          <div className="flex space-x-6 overflow-x-auto scrollbar-hide">
            {['Years', 'Months', 'Days', 'All Photos'].map((tab, i) => (
              <span key={i} className={`text-sm font-bold whitespace-nowrap px-4 py-1.5 rounded-full ${i === 3 ? 'bg-zinc-100 text-black' : 'text-zinc-400'}`}>
                {tab}
              </span>
            ))}
          </div>
        </div>

        {userPhotos.length > 0 && (
            <div className="px-6 mb-2">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Captured by You</h3>
            </div>
        )}

        <div className="grid grid-cols-3 gap-0.5">
          {allImages.map((url, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedPhoto(url)}
              className="aspect-square relative active:opacity-70 transition-opacity cursor-pointer overflow-hidden bg-zinc-100"
            >
              <img src={url} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="absolute inset-0 z-[60] bg-black animate-ios-zoom flex flex-col">
          <div className="h-20 flex items-center justify-between px-6 pt-8">
            <button onClick={() => setSelectedPhoto(null)} className="text-white text-xl">‹</button>
            <div className="text-center">
              <p className="text-white text-xs font-bold">Today</p>
              <p className="text-white/60 text-[10px]">Recent</p>
            </div>
            <div className="w-6" />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <img src={selectedPhoto} alt="Full View" className="max-w-full max-h-full object-contain" />
          </div>
          <div className="h-20 flex justify-around items-center px-10 pb-4 bg-black/40 backdrop-blur-md">
            <span className="text-blue-500 text-2xl cursor-pointer active:scale-90 transition-transform">📤</span>
            <span className="text-blue-500 text-2xl cursor-pointer active:scale-90 transition-transform">❤️</span>
            <span className="text-blue-500 text-2xl cursor-pointer active:scale-90 transition-transform">ℹ️</span>
            <span 
                onClick={() => {
                    const filtered = userPhotos.filter(p => p !== selectedPhoto);
                    setUserPhotos(filtered);
                    localStorage.setItem('ios_sim_photos', JSON.stringify(filtered));
                    setSelectedPhoto(null);
                }}
                className="text-blue-500 text-2xl cursor-pointer active:scale-90 transition-transform"
            >
                🗑️
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-t border-zinc-200 flex justify-around items-center z-50">
        <div className="flex flex-col items-center text-blue-500">
          <span className="text-xl">🖼️</span>
          <span className="text-[10px] font-medium">Library</span>
        </div>
        <div className="flex flex-col items-center text-zinc-400">
          <span className="text-xl">⭐</span>
          <span className="text-[10px] font-medium">For You</span>
        </div>
        <div className="flex flex-col items-center text-zinc-400">
          <span className="text-xl">📁</span>
          <span className="text-[10px] font-medium">Albums</span>
        </div>
        <div className="flex flex-col items-center text-zinc-400">
          <span className="text-xl">🔍</span>
          <span className="text-[10px] font-medium">Search</span>
        </div>
      </div>
    </div>
  );
};

export default PhotosApp;
