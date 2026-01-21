
import React from 'react';
import { Language, AppView } from '../types';
import { ChevronLeft, FileText, Search, Filter, Calendar, ChevronRight } from 'lucide-react';

interface HistoryPageProps {
  language: Language;
  onBack: () => void;
  onNavigate: (view: AppView) => void;
}

const HistoryPage: React.FC<HistoryPageProps> = ({ language, onBack, onNavigate }) => {
  const isUrdu = language === Language.URDU;

  const mockHistory = [
    { id: 1, date: '24 May 2024', type: 'Chest X-Ray', status: 'Normal', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 2, date: '12 Apr 2024', type: 'Chest X-Ray', status: 'Anomaly Detected', color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 3, date: '05 Jan 2024', type: 'Abdominal X-Ray', status: 'Normal', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const urduHistory = [
    { id: 1, date: '24 مئی 2024', type: 'سینے کا ایکسرے', status: 'نارمل', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 2, date: '12 اپریل 2024', type: 'سینے کا ایکسرے', status: 'غیر معمولی تبدیلی', color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 3, date: '05 جنوری 2024', type: 'پیٹ کا ایکسرے', status: 'نارمل', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const items = isUrdu ? urduHistory : mockHistory;

  return (
    <div className={`flex flex-col h-full bg-slate-50 ${isUrdu ? 'text-right' : 'text-left'}`} dir={isUrdu ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between bg-white border-b border-slate-100">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center hover:bg-slate-50 transition-all active:scale-90"
        >
          <ChevronLeft className={`w-6 h-6 text-slate-600 ${isUrdu ? 'rotate-180' : ''}`} />
        </button>
        <h1 className={`text-lg font-bold text-slate-800 ${isUrdu ? 'font-urdu' : ''}`}>
          {isUrdu ? 'رپورٹس کی تاریخ' : 'Report History'}
        </h1>
        <button className="w-10 h-10 flex items-center justify-center text-slate-400">
          <Filter className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 px-6 pt-6 overflow-y-auto no-scrollbar space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isUrdu ? 'right-4' : 'left-4'}`} />
          <input 
            type="text" 
            placeholder={isUrdu ? 'رپورٹ تلاش کریں...' : 'Search reports...'}
            className={`w-full py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 ${isUrdu ? 'pr-11 pl-4 font-urdu' : 'pl-11 pr-4'}`}
          />
        </div>

        {/* History List */}
        <div className="space-y-3">
          {items.map((item) => (
            <button 
              key={item.id}
              className="w-full bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h3 className={`font-bold text-slate-800 ${isUrdu ? 'font-urdu' : ''}`}>{item.type}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span className={`text-[10px] text-slate-400 font-medium ${isUrdu ? 'font-urdu' : ''}`}>{item.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${item.bg} ${item.color} ${isUrdu ? 'font-urdu' : ''}`}>
                  {item.status}
                </span>
                <ChevronRight className={`w-4 h-4 text-slate-300 group-hover:text-teal-600 transition-colors ${isUrdu ? 'rotate-180' : ''}`} />
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
