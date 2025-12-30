
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { EMPOLISH_DATA } from './CourseData';
import { PhraseCard } from './components/PhraseCard';
import { ExerciseZone } from './components/ExerciseZone';
import { HeadphoneIcon, ChevronRightIcon } from './components/Icons';
import { ContentBlock } from './types';

// Brand Colors from Logo:
// Navy: #0a1d4d (Background)
// Crimson: #a10035 (Accent from 'e')
// Cream: #fdfcf0 (Letter 'M')

const Sidebar: React.FC<{ activeLessonId: string }> = ({ activeLessonId }) => {
  return (
    <aside className="w-full lg:w-80 bg-[#0a1d4d] min-h-screen p-6 sticky top-0 overflow-y-auto hidden lg:block shadow-2xl border-r border-white/5">
      <div className="mb-12 flex flex-col items-center">
        <div className="mb-4 group">
          <img 
            src="https://images.squarespace-cdn.com/content/v1/5f4fb4956d352726487e9140/1740150993952-VJSURD93G8N4I41818B0/logo.png" 
            alt="Empolish Logo" 
            className="w-32 h-32 object-contain transition-transform group-hover:scale-105 duration-500"
          />
        </div>
        <div className="h-1 w-12 bg-[#a10035] rounded-full"></div>
      </div>

      <nav className="space-y-8">
        {EMPOLISH_DATA.modules.map(module => (
          <div key={module.id}>
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4 px-2 opacity-60">{module.title}</h2>
            <div className="space-y-1.5">
              {module.lessons.map(lesson => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className={`flex items-center w-full px-4 py-3.5 rounded-2xl text-sm font-bold transition-all border ${
                    activeLessonId === lesson.id 
                      ? 'bg-[#fdfcf0] text-[#0a1d4d] shadow-xl border-[#fdfcf0]' 
                      : 'text-slate-300 hover:bg-white/5 border-transparent hover:text-white'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full mr-3 ${activeLessonId === lesson.id ? 'bg-[#a10035] scale-125' : 'bg-slate-600'}`}></div>
                  {lesson.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-12 p-6 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm">
        <h3 className="font-black text-xs text-[#fdfcf0] mb-2 flex items-center uppercase tracking-widest">
          <span className="w-2 h-2 bg-[#a10035] rounded-full mr-2"></span>
          AI Training
        </h3>
        <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
          Gotowy na rozmowę? Użyj Promptbooka i trenuj z AI.
        </p>
        <button className="w-full bg-[#a10035] text-white text-[10px] font-black py-3 rounded-xl hover:bg-[#85002a] transition-all uppercase tracking-widest shadow-lg shadow-[#a10035]/20">
          Open AI Coach
        </button>
      </div>
    </aside>
  );
};

const MobileNav: React.FC<{ activeLessonId: string }> = ({ activeLessonId }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="lg:hidden bg-[#0a1d4d] border-b border-white/10 p-4 sticky top-0 z-50 shadow-xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://images.squarespace-cdn.com/content/v1/5f4fb4956d352726487e9140/1740150993952-VJSURD93G8N4I41818B0/logo.png" alt="Logo" className="w-10 h-10" />
          <h1 className="text-xl font-black text-[#fdfcf0] tracking-tighter uppercase">EMPOLISH</h1>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-[#fdfcf0] bg-white/10 rounded-xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>
      {isOpen && (
        <div className="mt-4 pb-4 space-y-4 animate-in fade-in slide-in-from-top-4">
           {EMPOLISH_DATA.modules.map(module => (
            <div key={module.id} className="mt-4">
              <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">{module.title}</h2>
              <div className="flex flex-col gap-2">
                {module.lessons.map(lesson => (
                  <Link
                    key={lesson.id}
                    onClick={() => setIsOpen(false)}
                    to={`/lesson/${lesson.id}`}
                    className={`px-4 py-3 rounded-xl text-sm font-bold ${activeLessonId === lesson.id ? 'bg-[#fdfcf0] text-[#0a1d4d]' : 'text-slate-300'}`}
                  >
                    {lesson.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const BlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'hero':
      return (
        <div className="relative overflow-hidden bg-[#0a1d4d] rounded-[3rem] p-8 lg:p-20 text-white mb-16 shadow-2xl border border-white/5">
          <div className="relative z-10 max-w-2xl">
            <div className="w-16 h-1.5 bg-[#a10035] mb-8 rounded-full"></div>
            <h1 className="text-4xl lg:text-6xl font-black mb-8 leading-[1.1] tracking-tight">{block.title}</h1>
            <p className="text-slate-300 text-xl leading-relaxed font-medium opacity-90">{block.body}</p>
          </div>
          {/* Watermark Logo */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 opacity-[0.03] select-none pointer-events-none">
             <img src="https://images.squarespace-cdn.com/content/v1/5f4fb4956d352726487e9140/1740150993952-VJSURD93G8N4I41818B0/logo.png" alt="" className="w-[600px] h-[600px] grayscale invert" />
          </div>
        </div>
      );
    case 'text':
      return (
        <div className="prose prose-slate max-w-none mb-16">
          {block.title && (
            <h2 className="text-3xl font-black text-[#0a1d4d] mb-8 relative inline-block">
              {block.title}
              <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#a10035]"></div>
            </h2>
          )}
          <p className="text-slate-700 text-xl leading-relaxed font-medium">{block.body}</p>
        </div>
      );
    case 'phrase-list':
      return (
        <div className="mb-16">
          {block.title && (
            <h3 className={`text-2xl font-black mb-10 flex items-center ${block.variant === 'key' ? 'text-[#a10035]' : 'text-[#0a1d4d]'}`}>
              {block.variant === 'key' && <span className="mr-4 text-3xl">🔑</span>}
              {block.title}
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {block.phrases?.map((phrase, idx) => (
              <PhraseCard key={idx} phrase={phrase} />
            ))}
          </div>
        </div>
      );
    case 'alphabet-group':
      const alpha = block.alphabet!;
      return (
        <div className="bg-white border border-slate-100 rounded-[3rem] p-8 lg:p-12 mb-12 shadow-xl shadow-slate-200/50">
          <div className="flex items-center mb-10">
            <div className="p-5 bg-[#fdfcf0] text-[#a10035] rounded-3xl mr-6 shadow-inner border border-[#a10035]/5">
              <HeadphoneIcon className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-[#0a1d4d] tracking-tight">{alpha.title}</h3>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-1 opacity-70">{alpha.description}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {alpha.letters.map((item, idx) => (
              <div key={idx} className="bg-slate-50/50 rounded-[2rem] p-6 border border-slate-100 flex gap-6 items-start transition-all hover:border-[#a10035]/20 hover:bg-white hover:shadow-lg">
                <div className="bg-[#0a1d4d] px-6 py-3 rounded-2xl shadow-xl text-3xl font-black text-[#fdfcf0] min-w-[90px] text-center border-b-4 border-[#a10035]">
                  {item.symbol}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-black text-slate-800 mb-3 leading-tight">{item.description}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {item.examples.map((ex, eidx) => (
                      <span key={eidx} className="bg-white text-[#0a1d4d] border border-slate-200 px-4 py-1.5 rounded-xl text-xs font-bold flex items-center hover:bg-[#a10035] hover:text-white hover:border-[#a10035] transition-all cursor-pointer group shadow-sm">
                        {ex} <HeadphoneIcon className="w-3 h-3 ml-2 opacity-30 group-hover:opacity-100" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'info-box':
      return (
        <div className={`p-10 rounded-[2.5rem] mb-12 flex gap-8 border-l-[12px] shadow-lg ${block.variant === 'tip' ? 'bg-[#fdfcf0] border-[#a10035] text-slate-800' : 'bg-slate-100 border-[#0a1d4d] text-slate-700'}`}>
          <div className="text-4xl mt-1 drop-shadow-sm shrink-0">
            {block.variant === 'tip' ? '💡' : 'ℹ️'}
          </div>
          <div>
            <h4 className={`font-black text-lg mb-3 uppercase tracking-tighter ${block.variant === 'tip' ? 'text-[#a10035]' : 'text-[#0a1d4d]'}`}>
              {block.title}
            </h4>
            <p className="text-lg leading-relaxed font-medium opacity-90">{block.body}</p>
          </div>
        </div>
      );
    case 'exercise-zone':
      return <ExerciseZone />;
    default:
      return null;
  }
};

const LessonView: React.FC = () => {
  const { lessonId } = useLocation().pathname.match(/\/lesson\/(.+)/) ? { lessonId: useLocation().pathname.split('/').pop() } : { lessonId: 'm0-l1' };
  
  const lesson = useMemo(() => {
    for (const m of EMPOLISH_DATA.modules) {
      const l = m.lessons.find(l => l.id === lessonId);
      if (l) return l;
    }
    return EMPOLISH_DATA.modules[0].lessons[0];
  }, [lessonId]);

  const navigate = useNavigate();

  const handleNextLesson = () => {
    let flatLessons: string[] = [];
    EMPOLISH_DATA.modules.forEach(m => m.lessons.forEach(l => flatLessons.push(l.id)));
    const currentIndex = flatLessons.indexOf(lesson.id);
    if (currentIndex < flatLessons.length - 1) {
      navigate(`/lesson/${flatLessons[currentIndex + 1]}`);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa]">
      <MobileNav activeLessonId={lesson.id} />
      <div className="flex flex-1">
        <Sidebar activeLessonId={lesson.id} />
        <main className="flex-1 p-6 lg:p-20 max-w-6xl mx-auto">
          <div className="mb-12 flex items-center text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
             <span className="hover:text-[#a10035] cursor-pointer transition-colors">Empolish Adventure</span>
             <ChevronRightIcon className="w-3 h-3 mx-4 text-[#a10035] stroke-[3]" />
             <span className="text-[#0a1d4d] opacity-100">{lesson.title}</span>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {lesson.blocks.map((block, idx) => (
              <BlockRenderer key={idx} block={block} />
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="text-center sm:text-left">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Next Chapter</p>
              <p className="text-[#0a1d4d] font-black text-2xl tracking-tight">Gotowy na więcej?</p>
            </div>
            <button 
              onClick={handleNextLesson}
              className="group bg-[#a10035] text-white px-12 py-6 rounded-[2rem] font-black flex items-center hover:bg-[#0a1d4d] transition-all shadow-2xl shadow-[#a10035]/30 hover:shadow-[#0a1d4d]/30 active:scale-95 text-lg"
            >
              Continue Adventure
              <ChevronRightIcon className="ml-4 w-5 h-5 group-hover:translate-x-3 transition-transform stroke-[3]" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LessonView />} />
        <Route path="/lesson/:lessonId" element={<LessonView />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
