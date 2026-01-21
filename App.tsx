
import React, { useState } from 'react';
import { Language, AppView, AnalysisResult } from './types';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import AnalysisPage from './pages/AnalysisPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('LANDING');
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setCurrentView('DASHBOARD');
  };

  const handleStartAnalysis = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setCurrentView('ANALYSIS');
  };

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'LANDING':
        return <LandingPage onLanguageSelect={handleLanguageSelect} />;
      case 'DASHBOARD':
        return (
          <DashboardPage 
            language={language} 
            onAnalysisComplete={handleStartAnalysis}
            onNavigate={navigateTo}
          />
        );
      case 'ANALYSIS':
        return (
          <AnalysisPage 
            language={language} 
            result={analysisResult} 
            onBack={() => setCurrentView('DASHBOARD')} 
          />
        );
      case 'HISTORY':
        return (
          <HistoryPage 
            language={language} 
            onBack={() => setCurrentView('DASHBOARD')}
            onNavigate={navigateTo}
          />
        );
      case 'PROFILE':
        return (
          <ProfilePage 
            language={language} 
            onBack={() => setCurrentView('DASHBOARD')}
            onNavigate={navigateTo}
          />
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center animate-pulse">
             <h1 className="text-2xl font-bold mb-4 text-slate-800">Coming Soon</h1>
             <p className="mb-8 text-slate-500">This feature is being developed for the next update.</p>
             <button 
               onClick={() => setCurrentView('DASHBOARD')}
               className="bg-teal-600 text-white px-8 py-3 rounded-2xl shadow-lg shadow-teal-100 font-bold transition-all active:scale-95"
             >
               Return Home
             </button>
          </div>
        );
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden flex flex-col ring-1 ring-slate-100">
      {renderContent()}
    </div>
  );
};

export default App;
