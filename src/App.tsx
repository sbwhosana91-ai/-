import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeHero from './components/HomeHero';
import AboutSection from './components/AboutSection';
import SermonSection from './components/SermonSection';
import NextGenSection from './components/NextGenSection';
import TrainingSection from './components/TrainingSection';
import MissionSection from './components/MissionSection';
import CommunitySection from './components/CommunitySection';
import Footer from './components/Footer';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

export default function App() {
  const [currentMenu, setCurrentMenu] = useState<string>(() => {
    return localStorage.getItem('gamil_current_menu') || '홈';
  });
  
  const [currentSubmenu, setCurrentSubmenu] = useState<string>(() => {
    return localStorage.getItem('gamil_current_submenu') || '';
  });

  // Track page transitions and scroll to top automatically
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    localStorage.setItem('gamil_current_menu', currentMenu);
    localStorage.setItem('gamil_current_submenu', currentSubmenu);
  }, [currentMenu, currentSubmenu]);

  const handleNavigate = (menu: string, submenu: string) => {
    setCurrentMenu(menu);
    setCurrentSubmenu(submenu);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-50" id="main-view-container">
      
      {/* Dynamic Header */}
      <Header 
        currentMenu={currentMenu} 
        currentSubmenu={currentSubmenu} 
        onNavigate={handleNavigate} 
      />

      {/* Main Content Node */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Dynamic Breadcrumbs indicator when inside submenus */}
        {currentMenu !== '홈' && (
          <div className="flex items-center space-x-1.5 text-xs text-gray-400 mb-8 font-sans" id="breadcrumbs">
            <span 
              onClick={() => handleNavigate('홈', '')} 
              className="hover:text-brand-500 cursor-pointer transition-colors"
            >
              홈
            </span>
            <ChevronRightMini />
            <span className="font-semibold text-gray-500">{currentMenu}</span>
            {currentSubmenu && (
              <>
                <ChevronRightMini />
                <span className="font-bold text-brand-600 underline decoration-brand-200 decoration-2 underline-offset-4">{currentSubmenu}</span>
              </>
            )}
          </div>
        )}

        {/* Dynamic State Routing */}
        <div id="dynamic-content-mount-region">
          {currentMenu === '홈' && (
            <HomeHero onNavigate={handleNavigate} />
          )}

          {currentMenu === '교회 안내' && (
            <AboutSection submenu={currentSubmenu} />
          )}

          {currentMenu === '생명의 말씀' && (
            <SermonSection submenu={currentSubmenu} />
          )}

          {currentMenu === '다음세대' && (
            <NextGenSection submenu={currentSubmenu} />
          )}

          {currentMenu === '양육' && (
            <TrainingSection submenu={currentSubmenu} />
          )}

          {currentMenu === '선교 / 전도' && (
            <MissionSection submenu={currentSubmenu} />
          )}

          {currentMenu === '커뮤니티' && (
            <CommunitySection submenu={currentSubmenu} />
          )}
        </div>

      </main>

      {/* Footer credits */}
      <Footer />
    </div>
  );
}

// Mini inline icon helper
function ChevronRightMini() {
  return (
    <span className="text-gray-300 text-[10px]">&gt;</span>
  );
}
