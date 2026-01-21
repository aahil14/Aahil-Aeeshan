
import React from 'react';
import { Language } from '../types';
import { Stethoscope, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onLanguageSelect: (lang: Language) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLanguageSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 py-12 bg-emerald-50/30">
      <div className="mb-12 text-center animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal-100 mb-6 mx-auto">
          <Stethoscope className="w-12 h-12 text-teal-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight mb-1">X Ray Wala</h1>
        <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-8">Radiology Assistant</p>
        
        <div className="mt-8 space-y-2">
           <h2 className="text-xl font-semibold text-slate-800">Select Language</h2>
           <p className="text-sm text-slate-500 font-urdu">زبان کا انتخاب کریں</p>
        </div>
      </div>

      <div className="w-full space-y-4">
        <button 
          onClick={() => onLanguageSelect(Language.ENGLISH)}
          className="w-full bg-white hover:bg-slate-50 border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm transition-all active:scale-95 group"
        >
          <div className="flex items-center gap-4">
            <span className="bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-lg text-sm">EN</span>
            <span className="text-lg font-semibold text-slate-700">English</span>
          </div>
          <ChevronRight className="text-slate-300 group-hover:text-teal-600 transition-colors" />
        </button>

        <button 
          onClick={() => onLanguageSelect(Language.URDU)}
          className="w-full bg-white hover:bg-slate-50 border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm transition-all active:scale-95 group"
        >
          <div className="flex items-center gap-4 flex-row-reverse">
            <span className="bg-emerald-50 text-emerald-600 font-bold px-3 py-1 rounded-lg text-sm">UR</span>
            <span className="text-xl font-urdu font-bold text-slate-700">اردو</span>
          </div>
          <ChevronRight className="text-slate-300 rotate-180 group-hover:text-teal-600 transition-colors" />
        </button>
      </div>

      <div className="mt-auto flex flex-col items-center gap-3">
         <div className="flex gap-1">
            <div className="w-8 h-1.5 bg-teal-600 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
         </div>
         <p className="text-[10px] text-slate-400 font-medium tracking-wider flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span>
            SAFE & SECURE RADIOLOGY
         </p>
      </div>
    </div>
  );
};

export default LandingPage;
