
import React, { useState } from 'react';

interface YouTubeAppProps {
  onClose: () => void;
}

const YouTubeApp: React.FC<YouTubeAppProps> = () => {
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Simulated videos from ANSH_GAMING_5291 channel
  // Using high-quality gaming IDs as placeholders for a workable experience
  const channelVideos = [
    { id: 'aqz-KE-bpKQ', title: 'INSANE FREE FIRE CLUTCH! 🎯 - ANSH GAMING', views: '1.2M', time: '2 days ago', duration: '10:45' },
    { id: 'dQw4w9WgXcQ', title: 'HOW TO GET FREE DIAMONDS 💎 (2024)', views: '850K', time: '5 days ago', duration: '08:12' },
    { id: 'YE7VzlLtp-4', title: 'MINECRAFT SURVIVAL EPISODE 1 🧱', views: '2.4M', time: '1 week ago', duration: '15:30' },
    { id: 'tgbNymZ7vqY', title: 'LIVE: RANK PUSHING TO GRANDMASTER 🔥', views: '15K watching', time: 'LIVE', duration: 'LIVE' }
  ];

  const playVideo = (id: string) => {
    setCurrentVideoId(id);
  };

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12">
      {/* Header */}
      <div className="px-4 py-2 bg-white flex items-center justify-between border-b border-zinc-100 sticky top-0 z-20">
        <div className="flex items-center space-x-1">
          <span className="text-red-600 text-2xl">▶️</span>
          <span className="font-bold text-xl tracking-tighter">YouTube</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-xl">🔍</span>
          <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">AG</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-zinc-50 pb-20 scrollbar-hide">
        
        {/* Channel Banner/Profile */}
        <div className="bg-white border-b border-zinc-200 pb-4">
          <div className="h-24 bg-gradient-to-r from-orange-500 to-red-600 w-full relative">
             <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-white/40 font-black text-4xl italic tracking-widest">ANSH GAMING</span>
             </div>
          </div>
          <div className="px-4 -mt-6 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-orange-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white text-3xl font-black mb-2">
              AG
            </div>
            <h1 className="text-xl font-bold text-zinc-900">ANSH GAMING</h1>
            <p className="text-xs text-zinc-500 mb-4">@ANSH_GAMING_5291 • 5.2M subscribers • 150 videos</p>
            
            <div className="flex space-x-2 w-full max-w-xs">
              <button 
                onClick={() => setIsSubscribed(!isSubscribed)}
                className={`flex-1 py-2 rounded-full font-bold text-sm transition-all ${isSubscribed ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-900 text-white active:scale-95'}`}
              >
                {isSubscribed ? '✓ Subscribed' : 'Subscribe'}
              </button>
              <button className="bg-zinc-100 px-4 py-2 rounded-full text-zinc-900 font-bold text-sm active:scale-95 transition-all">
                Join
              </button>
            </div>
          </div>

          <div className="mt-6 flex space-x-6 px-4 overflow-x-auto scrollbar-hide border-t border-zinc-100 pt-3">
             {['Home', 'Videos', 'Shorts', 'Live', 'Playlists'].map((tab, i) => (
               <span key={i} className={`text-sm font-bold pb-2 whitespace-nowrap ${i === 1 ? 'border-b-2 border-zinc-900' : 'text-zinc-500'}`}>
                 {tab}
               </span>
             ))}
          </div>
        </div>

        {/* Video Player (Overlay when active) */}
        {currentVideoId && (
          <div className="bg-black aspect-video sticky top-0 z-30 shadow-2xl">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&modestbranding=1&rel=0`}
              title="ANSH GAMING Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button 
              onClick={() => setCurrentVideoId(null)}
              className="absolute top-2 right-2 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Video Feed */}
        <div className="p-0">
          <div className="px-4 py-3">
            <h3 className="text-sm font-bold text-zinc-900">Recent uploads</h3>
          </div>
          {channelVideos.map((video) => (
            <div 
              key={video.id} 
              className="mb-1 bg-white active:bg-zinc-100 transition-colors cursor-pointer"
              onClick={() => playVideo(video.id)}
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} 
                  alt={video.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1 rounded font-bold">
                  {video.duration}
                </div>
                {video.time === 'LIVE' && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                    LIVE
                  </div>
                )}
              </div>
              <div className="p-3 flex space-x-3">
                <div className="w-9 h-9 bg-orange-600 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">AG</div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-zinc-900 leading-tight mb-1 line-clamp-2">{video.title}</h3>
                  <p className="text-[11px] text-zinc-500 font-medium">ANSH GAMING • {video.views} • {video.time}</p>
                </div>
                <span className="text-zinc-400 font-bold px-1 text-lg">⋮</span>
              </div>
            </div>
          ))}
        </div>

        {/* Channel Link Info */}
        <div className="p-6 text-center bg-zinc-100 mt-4">
           <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-2">Official Channel Link</p>
           <p className="text-blue-500 text-xs break-all font-medium mb-4 cursor-pointer hover:underline">
             youtube.com/@ANSH_GAMING_5291
           </p>
           <button className="bg-white border border-zinc-300 px-6 py-2 rounded-full text-zinc-700 text-xs font-bold active:scale-95 transition-all">
             Visit on Web
           </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-md border-t border-zinc-200 flex justify-around items-center px-6">
        <div className="flex flex-col items-center space-y-1 text-zinc-900">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">Home</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">📽️</span>
          <span className="text-[10px] font-medium">Shorts</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <div className="w-10 h-10 border-2 border-zinc-200 rounded-full flex items-center justify-center text-2xl font-light">+</div>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">📺</span>
          <span className="text-[10px] font-medium">Subs</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-zinc-400">
          <span className="text-xl">📁</span>
          <span className="text-[10px] font-medium">Library</span>
        </div>
      </div>
    </div>
  );
};

export default YouTubeApp;
