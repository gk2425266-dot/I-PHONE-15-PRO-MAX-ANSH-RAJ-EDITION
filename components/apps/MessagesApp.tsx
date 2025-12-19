
import React, { useState } from 'react';

interface MessagesAppProps {
  onClose: () => void;
}

const INITIAL_CHATS = [
  { id: 1, name: 'Ansh Raj', lastMsg: 'The new simulator update is live!', time: '10:45 AM', color: 'bg-indigo-500' },
  { id: 2, name: 'Free Fire Team', lastMsg: 'Booyah! Claim your rewards.', time: '9:20 AM', color: 'bg-orange-500' },
  { id: 3, name: 'Minecraft Support', lastMsg: 'Your realm is ready.', time: 'Yesterday', color: 'bg-green-600' },
  { id: 4, name: 'Apple', lastMsg: 'Welcome to your new iPhone.', time: 'Monday', color: 'bg-zinc-800' },
];

const MessagesApp: React.FC<MessagesAppProps> = ({ onClose }) => {
  const [selectedChat, setSelectedChat] = useState<typeof INITIAL_CHATS[0] | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ id: number, text: string, sender: 'me' | 'them' }[]>([
    { id: 1, text: 'Hey, how is the development going?', sender: 'them' },
    { id: 2, text: 'It is going great! ANSH RAJ is crushing it.', sender: 'me' },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: 'me' }]);
    setInput('');
  };

  if (selectedChat) {
    return (
      <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12">
        <div className="px-4 py-2 flex items-center border-b border-zinc-100">
          <button onClick={() => setSelectedChat(null)} className="text-blue-500 text-lg mr-4">‹ Back</button>
          <div className="flex flex-col items-center flex-1 pr-12">
            <div className={`w-8 h-8 ${selectedChat.color} rounded-full flex items-center justify-center text-white text-xs mb-0.5`}>
              {selectedChat.name[0]}
            </div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">{selectedChat.name}</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`px-4 py-2 rounded-[20px] max-w-[75%] text-sm ${
                m.sender === 'me' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-zinc-100 text-black rounded-bl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-zinc-50 flex items-center space-x-3 pb-8">
          <span className="text-zinc-400 text-2xl">📷</span>
          <div className="flex-1 bg-white border border-zinc-200 rounded-full px-4 py-1.5">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="iMessage" 
              className="w-full bg-transparent focus:outline-none text-sm"
            />
          </div>
          <button onClick={handleSend} className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-white">
            ↑
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white animate-ios-zoom flex flex-col pt-12">
      <div className="px-6 py-4 flex justify-between items-center">
        <span className="text-blue-500">Edit</span>
        <h1 className="text-3xl font-bold text-black flex-1 text-center pr-10">Messages</h1>
        <span className="text-blue-500 text-xl">📝</span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-4 mb-4">
          <div className="bg-zinc-100 rounded-lg p-2 flex items-center space-x-2 text-zinc-500">
            <span>🔍</span>
            <span className="text-sm">Search</span>
          </div>
        </div>

        {INITIAL_CHATS.map((chat) => (
          <div 
            key={chat.id} 
            onClick={() => setSelectedChat(chat)}
            className="px-6 py-4 flex items-center space-x-4 active:bg-zinc-100 transition-colors cursor-pointer border-b border-zinc-100"
          >
            <div className={`w-14 h-14 ${chat.color} rounded-full flex-shrink-0 flex items-center justify-center text-white text-2xl shadow-sm`}>
              {chat.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-black truncate">{chat.name}</h3>
                <span className="text-xs text-zinc-400">{chat.time}</span>
              </div>
              <p className="text-sm text-zinc-500 truncate">{chat.lastMsg}</p>
            </div>
            <span className="text-zinc-300">›</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesApp;
