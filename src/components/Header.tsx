import React, { useState } from 'react';
import { Menu, X, ChevronDown, Church, Heart, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentMenu: string;
  currentSubmenu: string;
  onNavigate: (menu: string, submenu: string) => void;
}

export const MENU_STRUCTURE = [
  {
    name: '교회 안내',
    items: ['교회 소개', '담임목사 인사말', '교회 비전과 슬로건', '예배 안내', '섬기는 사람들', '오시는 길', '새가족 안내']
  },
  {
    name: '생명의 말씀',
    items: ['주일설교', '금요성령집회', '새벽말씀 / 묵상', '특별집회', '목양서신', '설교 시리즈']
  },
  {
    name: '다음세대',
    items: ['주일학교 소개', '영유아부 / 유초등부', '청소년부', '청년부', '다음세대 소식', '사진 앨범']
  },
  {
    name: '양육',
    items: ['새가족반', '기초 신앙반', '제자훈련', '중직자 교육', '소그룹 / 목장', '성경공부 자료실']
  },
  {
    name: '선교 / 전도',
    items: ['선교 비전', '국내선교', '해외선교', '지역 전도', '선교 소식', '함께 기도해주세요']
  },
  {
    name: '커뮤니티',
    items: ['교회 소식', '주보 보기', '행사 안내', '교회 앨범', '자유게시판', '자료실', '온라인 문의']
  }
];

export default function Header({ currentMenu, currentSubmenu, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleItemClick = (menu: string, item: string) => {
    onNavigate(menu, item);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleLogoClick = () => {
    onNavigate('홈', '');
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-50/95 backdrop-blur-md border-b border-brand-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            onClick={handleLogoClick}
            className="flex items-center space-x-3 cursor-pointer group"
            id="logo-container"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-brand-500 text-white shadow-md shadow-brand-500/20 group-hover:bg-brand-600 transition-colors duration-300">
              <Church className="w-6 h-6" />
              <div className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent-500 text-[8px] text-white font-bold ring-2 ring-brand-50">
                ★
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-brand-700 block transition-colors group-hover:text-brand-600">
                감일하남교회
              </span>
              <span className="text-[10px] text-brand-500 tracking-widest font-medium uppercase font-serif block -mt-1">
                Gamil Hanam Church
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1" id="desktop-navigation">
            {MENU_STRUCTURE.map((menu) => {
              const isSelected = currentMenu === menu.name;
              return (
                <div
                  key={menu.name}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(menu.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium tracking-wide flex items-center space-x-1 transition-all duration-200 outline-none
                      ${isSelected 
                        ? 'text-brand-500 bg-brand-100 font-bold' 
                        : 'text-gray-600 hover:text-brand-500 hover:bg-brand-100/40'}`}
                  >
                    <span>{menu.name}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-transform duration-200 group-hover:rotate-180" />
                  </button>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 mt-1 w-52 bg-white rounded-xl shadow-xl ring-1 ring-brand-200/50 border border-brand-100/80 p-2 py-3 transition-all duration-300 origin-top z-50
                      ${activeDropdown === menu.name 
                        ? 'opacity-100 scale-100 translate-y-0 visible' 
                        : 'opacity-0 scale-95 -translate-y-2 invisible'}`}
                  >
                    <div className="text-[11px] font-bold text-accent-600 uppercase tracking-wider px-3 pb-1 border-b border-gray-100 mb-1.5 flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" /> {menu.name}
                    </div>
                    {menu.items.map((item) => {
                      const isSubSelected = currentMenu === menu.name && currentSubmenu === item;
                      return (
                        <button
                          key={item}
                          onClick={() => handleItemClick(menu.name, item)}
                          className={`w-full text-left px-3 py-2 text-xs rounded-md font-medium transition-all duration-150 flex items-center justify-between
                            ${isSubSelected
                              ? 'bg-brand-500 text-white font-bold shadow-sm'
                              : 'text-gray-600 hover:bg-brand-50 hover:text-brand-500'}`}
                        >
                          <span>{item}</span>
                          {isSubSelected && <span className="h-1.5 w-1.5 rounded-full bg-accent-100"></span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Newcomer Banner Ribbon / Action */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => handleItemClick('교회 안내', '새가족 안내')}
              className="px-4 py-2 border border-brand-500/30 rounded-full text-xs font-semibold text-brand-500 hover:bg-brand-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer flex items-center"
            >
              <Heart className="w-3 h-3 mr-1 text-red-500 fill-red-500" />
              <span>새가족 주일대면 등록</span>
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-brand-500 hover:bg-brand-100/50 transition-colors duration-200 outline-none"
              id="mobile-hamburg-button"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div 
        className={`lg:hidden border-t border-brand-100 shadow-inner bg-white overflow-hidden transition-all duration-300 z-50
          ${mobileMenuOpen ? 'max-h-[85vh] opacity-100 py-4' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-4 space-y-4 max-h-[80vh] overflow-y-auto">
          {MENU_STRUCTURE.map((menu) => (
            <div key={menu.name} className="border-b border-brand-100/55 pb-3">
              <h3 className="text-xs font-bold text-accent-600 tracking-wider mb-2 font-serif px-2">
                {menu.name}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-center">
                {menu.items.map((item) => {
                  const isSubSelected = currentMenu === menu.name && currentSubmenu === item;
                  return (
                    <button
                      key={item}
                      onClick={() => handleItemClick(menu.name, item)}
                      className={`px-3 py-2 text-xs rounded-lg text-left transition-all font-medium
                        ${isSubSelected
                          ? 'bg-brand-500 text-white font-bold'
                          : 'text-gray-600 bg-brand-50/50 hover:bg-brand-100/50'}`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="pt-2">
            <button
              onClick={() => handleItemClick('교회 안내', '새가족 안내')}
              className="w-full py-3 bg-brand-500 text-white font-bold text-xs rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20"
            >
              <Heart className="w-4 h-4 mr-1.5 fill-red-100 text-red-100" />
              교회 처음이신가요? (새가족 동행하기)
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
