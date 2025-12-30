
import React, { useState } from 'react';
import { CheckCircleIcon } from './Icons';

export const ExerciseZone: React.FC = () => {
  const [ex1Answers, setEx1Answers] = useState<Record<string, string>>({});
  const [ex2Answers, setEx2Answers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const situations = [
    { id: '1', q: 'Wchodzisz do apteki o 11:00 rano.', correct: 'Dzień dobry' },
    { id: '2', q: 'Spotykasz bliskiego przyjaciela w parku.', correct: 'Cześć' },
    { id: '3', q: 'Wychodzisz ze sklepu spożywczego.', correct: 'Do widzenia' },
    { id: '4', q: 'Zaczynasz rozmowę z profesorem.', correct: 'Dzień dobry' },
    { id: '5', q: 'Kończysz rozmowę telefoniczną z kolegą.', correct: 'Na razie' },
    { id: '6', q: 'Witasz gości o 19:00.', correct: 'Dobry wieczór' },
  ];

  const dialogues = [
    { id: 'd1', q: 'A: Dzień dobry. B: Dzień dobry. A: _______! Brrr.', correct: 'Ale zimno' },
    { id: 'd2', q: 'A: Dzień dobry. Poproszę jedną kawę. B: _______. Coś jeszcze?', correct: 'Proszę' },
    { id: 'd3', q: 'A: Cześć Ania! _______? B: Hej! Wszystko w porządku.', correct: 'Co słychać' },
  ];

  return (
    <div className="space-y-20 mt-16 pb-20">
      {/* Exercise 1 */}
      <div className="bg-white p-8 lg:p-16 rounded-[3rem] border border-slate-100 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-3xl font-black text-[#0a1d4d] mb-10 flex items-center">
            <CheckCircleIcon className="mr-4 text-[#a10035] w-10 h-10" />
            Exercise 1: Situation Sorting
          </h3>
          <div className="flex flex-wrap gap-4 mb-12 bg-[#fdfcf0] p-8 rounded-[2rem] border border-[#a10035]/10 shadow-inner">
            {['Dzień dobry', 'Cześć', 'Do widzenia', 'Na razie', 'Hej', 'Dobry wieczór'].map(p => (
              <span key={p} className="px-6 py-3 bg-white border-2 border-[#0a1d4d]/10 rounded-2xl text-sm font-black text-[#0a1d4d] shadow-sm hover:border-[#a10035] transition-all cursor-default">
                {p}
              </span>
            ))}
          </div>
          <div className="space-y-6">
            {situations.map((sit) => (
              <div key={sit.id} className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 hover:border-[#a10035]/30 transition-all hover:bg-white group">
                <span className="text-slate-700 font-bold text-lg group-hover:text-[#0a1d4d] transition-colors">{sit.q}</span>
                <input 
                  type="text"
                  placeholder="Wpisz odpowiedź..."
                  className={`border-2 rounded-[1.2rem] px-6 py-4 text-md w-full md:w-64 outline-none focus:ring-8 focus:ring-[#a10035]/5 transition-all font-black ${
                    showResults ? (ex1Answers[sit.id]?.toLowerCase().includes(sit.correct.toLowerCase()) ? 'border-green-500 bg-green-50 text-green-700' : 'border-[#a10035] bg-red-50 text-[#a10035]') : 'border-slate-200 focus:border-[#0a1d4d]'
                  }`}
                  value={ex1Answers[sit.id] || ''}
                  onChange={(e) => setEx1Answers({...ex1Answers, [sit.id]: e.target.value})}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise 5 */}
      <div className="p-10 lg:p-20 border-8 border-dashed border-[#0a1d4d]/5 rounded-[4rem] bg-[#fdfcf0]/30 relative overflow-hidden shadow-inner">
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h3 className="text-4xl font-black text-[#0a1d4d] mb-6 tracking-tight">Twoja Karta Przygody ✍️</h3>
          <p className="text-slate-500 mb-12 font-bold text-xl italic opacity-80">Wypełnij swój osobisty skrypt pierwszej rozmowy!</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
            <div className="flex flex-col gap-4">
              <label className="text-[11px] font-black text-[#a10035] uppercase tracking-[0.3em] ml-4">Cześć, mam na imię...</label>
              <input type="text" className="bg-white border-2 border-slate-100 rounded-[2rem] p-6 focus:border-[#a10035] outline-none shadow-xl font-black text-[#0a1d4d] text-xl transition-all" placeholder="[Twoje Imię]" />
            </div>
            <div className="flex flex-col gap-4">
              <label className="text-[11px] font-black text-[#a10035] uppercase tracking-[0.3em] ml-4">Jestem z...</label>
              <input type="text" className="bg-white border-2 border-slate-100 rounded-[2rem] p-6 focus:border-[#a10035] outline-none shadow-xl font-black text-[#0a1d4d] text-xl transition-all" placeholder="[Kraj / Miasto]" />
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 opacity-[0.03] -mr-32 -mt-32 pointer-events-none">
           <img src="https://images.squarespace-cdn.com/content/v1/5f4fb4956d352726487e9140/1740150993952-VJSURD93G8N4I41818B0/logo.png" alt="" className="w-96 h-96 grayscale" />
        </div>
      </div>

      <div className="flex flex-col items-center gap-10">
        <button 
          onClick={() => setShowResults(!showResults)}
          className="bg-[#0a1d4d] text-[#fdfcf0] px-20 py-8 rounded-[2.5rem] font-black hover:bg-[#a10035] transition-all shadow-2xl shadow-[#0a1d4d]/40 uppercase tracking-[0.4em] text-sm active:scale-95 group"
        >
          {showResults ? 'Hide Results' : 'Sprawdź Odpowiedzi'}
          <div className="w-12 h-1 bg-[#a10035] mt-2 mx-auto rounded-full group-hover:bg-[#fdfcf0]"></div>
        </button>
        
        {showResults && (
          <div className="w-full max-w-3xl bg-white p-10 lg:p-14 rounded-[3.5rem] border-4 border-green-500/20 shadow-2xl animate-in zoom-in-95 duration-700">
            <h4 className="text-2xl font-black text-green-800 mb-8 flex items-center justify-center">
              <CheckCircleIcon className="mr-3 w-8 h-8" />
              Klucz Odpowiedzi
            </h4>
            <div className="space-y-6 text-slate-600 font-bold text-lg">
              <div className="p-6 bg-green-50/50 rounded-3xl border border-green-100">
                <p className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-3">Zadanie 1: Sytuacje</p>
                <p className="leading-relaxed">1. Dzień dobry, 2. Cześć / Hej, 3. Do widzenia, 4. Dzień dobry, 5. Na razie, 6. Dobry wieczór</p>
              </div>
              <div className="p-6 bg-green-50/50 rounded-3xl border border-green-100">
                <p className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-3">Zadanie 2: Dialogi</p>
                <p className="leading-relaxed">1. Ale zimno, 2. Proszę, 3. Co słychać</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
