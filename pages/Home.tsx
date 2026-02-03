
import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import CreatePostModal from '../components/CreatePostModal';
import { Post } from '../types';
import { Plus, TrendingUp, Users, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeStory, setActiveStory] = useState<number | null>(null);

  useEffect(() => {
    const mockPosts: Post[] = [
      {
        id: '1',
        userId: 'u1',
        username: 'cyber_voyager',
        userPic: 'https://picsum.photos/seed/p1/200',
        caption: 'Neon nights in the metaverse. 🌌',
        mediaUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800',
        mediaType: 'image',
        likes: ['u2', 'u3'],
        comments: [{ id: 'c1', userId: 'u2', username: 'neon_rider', text: 'This looks insane!', createdAt: new Date().toISOString() }],
        tags: ['cyberpunk', 'future'],
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        userId: 'u2',
        username: 'neon_rider',
        userPic: 'https://picsum.photos/seed/p2/200',
        caption: 'Quantum computing is the new wave. ⚛️',
        mediaUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800',
        mediaType: 'image',
        likes: ['u1'],
        comments: [],
        tags: ['quantum', 'tech'],
        createdAt: new Date().toISOString()
      }
    ];

    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
  }, []);

  const handleCreatePost = (newPost: Partial<Post>) => {
    const post: Post = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'u1',
      username: 'cyber_voyager',
      userPic: 'https://picsum.photos/seed/p1/200',
      caption: newPost.caption || '',
      mediaUrl: newPost.mediaUrl || '',
      mediaType: 'image',
      likes: [],
      comments: [],
      tags: newPost.tags || [],
      createdAt: new Date().toISOString(),
    };
    setPosts([post, ...posts]);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left / Feed */}
      <div className="lg:col-span-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-20">
            <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
            <p className="text-white/40 font-medium animate-pulse">Initializing neural feed...</p>
          </div>
        ) : (
          <>
            {/* Stories Bar */}
            <div className="flex space-x-4 mb-8 overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex-shrink-0 flex flex-col items-center space-y-2 cursor-pointer group">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Plus className="w-6 h-6 text-white/60" />
                  </div>
                </div>
                <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">You</span>
              </div>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} onClick={() => setActiveStory(i)} className="flex-shrink-0 flex flex-col items-center space-y-2 cursor-pointer transition-transform hover:scale-105">
                  <div className="p-[2px] rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-rose-500 glow-cyan">
                    <div className="p-[2px] rounded-full bg-black">
                      <img src={`https://picsum.photos/seed/story${i}/100`} className="w-14 h-14 rounded-full border-2 border-black object-cover" alt="story" />
                    </div>
                  </div>
                  <span className="text-[10px] text-white/60 font-medium">user_{i}</span>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              {posts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  onLike={() => {}} 
                  onComment={() => {}} 
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:block lg:col-span-4 sticky top-24 h-fit space-y-6">
        <div className="bg-[#0a0a0a] rounded-2xl border border-white/5 p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center text-cyan-400">
              <TrendingUp className="w-4 h-4 mr-2" /> Trending Topics
            </h3>
            <button className="text-xs text-white/30 hover:text-white">Refresh</button>
          </div>
          <div className="space-y-4">
            {['Metaverse', 'AIArt', 'Web3', 'QuantumOS', 'SpaceX'].map(topic => (
              <div key={topic} className="group cursor-pointer">
                <p className="text-xs text-white/40">Trending in Tech</p>
                <p className="font-bold text-sm text-white/90 group-hover:text-cyan-400">#{topic}</p>
                <p className="text-xs text-white/20">12.5k posts</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0a0a0a] rounded-2xl border border-white/5 p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center text-purple-400">
              <Users className="w-4 h-4 mr-2" /> Explorers to Follow
            </h3>
          </div>
          <div className="space-y-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center space-x-3">
                  <img src={`https://picsum.photos/seed/rec${i}/100`} className="w-10 h-10 rounded-full border border-white/10" alt="user" />
                  <div>
                    <p className="text-sm font-bold group-hover:text-purple-400 transition-colors">explorer_{i}</p>
                    <p className="text-[10px] text-white/40">Suggested for you</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-cyan-500 hover:text-white transition-colors">Follow</button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-white/20 flex flex-wrap gap-x-4 gap-y-2 px-2">
          <Link to="#">About</Link>
          <Link to="#">Help</Link>
          <Link to="#">Privacy</Link>
          <Link to="#">Terms</Link>
          <span>© 2024 LUMINA SOCIAL</span>
        </div>
      </div>

      {/* Floating Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full shadow-lg shadow-cyan-500/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
      >
        <Plus className="text-white w-8 h-8" />
      </button>

      {/* Story Viewer Modal */}
      {activeStory !== null && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
          <button onClick={() => setActiveStory(null)} className="absolute top-6 right-6 z-[110] text-white/60 hover:text-white">
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-lg aspect-[9/16] bg-[#050505] overflow-hidden md:rounded-3xl border border-white/10">
            <div className="absolute top-0 left-0 w-full p-4 flex space-x-1 z-10">
              <div className="h-1 bg-white flex-1 rounded-full relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-cyan-400 animate-[story-progress_5s_linear]"></div>
              </div>
            </div>
            <div className="absolute top-6 left-6 flex items-center space-x-3 z-10">
              <img src={`https://picsum.photos/seed/story${activeStory}/100`} className="w-10 h-10 rounded-full border border-white/20" alt="user" />
              <span className="font-bold text-sm">user_{activeStory}</span>
            </div>
            <img src={`https://picsum.photos/seed/story-full${activeStory}/800/1200`} className="w-full h-full object-cover" alt="story content" />
          </div>
        </div>
      )}

      {isModalOpen && (
        <CreatePostModal 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleCreatePost}
        />
      )}

      <style>{`
        @keyframes story-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Home;
