
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, PlusSquare, User, LogOut, Compass, MessageCircle, Bell } from 'lucide-react';
import { useAuth } from '../App';

const Navbar: React.FC = () => {
  const { auth, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 z-50 flex items-center justify-between px-4 md:px-8">
      <Link to="/" className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform">
        LUMINA
      </Link>

      <div className="hidden md:flex items-center space-x-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search the future..." 
            className="bg-white/5 border border-white/10 rounded-full py-1.5 px-10 focus:outline-none focus:border-cyan-500/50 w-80 transition-all text-sm"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/40" />
        </div>
      </div>

      <div className="flex items-center space-x-2 md:space-x-6">
        <Link to="/" title="Home">
          <Home className={`w-6 h-6 transition-all ${isActive('/') ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'text-white/60 hover:text-white'}`} />
        </Link>
        <Link to="/explore" title="Explore">
          <Compass className={`w-6 h-6 transition-all ${isActive('/explore') ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]' : 'text-white/60 hover:text-white'}`} />
        </Link>
        <Link to="/messages" title="Messages">
          <MessageCircle className={`w-6 h-6 transition-all ${isActive('/messages') ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'text-white/60 hover:text-white'}`} />
        </Link>
        <button className="relative text-white/60 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-[#0a0a0a] glow-purple"></span>
        </button>
        <Link to={`/profile/${auth.user?.id}`} className="group">
          <img 
            src={auth.user?.profilePic || 'https://picsum.photos/seed/user/200'} 
            className={`w-8 h-8 rounded-full border border-white/20 transition-all group-hover:scale-110 ${isActive(`/profile/${auth.user?.id}`) ? 'border-cyan-400 glow-cyan' : ''}`}
            alt="profile"
          />
        </Link>
        <button onClick={() => logout()} className="hidden md:block text-white/40 hover:text-red-400 transition-colors">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
