
import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send } from 'lucide-react';
import { Post } from '../types';
import { useAuth } from '../App';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment }) => {
  const { auth } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(post.likes.includes(auth.user?.id || ''));
  const [showComments, setShowComments] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(post.id);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="bg-[#111] rounded-2xl border border-white/5 overflow-hidden mb-6 shadow-xl transition-all hover:shadow-cyan-900/10">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <img src={post.userPic} className="w-10 h-10 rounded-full border border-white/10" alt={post.username} />
          <span className="font-semibold text-white/90 hover:text-cyan-400 cursor-pointer">{post.username}</span>
        </div>
        <button className="text-white/40 hover:text-white"><MoreHorizontal /></button>
      </div>

      {/* Post Media */}
      <div className="relative aspect-square w-full bg-black group overflow-hidden">
        {post.mediaType === 'image' ? (
          <img src={post.mediaUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="post" />
        ) : (
          <video src={post.mediaUrl} className="w-full h-full object-cover" controls />
        )}
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center space-x-4 mb-3">
          <button 
            onClick={handleLike} 
            className={`transition-colors duration-200 ${isLiked ? 'text-rose-500' : 'text-white/80 hover:text-rose-400'}`}
          >
            <Heart className={`w-7 h-7 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button 
            onClick={() => setShowComments(!showComments)} 
            className="text-white/80 hover:text-cyan-400"
          >
            <MessageCircle className="w-7 h-7" />
          </button>
          <button className="text-white/80 hover:text-purple-400">
            <Share2 className="w-7 h-7" />
          </button>
        </div>

        <div className="font-semibold text-sm mb-1">{post.likes.length + (isLiked ? 1 : 0)} likes</div>
        
        <div className="mb-2">
          <span className="font-semibold mr-2">{post.username}</span>
          <span className="text-white/80 text-sm">{post.caption}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map(tag => (
            <span key={tag} className="text-cyan-400 text-xs font-medium hover:underline cursor-pointer">#{tag}</span>
          ))}
        </div>

        <button 
          onClick={() => setShowComments(!showComments)}
          className="text-white/40 text-sm mb-3 hover:text-white/60"
        >
          View all {post.comments.length} comments
        </button>

        {showComments && (
          <div className="space-y-3 mb-4 max-h-40 overflow-y-auto pr-2">
            {post.comments.map(c => (
              <div key={c.id} className="text-sm">
                <span className="font-semibold mr-2 text-white/90">{c.username}</span>
                <span className="text-white/70">{c.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handleCommentSubmit} className="flex items-center border-t border-white/5 pt-3">
          <input 
            type="text" 
            placeholder="Add a comment..." 
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="bg-transparent text-sm w-full focus:outline-none placeholder:text-white/20"
          />
          <button 
            type="submit" 
            disabled={!commentText.trim()}
            className="text-cyan-500 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:text-cyan-400"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostCard;
