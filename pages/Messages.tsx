
import React, { useState } from 'react';
import { Search, Send, Plus, MoreVertical, Image as ImageIcon, Smile } from 'lucide-react';

const Messages: React.FC = () => {
  const [activeChat, setActiveChat] = useState(0);
  const [message, setMessage] = useState('');

  const contacts = [
    { id: 0, name: 'neon_rider', lastMsg: 'The quantum link is stable.', time: '2m', online: true },
    { id: 1, name: 'cyber_voyager', lastMsg: 'Sent you the new designs!', time: '1h', online: true },
    { id: 2, name: 'tech_guru', lastMsg: 'Need help with the API?', time: '3h', online: false },
    { id: 3, name: 'future_mind', lastMsg: 'Checking the server logs...', time: '1d', online: false },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 h-[calc(100vh-100px)] flex items-center py-4">
      <div className="w-full h-full bg-[#0a0a0a] rounded-3xl border border-white/5 shadow-2xl overflow-hidden flex">
        {/* Contact List */}
        <div className="w-full md:w-80 border-r border-white/5 flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-black text-xl tracking-tight">CHATS</h2>
            <button className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
              <Plus className="w-5 h-5 text-cyan-400" />
            </button>
          </div>
          <div className="p-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Find explorer..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-500/50 transition-all"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/30" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {contacts.map((contact, i) => (
              <div 
                key={contact.id}
                onClick={() => setActiveChat(contact.id)}
                className={`flex items-center space-x-4 p-4 cursor-pointer transition-all ${activeChat === contact.id ? 'bg-cyan-500/10 border-r-2 border-cyan-500' : 'hover:bg-white/5 border-r-2 border-transparent'}`}
              >
                <div className="relative">
                  <img src={`https://picsum.photos/seed/user${contact.id}/100`} className="w-12 h-12 rounded-full border border-white/10" alt="user" />
                  {contact.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0a]"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-sm truncate">{contact.name}</p>
                    <span className="text-[10px] text-white/20">{contact.time}</span>
                  </div>
                  <p className="text-xs text-white/40 truncate">{contact.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col relative bg-[#050505]/50">
          {/* Header */}
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0a0a0a]/80 backdrop-blur-md">
            <div className="flex items-center space-x-3">
              <img src={`https://picsum.photos/seed/user${activeChat}/100`} className="w-10 h-10 rounded-full border border-white/10" alt="active user" />
              <div>
                <p className="font-bold text-sm">{contacts[activeChat].name}</p>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Active Now</p>
              </div>
            </div>
            <button className="text-white/40 hover:text-white"><MoreVertical /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex justify-start">
              <div className="max-w-[70%] p-4 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none">
                <p className="text-sm text-white/80">Hey, have you seen the new neural network implementation? 🧠</p>
                <span className="text-[10px] text-white/20 mt-2 block">10:45 AM</span>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="max-w-[70%] p-4 bg-cyan-500 text-black font-medium rounded-2xl rounded-tr-none shadow-lg shadow-cyan-500/10">
                <p className="text-sm">Yes! Just pushed the latest updates to the main cluster. Everything looks green. 🚀</p>
                <span className="text-[10px] text-black/40 mt-2 block">10:47 AM</span>
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-[70%] p-4 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none">
                <p className="text-sm">Perfect. The quantum link is stable as well. See you at the hub.</p>
                <span className="text-[10px] text-white/20 mt-2 block">10:50 AM</span>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
            <div className="flex items-center space-x-4">
              <button className="text-white/40 hover:text-cyan-400"><ImageIcon className="w-5 h-5" /></button>
              <button className="text-white/40 hover:text-yellow-400"><Smile className="w-5 h-5" /></button>
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Transmit message..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>
              <button 
                disabled={!message.trim()}
                className="p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl text-white shadow-lg shadow-cyan-500/20 disabled:opacity-20 hover:scale-110 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
