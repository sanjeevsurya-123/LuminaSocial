
import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp, Music, Camera, Monitor } from 'lucide-react';

const Explore: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Trending');
  
  const tabs = [
    { name: 'Trending', icon: <TrendingUp className="w-4 h-4" /> },
    { name: 'Digital Art', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Tech', icon: <Monitor className="w-4 h-4" /> },
    { name: 'Photography', icon: <Camera className="w-4 h-4" /> },
    { name: 'Audio', icon: <Music className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Mobile Search */}
      <div className="md:hidden mb-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Lumina..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-12 focus:outline-none focus:border-cyan-500/50"
          />
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-white/30" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex-shrink-0 flex items-center space-x-2 px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all border ${activeTab === tab.name ? 'bg-cyan-500 border-cyan-400 text-black shadow-lg shadow-cyan-500/20' : 'bg-white/5 border-white/5 text-white/40 hover:text-white hover:border-white/20'}`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
        {[...Array(16)].map((_, i) => {
          const isLarge = i % 7 === 0;
          return (
            <div 
              key={i} 
              className={`relative overflow-hidden group rounded-2xl bg-white/5 aspect-square ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img 
                src={`https://picsum.photos/seed/exp${i}/800/800`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="explore item" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-xs font-bold text-cyan-400">@explorer_{i}</p>
                <p className="text-[10px] text-white/70 line-clamp-1">Visualizing the future of decentralized networks...</p>
              </div>
              {isLarge && (
                <div className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur-md rounded-lg flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span className="text-[10px] font-black uppercase text-white/80">Featured</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Explore;
