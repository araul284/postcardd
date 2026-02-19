
import React from 'react';
import Postcard from './Postcard';
import { Postcard as PostcardType } from '../types';

interface HomeFeedProps {
  postcards: PostcardType[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const HomeFeed: React.FC<HomeFeedProps> = ({ postcards, savedIds, onToggleSave }) => {
  if (postcards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-12 animate-fade-in">
        <h2 className="font-display text-4xl mb-4 text-[#2E2A26]">A quiet moment</h2>
        <p className="text-[#6F6A64] font-serif mb-8 text-xl">No postcards have reached you yet. Why not send one yourself?</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 flex flex-col items-center max-w-2xl mx-auto">
       <div className="w-full flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#D1CDBC] mb-2">
            Daily Collection
          </span>
          <h2 className="font-display text-3xl text-[#2E2A26]">Quiet Moments from Afar</h2>
          <div className="w-12 h-[1px] bg-[#E8E4D9] mt-6"></div>
       </div>

       <div className="w-full space-y-24 md:space-y-32">
         {postcards.map((postcard, index) => {
           // Create a slightly randomized look for each card in the feed
           const rotation = (index % 3 - 1) * 1.5; // Alternates between -1.5, 0, 1.5 degrees
           const xOffset = (index % 2 === 0 ? 8 : -8); // Subtle zig-zag

           return (
             <div 
               key={postcard.id} 
               className="w-full transition-transform duration-500 hover:z-10"
               style={{ 
                 transform: `rotate(${rotation}deg) translateX(${xOffset}px)`,
               }}
             >
                <div className="mb-4 flex justify-between items-center px-4 opacity-40">
                   <span className="text-[9px] uppercase tracking-widest font-mono text-[#6F6A64]">
                     #{String(index + 1).padStart(2, '0')}
                   </span>
                   <span className="text-[9px] uppercase tracking-widest font-mono text-[#6F6A64]">
                     {postcard.date}
                   </span>
                </div>
                <Postcard 
                  postcard={postcard} 
                  onSave={(id) => onToggleSave(id)}
                  isSaved={savedIds.includes(postcard.id)}
                />
             </div>
           );
         })}
       </div>

       <div className="mt-32 mb-16 flex flex-col items-center text-center animate-fade-in">
          <div className="w-16 h-[1px] bg-[#D1CDBC] mb-8"></div>
          <h2 className="font-display text-4xl mb-4 text-[#2E2A26]">The end of the road</h2>
          <p className="text-[#6F6A64] font-serif mb-8 text-xl max-w-xs">
            Take a moment to breathe. More moments will arrive tomorrow.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[11px] uppercase tracking-[0.3em] font-bold border-b-2 border-[#2E2A26] pb-1 text-[#2E2A26] hover:text-[#9C3D32] hover:border-[#9C3D32] transition-colors"
          >
            Back to top
          </button>
       </div>
    </div>
  );
};

export default HomeFeed;
