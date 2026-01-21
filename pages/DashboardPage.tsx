
import React, { useState, useRef } from 'react';
import { Language, AnalysisResult, AppView } from '../types';
import { analyzeXray } from '../services/geminiService';
import { 
  Bell, 
  Camera, 
  FolderOpen, 
  MapPin, 
  UserCircle, 
  MessageSquare,
  Home,
  FileText,
  Settings,
  Loader2,
  ChevronRight
} from 'lucide-react';

interface DashboardPageProps {
  language: Language;
  onAnalysisComplete: (result: AnalysisResult) => void;
  onNavigate: (view: AppView) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ language, onAnalysisComplete, onNavigate }) => {
  const isUrdu = language === Language.URDU;
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await analyzeXray(base64);
        onAnalysisComplete(result);
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert(isUrdu ? "تجزیہ میں خرابی آئی" : "Error analyzing image.");
      setLoading(false);
    }
  };

  const navItems = [
    { 
      icon: <Home className="w-6 h-6" />, 
      label: isUrdu ? 'ہوم' : 'Home', 
      onClick: () => onNavigate('DASHBOARD'),
      active: true
    },
    { 
      icon: <FileText className="w-6 h-6" />, 
      label: isUrdu ? 'رپورٹس' : 'Reports', 
      onClick: () => onNavigate('HISTORY'),
      active: false
    },
    { 
      icon: <Settings className="w-6 h-6" />, 
      label: isUrdu ? 'سیٹنگز' : 'Settings', 
      onClick: () => onNavigate('PROFILE'),
      active: false
    },
  ];

  const gridItems = [
    { 
      icon: <FolderOpen className="w-6 h-6 text-blue-500" />, 
      title: isUrdu ? 'تاریخ' : 'History', 
      subtitle: isUrdu ? 'پچھلی رپورٹس' : 'Past reports',
      onClick: () => onNavigate('HISTORY')
    },
    { 
      icon: <MapPin className="w-6 h-6 text-emerald-500" />, 
      title: isUrdu ? 'کلینکس' : 'Clinics', 
      subtitle: isUrdu ? 'قریبی مراکز' : 'Near you',
      onClick: () => window.open('https://www.google.com/maps/search/radiology+clinics+near+me', '_blank')
    },
    { 
      icon: <MessageSquare className="w-6 h-6 text-purple-500" />, 
      title: isUrdu ? 'مشورہ' : 'Consult', 
      subtitle: isUrdu ? 'ماہرانہ مدد' : 'Expert help',
      onClick: () => window.open('https://www.google.com/search?q=online+radiologist+consultation', '_blank')
    },
    { 
      icon: <UserCircle className="w-6 h-6 text-slate-500" />, 
      title: isUrdu ? 'پروفائل' : 'Profile', 
      subtitle: isUrdu ? 'معلومات' : 'Manage info',
      onClick: () => onNavigate('PROFILE')
    },
  ];

  return (
    <div className={`flex flex-col h-full bg-slate-50 animate-in fade-in duration-700 ${isUrdu ? 'text-right' : 'text-left'}`} dir={isUrdu ? 'rtl' : 'ltr'}>
      {/* Top Header */}
      <header className="p-6 flex items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur-lg z-20">
        <button className="p-2 hover:bg-white rounded-full transition-colors shadow-sm">
          <Bell className="w-6 h-6 text-slate-600" />
        </button>
        <div className="flex items-center gap-2">
           <div className="text-right">
              <span className="text-[10px] font-black text-teal-600 tracking-tighter block leading-none">X RAY WALA</span>
              <span className="text-[8px] font-bold text-slate-400 tracking-widest block leading-none uppercase">PAKISTAN</span>
           </div>
           <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-100">
              <StethoscopeIcon className="w-6 h-6" />
           </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-28 overflow-y-auto no-scrollbar">
        {/* Welcome Text */}
        <div className="mb-8 mt-4">
           <p className={`text-xs font-black text-teal-600 tracking-widest uppercase mb-1 ${isUrdu ? 'font-urdu' : ''}`}>
             {isUrdu ? 'خوش آمدید' : 'HEALTH DASHBOARD'}
           </p>
           <h1 className={`text-3xl font-black text-slate-800 tracking-tight ${isUrdu ? 'font-urdu' : ''}`}>
             {isUrdu ? 'السلام علیکم' : 'Hello, User'}
           </h1>
        </div>

        {/* Action Card */}
        <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-teal-900/5 border border-slate-100 mb-8 text-center flex flex-col items-center group relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
           
           <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-6 ring-8 ring-teal-50/50 group-hover:scale-110 transition-transform">
              <Camera className="w-10 h-10 text-teal-600" />
           </div>
           
           <h2 className={`text-2xl font-black text-slate-800 mb-2 ${isUrdu ? 'font-urdu' : ''}`}>
             {isUrdu ? 'ایکسرے اپلوڈ کریں' : 'Quick Scan'}
           </h2>
           <p className={`text-sm text-slate-500 mb-8 px-4 font-medium leading-relaxed ${isUrdu ? 'font-urdu' : ''}`}>
             {isUrdu ? 'اپنی ریڈیولوجی رپورٹس کا فوری تجزیہ حاصل کریں' : 'Instant AI radiology reports at your fingertips'}
           </p>
           
           <input 
             type="file" 
             accept="image/*" 
             className="hidden" 
             ref={fileInputRef} 
             onChange={handleFileUpload} 
           />
           
           <button 
             onClick={() => fileInputRef.current?.click()}
             disabled={loading}
             className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-5 rounded-[24px] flex items-center justify-center gap-3 transition-all active:scale-[0.97] disabled:opacity-50 shadow-lg shadow-teal-200"
           >
             {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
             <span className={isUrdu ? 'font-urdu text-xl' : 'text-lg tracking-tight'}>
               {loading ? (isUrdu ? 'تجزیہ ہو رہا ہے...' : 'Analyzing Image...') : (isUrdu ? 'تجزیہ شروع کریں' : 'Analyze Now')}
             </span>
             {!loading && <ChevronRight className={`w-5 h-5 ${isUrdu ? 'rotate-180' : ''}`} />}
           </button>
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-4 px-2">
           <h3 className={`font-bold text-slate-800 ${isUrdu ? 'font-urdu' : ''}`}>
             {isUrdu ? 'مزید خدمات' : 'Quick Actions'}
           </h3>
        </div>

        {/* Grid Menu */}
        <div className="grid grid-cols-2 gap-4">
          {gridItems.map((item, idx) => (
            <button 
              key={idx}
              onClick={item.onClick}
              className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-all active:scale-95 group"
            >
              <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-teal-50 transition-colors">
                {item.icon}
              </div>
              <div className="text-left w-full">
                <h3 className={`font-black text-slate-800 ${isUrdu ? 'font-urdu' : ''}`}>{item.title}</h3>
                <p className={`text-[11px] text-slate-400 font-bold ${isUrdu ? 'font-urdu' : ''}`}>{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-8 left-6 right-6 bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-2xl rounded-3xl p-2.5 flex items-center justify-around z-30 max-w-[calc(100%-48px)] mx-auto ring-1 ring-white/50">
        {navItems.map((item, idx) => (
          <button 
            key={idx} 
            onClick={item.onClick}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all flex-1 ${item.active ? 'bg-teal-600 text-white shadow-lg shadow-teal-100' : 'text-slate-400 hover:text-teal-600'}`}
          >
            {item.icon}
            <span className={`text-[10px] font-black uppercase tracking-widest ${isUrdu ? 'font-urdu' : ''}`}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

const StethoscopeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.8 2.3A.3.3 0 1 0 5 2.8l-1.5 7.4a5 5 0 0 0 9.8 1.8 5 5 0 0 0 9.8-1.8l-1.5-7.4a.3.3 0 1 0-.6.1" />
    <path d="M10 22v-2" />
    <path d="M14 22v-2" />
    <path d="M12 18V7" />
    <path d="M12 7a5 5 0 0 1 5 5" />
    <path d="M12 7a5 5 0 0 0-5 5" />
  </svg>
);

export default DashboardPage;
