
import React, { useState } from 'react';
import { useAuth } from '../App';
import { Mail, Lock, User as UserIcon, Loader2, Sparkles } from 'lucide-react';

const Auth: React.FC = () => {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    fullName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulated API call
    setTimeout(() => {
      const mockUser = {
        id: 'u1',
        username: formData.username || 'cyber_voyager',
        fullName: formData.fullName || 'Atlas Prime',
        profilePic: 'https://picsum.photos/seed/p1/200',
        bio: 'Explorer of digital realms.',
        followers: [],
        following: []
      };
      login('mock-jwt-token', mockUser);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#050505] to-[#050505]">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-block p-4 rounded-3xl bg-gradient-to-br from-cyan-500 to-purple-600 mb-4 shadow-xl shadow-cyan-500/20 animate-bounce">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            LUMINA
          </h1>
          <p className="text-white/40 text-sm mt-2">The future of connection is here.</p>
        </div>

        <div className="bg-[#0a0a0a] rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-600"></div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-3.5 w-5 h-5 text-white/20" />
                    <input 
                      type="text" 
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-white/10" 
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Username</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-white/20 font-bold">@</span>
                    <input 
                      type="text" 
                      required
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-10 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-white/10" 
                      placeholder="username"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-white/20" />
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-white/10" 
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-white/30 uppercase tracking-widest px-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-white/20" />
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-white/10" 
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <span>{isLogin ? 'Enter Lumina' : 'Create Account'}</span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-medium text-white/40 hover:text-cyan-400 transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
            </button>
          </div>
        </div>

        <p className="mt-12 text-center text-white/20 text-xs">
          By continuing, you agree to Lumina's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Auth;
