
import React, { useState } from 'react';
import { PostcardMood, Postcard } from '../types';
import { MOOD_LABELS, STAMP_CONFIGS, STAMP_SPRITE_URL } from '../constants.tsx';

interface CreatePostcardProps {
  onPublish: (postcard: Postcard) => void;
}

const StampIcon: React.FC<{ id: string }> = ({ id }) => {
  const config = STAMP_CONFIGS[id] || STAMP_CONFIGS['tea_cup'];
  
  return (
    <div className="w-full h-full relative overflow-hidden rounded-sm">
      <div 
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ 
          backgroundImage: `url(${STAMP_SPRITE_URL})`,
          backgroundPosition: config.pos,
          backgroundSize: '300% 200%'
        }}
      />
    </div>
  );
};

const CreatePostcard: React.FC<CreatePostcardProps> = ({ onPublish }) => {
  const [step, setStep] = useState(1);
  const [image, setImage] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [mood, setMood] = useState<PostcardMood>(PostcardMood.NOSTALGIA);
  const [selectedStamp, setSelectedStamp] = useState('tea_cup');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = () => {
    if (!message.trim() || !image) return;
    setLoading(true);

    const userName = localStorage.getItem('postcards_user_email')?.split('@')[0] || 'Stranger';
    
    const newPostcard: Postcard = {
      id: Date.now().toString(),
      imageUrl: image,
      message: message.trim(),
      sender: isAnonymous ? 'Anonymous' : userName,
      location: 'Somewhere quiet',
      date: new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
      mood,
      isAnonymous,
      stampId: selectedStamp
    };

    setTimeout(() => {
      onPublish(newPostcard);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="px-6 py-4 max-w-lg mx-auto animate-fade-in pb-12">
      {step === 1 && (
        <div className="flex flex-col items-center justify-center h-[70vh]">
          <h2 className="font-display text-4xl mb-8">Share a moment</h2>
          <label className="w-full h-80 border-2 border-dashed border-[#E8E4D9] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-[#FAF9F6] transition-colors overflow-hidden">
            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            {image ? (
              <img src={image} className="w-full h-full object-cover" alt="Preview" />
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6F6A64" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                <span className="mt-4 text-[#6F6A64] font-serif text-2xl text-center px-4">Tap to choose an image</span>
              </>
            )}
          </label>
          {image && (
            <button 
              onClick={() => setStep(2)}
              className="mt-8 w-full py-4 bg-[#2E2A26] text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-xl rounded-xl"
            >
              Continue to Writing
            </button>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col space-y-8 animate-fade-in">
           <div className="flex justify-between items-center">
              <button onClick={() => setStep(1)} className="text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <h2 className="font-display text-3xl">Write your note</h2>
              <div className="w-5"></div>
           </div>

           <div className="relative">
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, 180))}
                className="w-full h-48 bg-[#FAF9F6] border border-[#E8E4D9] rounded-xl p-4 font-typewriter text-base focus:outline-none focus:ring-1 focus:ring-[#9C3D32] placeholder:text-[#D1CDBC]"
                placeholder="What would you like to say?"
              />
              <span className="absolute bottom-4 right-4 text-[10px] uppercase tracking-widest text-gray-400">
                {message.length} / 180
              </span>
           </div>

           <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">The feeling</p>
              <div className="flex flex-wrap gap-2">
                 {Object.values(PostcardMood).map((m) => (
                   <button
                     key={m}
                     onClick={() => setMood(m)}
                     className={`px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest transition-colors ${mood === m ? 'bg-[#9C3D32] text-white' : 'bg-[#FAF9F6] text-[#6F6A64] border border-[#E8E4D9]'}`}
                   >
                     {MOOD_LABELS[m]}
                   </button>
                 ))}
              </div>
           </div>

           <div className="flex items-center justify-between py-4 border-t border-gray-100">
              <span className="text-lg font-serif text-gray-600">Send anonymously?</span>
              <button 
                onClick={() => setIsAnonymous(!isAnonymous)}
                className={`w-10 h-6 rounded-full transition-colors relative ${isAnonymous ? 'bg-[#7A8450]' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAnonymous ? 'right-1' : 'left-1'}`}></div>
              </button>
           </div>

           <button 
             onClick={() => setStep(3)}
             disabled={!message.trim()}
             className={`w-full py-4 rounded-xl text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-lg transition-all ${message.trim() ? 'bg-[#2E2A26] active:scale-[0.98]' : 'bg-gray-300 cursor-not-allowed'}`}
           >
             Continue to Stamps
           </button>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col space-y-8 animate-fade-in">
           <div className="flex justify-between items-center">
              <button onClick={() => setStep(2)} className="text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <h2 className="font-display text-3xl">Choose a stamp</h2>
              <div className="w-5"></div>
           </div>

           <p className="text-center font-serif text-[#6F6A64] text-xl">Select the final touch for your moment.</p>

           <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 py-4">
              {Object.entries(STAMP_CONFIGS).map(([id, config]) => (
                <button
                  key={id}
                  onClick={() => setSelectedStamp(id)}
                  className={`flex flex-col items-center gap-4 p-4 rounded-2xl transition-all border-2 ${selectedStamp === id ? 'border-[#9C3D32] bg-white shadow-md scale-105' : 'border-transparent bg-[#FAF9F6] opacity-60 hover:opacity-100'}`}
                >
                  <div className="w-16 h-20 relative shadow-sm rounded-sm bg-white p-[2px] border-[1px] border-gray-100">
                    <StampIcon id={id} />
                    <div className="absolute -inset-1 border-[2px] border-dotted border-white/40 pointer-events-none"></div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#2E2A26]">{config.label}</span>
                </button>
              ))}
           </div>

           <div className="pt-8">
              <button 
                onClick={handlePublish}
                disabled={loading}
                className={`w-full py-4 rounded-xl text-white text-[10px] uppercase tracking-[0.4em] font-bold shadow-lg transition-all bg-[#2E2A26] active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Sending...' : 'Send Postcard'}
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default CreatePostcard;
