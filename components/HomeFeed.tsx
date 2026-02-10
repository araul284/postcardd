
import React, { useState } from 'react';
import Postcard from './Postcard';
import { Postcard as PostcardType } from '../types';

interface HomeFeedProps {
  postcards: PostcardType[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const HomeFeed: React.FC<HomeFeedProps> = ({ postcards, savedIds, onToggleSave }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPostcard = postcards[currentIndex];

  if (!currentPostcard) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-12 animate-fade-in">
        <h2 className="font-display text-4xl mb-4 text-[#2E2A26]">The end of the road</h2>
        <p className="text-[#6F6A64] font-serif mb-8 text-xl">Take a moment to breathe. More moments will arrive tomorrow.</p>
        <button 
          onClick={() => setCurrentIndex(0)}
          className="text-[11px] uppercase tracking-[0.3em] font-bold border-b-2 border-[#2E2A26] pb-1 text-[#2E2A26]"
        >
          Revisit Today's Cards
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 py-4 flex flex-col items-center max-w-2xl mx-auto overflow-hidden">
       <div className="w-full flex justify-between items-center mb-8 md:mb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D1CDBC]">
            Postcard {currentIndex + 1} of {postcards.length}
          </span>
          <div className="h-[1px] flex-1 mx-6 bg-[#E8E4D9]"></div>
       </div>

       <div className="relative w-full flex items-center justify-center min-h-[350px]">
         <Postcard 
           key={currentPostcard.id}
           postcard={currentPostcard} 
           onSave={(id) => onToggleSave(id)}
           isSaved={savedIds.includes(currentPostcard.id)}
         />
       </div>

       <div className="mt-8 md:mt-16 w-full flex justify-between items-center px-4">
         <button 
           onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
           disabled={currentIndex === 0}
           className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-opacity ${currentIndex === 0 ? 'opacity-0 pointer-events-none' : 'text-[#6F6A64]'}`}
         >
           ← Back
         </button>
         
         <div className="flex gap-2">
            {postcards.map((_, i) => (
               <div key={i} className={`w-1 h-1 rounded-full ${i === currentIndex ? 'bg-[#9C3D32]' : 'bg-[#D1CDBC]'}`}></div>
            ))}
         </div>

         <button 
           onClick={() => setCurrentIndex(prev => Math.min(postcards.length - 1, prev + 1))}
           className={`text-[10px] uppercase tracking-[0.3em] font-black text-[#2E2A26] ${currentIndex === postcards.length - 1 ? 'opacity-30' : ''}`}
         >
           {currentIndex === postcards.length - 1 ? 'Finish' : 'Next Card →'}
         </button>
       </div>
    </div>
  );
};

export default HomeFeed;