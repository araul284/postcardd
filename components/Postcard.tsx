
import React, { useState } from 'react';
import { Postcard as PostcardType } from '../types';
import { MOOD_LABELS, STAMP_CONFIGS, STAMP_SPRITE_URL } from '../constants.tsx';

interface PostcardProps {
  postcard: PostcardType;
  onSave?: (id: string) => void;
  isSaved?: boolean;
}

const StampIcon: React.FC<{ id: string }> = ({ id }) => {
  const config = STAMP_CONFIGS[id] || STAMP_CONFIGS['tea_cup'];
  
  return (
    <div className="w-full h-full relative overflow-hidden rounded-sm">
      <div 
        className="absolute inset-0 bg-cover bg-no-repeat transition-all duration-300"
        style={{ 
          backgroundImage: `url(${STAMP_SPRITE_URL})`,
          backgroundPosition: config.pos,
          backgroundSize: '300% 200%' // 3 columns, 2 rows
        }}
      />
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-black/5 mix-blend-multiply opacity-30"></div>
    </div>
  );
};

const Postcard: React.FC<PostcardProps> = ({ postcard, onSave, isSaved }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const stampId = postcard.stampId || 'tea_cup';

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto perspective-1000 animate-fade-in group">
      <div 
        className={`relative w-full aspect-[1.54/1] transition-transform duration-700 preserve-3d cursor-pointer shadow-lg hover:shadow-2xl ${isFlipped ? 'rotate-y-180' : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of the Postcard (Writing Side) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded shadow-xl bg-[#FAF9F6] p-4 md:p-6 border-2 border-[#E8E4D9] flex flex-col justify-between overflow-hidden">
           <div className="absolute left-[55%] top-[15%] bottom-[15%] w-[1px] bg-[#E8E4D9] opacity-60"></div>
           
           <div className="grid grid-cols-[1.2fr_1fr] h-full gap-4 relative">
              <div className="pr-4 flex flex-col justify-start">
                 <p className="font-typewriter text-sm md:text-base text-[#2E2A26] leading-relaxed line-clamp-6">
                   {postcard.message}
                 </p>
                 <span className="mt-4 font-typewriter text-sm text-[#6F6A64]">
                   — {postcard.sender}
                 </span>
              </div>

              <div className="pl-4 flex flex-col items-end">
                 {/* The Stamp Container */}
                 <div className="relative rotate-3 mb-4 transition-transform hover:scale-110 duration-500">
                    <div className="w-16 h-20 md:w-20 md:h-24 bg-white p-[2px] shadow-md border-[1px] border-gray-200">
                       <StampIcon id={stampId} />
                    </div>
                    <div className="absolute -inset-1 border-[3px] border-dotted border-white/40 pointer-events-none"></div>
                    <div className="absolute top-1 right-1 text-[8px] text-white/60 font-bold mix-blend-overlay">2025</div>
                 </div>

                 <div className="w-full space-y-3 md:space-y-4 mt-2">
                    <div className="border-b border-[#D1CDBC] pb-1">
                       <span className="text-[9px] uppercase tracking-widest text-gray-400 block mb-0.5">Location</span>
                       <span className="text-[11px] font-sans text-[#6F6A64]">{postcard.location}</span>
                    </div>
                    <div className="border-b border-[#D1CDBC] pb-1">
                       <span className="text-[9px] uppercase tracking-widest text-gray-400 block mb-0.5">Sent On</span>
                       <span className="text-[11px] font-sans text-[#6F6A64]">{postcard.date}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="px-2 py-0.5 bg-[#F4F1EC] text-[8px] md:text-[9px] uppercase tracking-widest text-gray-500 rounded border border-gray-200 font-serif">
                         {MOOD_LABELS[postcard.mood]}
                       </span>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="absolute top-2 right-12 opacity-10 pointer-events-none rotate-12">
              <svg width="60" height="60" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#2E2A26" strokeWidth="2" />
                <path d="M20 50 Q50 20 80 50" fill="none" stroke="#2E2A26" strokeWidth="1" />
                <path d="M20 60 Q50 30 80 60" fill="none" stroke="#2E2A26" strokeWidth="1" />
              </svg>
           </div>
        </div>

        {/* Back of the Postcard (Image Side) */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded shadow-2xl bg-white overflow-hidden p-2 border border-gray-100">
          <div className="w-full h-full bg-gray-100 overflow-hidden rounded-sm relative">
             <img 
               src={postcard.imageUrl} 
               alt="Postcard back" 
               className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.05] sepia-[0.1]"
             />
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-20 pointer-events-none"></div>
             
             <div className="absolute bottom-3 left-3 bg-black/30 backdrop-blur-sm px-2 py-1 rounded text-[8px] text-white/80 font-sans tracking-widest uppercase">
               {postcard.location}
             </div>
          </div>
        </div>
      </div>

      <div className="flex gap-8 md:gap-12 mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={(e) => { e.stopPropagation(); onSave?.(postcard.id); }}
          className={`flex flex-col items-center gap-2 transition-all hover:scale-105 ${isSaved ? 'text-[#9C3D32]' : 'text-gray-400'}`}
        >
          <div className="p-3 rounded-full border border-current bg-white/50 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </div>
          <span className="text-[9px] uppercase tracking-widest font-bold">Save</span>
        </button>

        <button 
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-[#2E2A26] transition-all hover:scale-110"
        >
          <div className="p-4 rounded-full border-2 border-current bg-white shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] font-black">{isFlipped ? 'View Note' : 'Reveal Image'}</span>
        </button>

        <button className="flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600 transition-all hover:scale-105">
          <div className="p-3 rounded-full border border-current bg-white/50 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v4h3l4 4V6l-4 4H7z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </div>
          <span className="text-[9px] uppercase tracking-widest font-bold">Feel</span>
        </button>
      </div>
    </div>
  );
};

export default Postcard;
