
import React, { useState, useRef } from 'react';
import { X, Image as ImageIcon, Sparkles, Send, Loader2, Wand2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Post } from '../types';

interface CreatePostModalProps {
  onClose: () => void;
  onSubmit: (post: Partial<Post>) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose, onSubmit }) => {
  const [caption, setCaption] = useState('');
  const [tags, setTags] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'ai'>('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const generateAIImage = async () => {
    if (!prompt.trim()) return;
    setIsGeneratingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      // Using gemini-2.5-flash-image for generation
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: `Generate a high-quality futuristic social media image for: ${prompt}. Cyberpunk, neon, detailed.` }] }],
      });
      
      const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      if (imagePart?.inlineData) {
        setImagePreview(`data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`);
        setActiveTab('upload');
      }
    } catch (error) {
      console.error("Image generation failed", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const generateAICaption = async () => {
    if (!imagePreview) return;
    setIsGeneratingCaption(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { mimeType: 'image/jpeg', data: imagePreview.split(',')[1] } },
              { text: "Write a short, engaging, futuristic social media caption for this image. Include 2 cool hashtags." }
            ]
          }
        ]
      });
      if (response.text) setCaption(response.text.trim());
    } catch (error) {
      console.error("Caption generation failed", error);
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) return;
    onSubmit({
      caption,
      mediaUrl: imagePreview,
      tags: tags.split(',').map(t => t.trim()).filter(t => t)
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0a0a0a] w-full max-w-2xl rounded-3xl border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.1)] flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <h2 className="font-black text-xl tracking-tight bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">CREATE POST</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex space-x-2 p-1 bg-white/5 rounded-xl">
              <button 
                onClick={() => setActiveTab('upload')}
                className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${activeTab === 'upload' ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white/60'}`}
              >
                Upload / Review
              </button>
              <button 
                onClick={() => setActiveTab('ai')}
                className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${activeTab === 'ai' ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white' : 'text-white/40 hover:text-white/60'}`}
              >
                AI Generator
              </button>
            </div>

            {activeTab === 'upload' ? (
              <div 
                onClick={() => !imagePreview && fileInputRef.current?.click()}
                className={`relative aspect-square md:aspect-video rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-cyan-500/50 group overflow-hidden ${imagePreview ? 'border-none' : ''}`}
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); setImagePreview(null); }}
                      className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-rose-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <ImageIcon className="text-cyan-500 w-8 h-8" />
                    </div>
                    <p className="font-bold text-white/60">Drop your reality here</p>
                    <p className="text-xs text-white/20 mt-1">Images or Videos up to 50MB</p>
                  </>
                )}
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*,video/*" onChange={handleImageChange} />
              </div>
            ) : (
              <div className="space-y-4 py-4">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/20">
                    <Wand2 className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-lg">Dream into Reality</h3>
                  <p className="text-sm text-white/40">Describe any futuristic scene and let Lumina's AI paint it for you.</p>
                </div>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A cyborg panther in a neon Tokyo alleyway..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-purple-500/50 min-h-[100px] resize-none"
                />
                <button 
                  onClick={generateAIImage}
                  disabled={!prompt.trim() || isGeneratingImage}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl font-bold flex items-center justify-center space-x-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] disabled:opacity-50 transition-all"
                >
                  {isGeneratingImage ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  <span>Generate Masterpiece</span>
                </button>
              </div>
            )}

            <div className="space-y-5">
              <div className="relative">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2 block">Caption</label>
                <div className="relative group">
                  <textarea 
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Describe your transmission..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 pr-12 text-sm focus:outline-none focus:border-cyan-500/50 min-h-[120px] resize-none transition-all"
                  />
                  <button 
                    type="button"
                    onClick={generateAICaption}
                    disabled={!imagePreview || isGeneratingCaption}
                    className="absolute right-3 bottom-3 p-2 bg-cyan-500 rounded-xl text-white shadow-lg shadow-cyan-500/20 disabled:opacity-20 hover:scale-110 transition-all"
                    title="AI Smart Caption"
                  >
                    {isGeneratingCaption ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2 block">Tags</label>
                  <input 
                    type="text" 
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="tech, future, design"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div className="flex items-end">
                  <button 
                    onClick={handleSubmit}
                    disabled={!imagePreview}
                    className="w-full py-3.5 bg-white text-black font-black rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-20 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>POST TRANSMISSION</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
