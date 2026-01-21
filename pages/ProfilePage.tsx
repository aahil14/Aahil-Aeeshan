
import React, { useState } from 'react';
import { Language, AppView } from '../types';
import { ChevronLeft, User, Bell, Shield, HelpCircle, LogOut, Globe, ChevronRight, Check } from 'lucide-react';

interface ProfilePageProps {
  language: Language;
  onBack: () => void;
  onNavigate: (view: AppView) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ language, onBack, onNavigate }) => {
  const isUrdu = language === Language.URDU;
  
  // Notification States
  const [newReportEnabled, setNewReportEnabled] = useState(true);
  const [appUpdatesEnabled, setAppUpdatesEnabled] = useState(false);

  const menuItems = [
    { 
      icon: <Globe className="w-5 h-5 text-teal-500" />, 
      label: isUrdu ? 'زبان تبدیل کریں' : 'Change Language', 
      onClick: () => onNavigate('LANDING') 
    },
    { 
      icon: <Shield className="w-5 h-5 text-purple-500" />, 
      label: isUrdu ? 'رازداری' : 'Privacy & Security', 
      onClick: () => {} 
    },
    { 
      icon: <HelpCircle className="w-5 h-5 text-amber-500" />, 
      label: isUrdu ? 'مدد' : 'Help & Support', 
      onClick: () => {} 
    },
  ];

  const ToggleSwitch = ({ enabled, setEnabled }: { enabled: boolean, setEnabled: (v: boolean) => void }) => (
    <button 
      onClick={() => setEnabled(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 focus:ring-2 focus:ring-teal-500 ${enabled ? 'bg-teal-600' : 'bg-slate-200'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? (isUrdu ? '-translate-x-6' : 'translate-x-6') : (isUrdu ? '-translate-x-1' : 'translate-x-1')}`} />
    </button>
  );

  return (
    <div className={`flex flex-col h-full bg-slate-50 animate-in fade-in slide-in-from-bottom-4 duration-500 ${isUrdu ? 'text-right' : 'text-left'}`} dir={isUrdu ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center hover:bg-slate-50 transition-all active:scale-90"
        >
          <ChevronLeft className={`w-6 h-6 text-slate-600 ${isUrdu ? 'rotate-180' : ''}`} />
        </button>
        <h1 className={`text-lg font-bold text-slate-800 ${isUrdu ? 'font-urdu' : ''}`}>
          {isUrdu ? 'پروفائل' : 'Profile'}
        </h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto no-scrollbar space-y-8">
        {/* User Card */}
        <div className="flex flex-col items-center pt-4">
           <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg mb-4">
              <User className="w-12 h-12 text-teal-600" />
           </div>
           <h2 className="text-xl font-bold text-slate-800">Demo User</h2>
           <p className="text-sm text-slate-400">patient-id-48291</p>
        </div>

        {/* Notification Preferences Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Bell className="w-4 h-4 text-slate-400" />
            <h3 className={`text-xs font-bold text-slate-400 uppercase tracking-widest ${isUrdu ? 'font-urdu' : ''}`}>
              {isUrdu ? 'اطلاعات کی ترتیبات' : 'Notification Settings'}
            </h3>
          </div>
          
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
            {/* New Report Toggle */}
            <div className="p-4 flex items-center justify-between border-b border-slate-50">
              <div className="flex flex-col gap-0.5">
                <span className={`font-bold text-slate-700 ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'نئی رپورٹ کی دستیابی' : 'New Report Available'}
                </span>
                <span className={`text-[10px] text-slate-400 ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'رپورٹ تیار ہونے پر مطلع کریں' : 'Alert when your scan is ready'}
                </span>
              </div>
              <ToggleSwitch enabled={newReportEnabled} setEnabled={setNewReportEnabled} />
            </div>

            {/* App Updates Toggle */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <span className={`font-bold text-slate-700 ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'ایپ اپ ڈیٹس' : 'App Updates'}
                </span>
                <span className={`text-[10px] text-slate-400 ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'نئی خصوصیات کے بارے میں مطلع کریں' : 'Notify about new features & tools'}
                </span>
              </div>
              <ToggleSwitch enabled={appUpdatesEnabled} setEnabled={setAppUpdatesEnabled} />
            </div>
          </div>
        </section>

        {/* Menu Sections */}
        <section className="space-y-3">
          <div className={`px-2 text-xs font-bold text-slate-400 uppercase tracking-widest ${isUrdu ? 'font-urdu' : ''}`}>
            {isUrdu ? 'عمومی ترتیبات' : 'General Settings'}
          </div>
          {menuItems.map((item, idx) => (
            <button 
              key={idx}
              onClick={item.onClick}
              className="w-full bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-white transition-colors">
                  {item.icon}
                </div>
                <span className={`font-bold text-slate-700 ${isUrdu ? 'font-urdu' : ''}`}>{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 text-slate-300 ${isUrdu ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </section>

        {/* Logout */}
        <button 
          onClick={() => onNavigate('LANDING')}
          className="w-full py-4 rounded-2xl border border-red-100 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-colors shadow-sm"
        >
          <LogOut className="w-5 h-5" />
          <span className={isUrdu ? 'font-urdu' : ''}>{isUrdu ? 'لاگ آؤٹ' : 'Logout'}</span>
        </button>

        <div className="text-center pb-8">
           <p className="text-[10px] text-slate-300 font-bold tracking-widest uppercase">Version 1.0.4 - X Ray Wala</p>
           { (newReportEnabled || appUpdatesEnabled) && (
             <div className="mt-2 flex items-center justify-center gap-1 text-[8px] text-teal-500 font-bold">
               <Check className="w-2 h-2" />
               <span>PUSH NOTIFICATIONS ACTIVE</span>
             </div>
           )}
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
