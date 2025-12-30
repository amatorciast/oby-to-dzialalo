
import React from 'react';
import { HeadphoneIcon } from './Icons';
import { Phrase } from '../types';

interface PhraseCardProps {
  phrase: Phrase;
}

export const PhraseCard: React.FC<PhraseCardProps> = ({ phrase }) => {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 1200);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-[2rem] p-7 shadow-sm hover:shadow-2xl hover:border-[#a10035]/30 transition-all group relative overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-6 relative z-10">
        <span className="text-[10px] font-black text-[#a10035] tracking-[0.2em] uppercase bg-[#fdfcf0] px-3 py-1.5 rounded-xl border border-[#a10035]/10">Polish Phrase</span>
        <button 
          onClick={handlePlay}
          className={`p-3.5 rounded-2xl transition-all shadow-sm ${isPlaying ? 'bg-[#a10035] text-white scale-110 rotate-12' : 'bg-[#fdfcf0] text-[#a10035] hover:bg-[#a10035] hover:text-white group-hover:scale-110'}`}
          title="Słuchaj wymowy"
        >
          <HeadphoneIcon className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 relative z-10">
        <h3 className="text-2xl font-black text-[#0a1d4d] mb-3 leading-tight tracking-tight group-hover:text-[#a10035] transition-colors">{phrase.polish}</h3>
        <div className="h-1 w-10 bg-[#a10035] mb-4 rounded-full opacity-40 group-hover:w-20 group-hover:opacity-100 transition-all duration-500"></div>
        <p className="text-slate-500 italic font-bold text-lg mb-4">{phrase.english}</p>
        
        {phrase.note && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-[11px] text-slate-500 leading-relaxed font-medium italic mt-2">
            {phrase.note}
          </div>
        )}
      </div>

      {/* Background Watermark Icon */}
      <div className="absolute bottom-0 right-0 opacity-[0.02] -mr-6 -mb-6 pointer-events-none transition-transform group-hover:scale-150 duration-700">
         <HeadphoneIcon className="w-32 h-32 text-[#0a1d4d]" />
      </div>
    </div>
  );
};
