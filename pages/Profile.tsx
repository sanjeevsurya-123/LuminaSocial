
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Settings, Grid, Bookmark, Users, Heart, MessageCircle } from 'lucide-react';
import { User, Post } from '../types';
import { useAuth } from '../App';

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { auth } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    // Mock user and post data
    const mockUser: User = {
      id: id || 'u1',
      username: 'cyber_voyager',
      fullName: 'Atlas Prime',
      profilePic: 'https://picsum.photos/seed/p1/300',
      bio: 'Exploring the boundary between silicon and soul. 🌌 Digital artist & Tech architect.',
      followers: ['f1', 'f2', 'f3'],
      following: ['f4', 'f5']
    };

    const mockPosts: Post[] = Array.from({ length: 9 }).map((_, i) => ({
      id: `p${i}`,
      userId: id || 'u1',
      username: 'cyber_voyager',
      userPic: 'https://picsum.photos/seed/p1/200',
      caption: `Post number ${i + 1}`,
      mediaUrl: `https://picsum.photos/seed/grid${i}/800/800`,
      mediaType: 'image',
      likes: Array.from({ length: Math.floor(Math.random() * 50) }),
      comments: [],
      tags: ['digital', 'art'],
      createdAt: new Date().toISOString()
    }));

    setTimeout(() => {
      setUser(mockUser);
      setPosts(mockPosts);
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-12 mb-12 border-b border-white/5 pb-12">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000"></div>
          <img 
            src={user?.profilePic} 
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-black object-cover"
            alt="profile"
          />
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <h1 className="text-2xl font-bold">{user?.username}</h1>
            <div className="flex space-x-3">
              {id === auth.user?.id ? (
                <>
                  <button className="px-6 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg font-semibold text-sm transition-colors">Edit Profile</button>
                  <button className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"><Settings className="w-5 h-5" /></button>
                </>
              ) : (
                <button 
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-8 py-1.5 rounded-lg font-bold text-sm transition-all ${isFollowing ? 'bg-white/10 text-white' : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'}`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start space-x-8">
            <div className="text-center md:text-left">
              <span className="block font-bold text-xl">{posts.length}</span>
              <span className="text-white/40 text-xs uppercase tracking-widest">Posts</span>
            </div>
            <div className="text-center md:text-left">
              <span className="block font-bold text-xl">{user?.followers.length}</span>
              <span className="text-white/40 text-xs uppercase tracking-widest">Followers</span>
            </div>
            <div className="text-center md:text-left">
              <span className="block font-bold text-xl">{user?.following.length}</span>
              <span className="text-white/40 text-xs uppercase tracking-widest">Following</span>
            </div>
          </div>

          <div>
            <h2 className="font-bold mb-1">{user?.fullName}</h2>
            <p className="text-sm text-white/70 max-w-sm">{user?.bio}</p>
          </div>
        </div>
      </div>

      {/* Grid Tabs */}
      <div className="flex justify-center space-x-12 mb-8">
        <button className="flex items-center space-x-2 border-t-2 border-white pt-3 text-white">
          <Grid className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">Posts</span>
        </button>
        <button className="flex items-center space-x-2 text-white/40 pt-3">
          <Bookmark className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">Saved</span>
        </button>
        <button className="flex items-center space-x-2 text-white/40 pt-3">
          <Users className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">Tagged</span>
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {posts.map(post => (
          <div key={post.id} className="relative aspect-square group overflow-hidden bg-white/5 cursor-pointer rounded-lg md:rounded-xl">
            <img 
              src={post.mediaUrl} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              alt="post" 
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 fill-current text-white" />
                <span className="font-bold">{post.likes.length}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 fill-current text-white" />
                <span className="font-bold">{post.comments.length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
