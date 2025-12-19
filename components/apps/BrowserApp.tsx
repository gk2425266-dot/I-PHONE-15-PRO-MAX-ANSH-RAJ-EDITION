
import React, { useState, useRef } from 'react';

interface BrowserAppProps {
  onClose: () => void;
}

const BrowserApp: React.FC<BrowserAppProps> = ({ onClose }) => {
  const [urlInput, setUrlInput] = useState('google.com');
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const navigateTo = (url: string) => {
    setLoading(true);
    let targetUrl = url.toLowerCase();
    
    // Auto-fix URLs
    if (targetUrl === 'youtube' || targetUrl === 'youtube.com' || targetUrl === 'www.youtube.com') {
      targetUrl = 'https://www.youtube.com/embed?listType=search&list=trending';
    } else if (!targetUrl.startsWith('http')) {
      // If it looks like a domain, add https
      if (targetUrl.includes('.')) {
        targetUrl = 'https://' + targetUrl;
      } else {
        // Otherwise, search google
        targetUrl = `https://www.google.com/search?q=${encodeURIComponent(url)}&igu=1`;
      }
    }

    setUrlInput(url);
    setCurrentUrl(targetUrl);
    
    // Simulate quick loading
    setTimeout(() => setLoading(false), 600);
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlInput.trim()) {
      navigateTo(urlInput);
    }
  };

  const shortcuts = [
    { n: 'YouTube', c: '🔴', url: 'www.youtube.com' },
    { n: 'Google', c: '🔍', url: 'google.com' },
    { n: 'Wikipedia', c: '📖', url: 'wikipedia.org' },
    { n: 'Twitter', c: '🐦', url: 'twitter.com' }
  ];

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12">
      {/* Address Bar Area */}
      <div className="px-4 py-2 bg-zinc-100 flex items-center space-x-2 border-b border-zinc-200">
        <form onSubmit={handleUrlSubmit} className="flex-1 bg-zinc-200 rounded-xl px-3 py-2 flex items-center space-x-2 text-zinc-500 text-xs focus-within:bg-zinc-300 transition-colors">
          <span className="opacity-50">🔒</span>
          <input 
            type="text" 
            value={urlInput} 
            onChange={(e) => setUrlInput(e.target.value)}
            className="bg-transparent border-none focus:outline-none flex-1 text-black font-medium"
            placeholder="Search or enter website"
          />
          {urlInput && (
            <button type="button" onClick={() => setUrlInput('')} className="text-zinc-400 font-bold">✕</button>
          )}
        </form>
        <button 
          onClick={() => setCurrentUrl(null)} 
          className="text-blue-500 text-sm font-semibold active:opacity-50"
        >
          Home
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative bg-white overflow-hidden">
        {!currentUrl ? (
          <div className="flex flex-col items-center pt-16 animate-ios-zoom">
            <div className="text-5xl font-black tracking-tighter flex space-x-1 mb-10 select-none">
              <span className="text-blue-500">S</span>
              <span className="text-red-500">a</span>
              <span className="text-yellow-500">f</span>
              <span className="text-blue-500">a</span>
              <span className="text-green-500">r</span>
              <span className="text-red-500">i</span>
            </div>
            
            <div className="grid grid-cols-4 gap-6 w-[85%]">
              {shortcuts.map((item, i) => (
                <button 
                  key={i} 
                  onClick={() => navigateTo(item.url)}
                  className="flex flex-col items-center space-y-2 group active:scale-95 transition-transform"
                >
                  <div className="w-14 h-14 bg-zinc-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:bg-zinc-200 transition-colors border border-zinc-200/50">
                    {item.c}
                  </div>
                  <span className="text-[11px] text-zinc-600 font-bold tracking-tight">{item.n}</span>
                </button>
              ))}
            </div>

            <div className="mt-16 w-full px-8">
              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Privacy Report</h3>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">🛡️</div>
                  <p className="text-xs text-zinc-600 font-medium">In the last seven days, Safari has prevented 42 trackers from profiling you.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full relative">
            {loading && (
              <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <iframe 
              ref={iframeRef}
              src={currentUrl} 
              className="w-full h-full border-none"
              title="Browser View"
              onLoad={() => setLoading(false)}
            />
          </div>
        )}
      </div>

      {/* Safari Navigation Bar */}
      <div className="h-20 border-t border-zinc-200 flex justify-between items-center px-10 bg-zinc-50/90 backdrop-blur-md pb-6">
        <button className="text-blue-500 text-2xl disabled:opacity-30 active:scale-90 transition-transform">‹</button>
        <button className="text-blue-500 text-2xl disabled:opacity-30 active:scale-90 transition-transform">›</button>
        <button className="text-blue-500 text-xl active:scale-90 transition-transform">📤</button>
        <button className="text-blue-500 text-xl active:scale-90 transition-transform">📖</button>
        <button className="text-blue-500 text-xl active:scale-90 transition-transform">🗂️</button>
      </div>
    </div>
  );
};

export default BrowserApp;
