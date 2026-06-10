import React from 'react';
import { Heart, Clock, PlayCircle, MapPin, UserPlus, ArrowRight, Compass, Users, HelpingHand, Sprout, Quote } from 'lucide-react';
import { CHURCH_VISION, WORSHIP_TIMES } from '../data';

interface HomeHeroProps {
  onNavigate: (menu: string, submenu: string) => void;
}

export default function HomeHero({ onNavigate }: HomeHeroProps) {
  return (
    <div className="space-y-16 pb-20 animate-fade-in">
      
      {/* 1. Main Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-[32px] bg-white border border-brand-200 text-gray-800 min-h-[460px] flex items-center shadow-md">
        {/* Soft background warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-100/90 via-brand-50/50 to-transparent pointer-events-none" />
        
        <div className="relative w-full mx-auto px-6 sm:px-12 py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Column content */}
          <div className="lg:w-3/5 space-y-6 text-center sm:text-left z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-100/80 border border-brand-500/20 text-brand-600 text-xs font-bold tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse"></span>
              <span>감일하남교회에 오신 것을 환영합니다</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif leading-tight text-gray-900">
              <span className="font-serif italic text-brand-600">하나님</span>을 기쁘시게,<br className="sm:hidden" /> <span className="font-serif italic text-accent-600">사람</span>을 행복하게 하는 건강한 교회
            </h1>
            
            <p className="text-sm sm:text-base text-gray-650 leading-relaxed max-w-2xl font-light">
              감일하남교회는 예배와 말씀, 사랑과 섬김으로 가정과 다음세대와 지역을 세워가는 기쁨의 믿음 공동체입니다. 당신의 지친 영혼이 참 만족과 소망을 소유하길 소망합니다.
            </p>

            {/* Quick Action Navigation Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-4 text-left" id="hero-quick-actions">
              <button
                onClick={() => onNavigate('교회 안내', '새가족 안내')}
                className="group flex flex-col justify-between p-4 rounded-3xl bg-white hover:bg-brand-100/40 text-gray-800 hover:text-brand-600 transition-all duration-300 border border-brand-200 hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="p-2.5 rounded-2xl bg-brand-100 group-hover:bg-brand-500 group-hover:text-white text-brand-600 w-10 h-10 flex items-center justify-center mb-4 transition-colors">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] block text-brand-600 font-bold mb-0.5">처음이신가요?</span>
                  <span className="text-xs font-bold block leading-snug">교회 처음 오셨나요?</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate('교회 안내', '예배 안내')}
                className="group flex flex-col justify-between p-4 rounded-3xl bg-white hover:bg-brand-100/40 text-gray-800 hover:text-brand-600 transition-all duration-300 border border-brand-200 hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="p-2.5 rounded-2xl bg-brand-100 group-hover:bg-brand-500 group-hover:text-white text-brand-600 w-10 h-10 flex items-center justify-center mb-4 transition-colors">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] block text-brand-600 font-bold mb-0.5">예배 동참</span>
                  <span className="text-xs font-bold block leading-snug">예배 시간 안내</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate('생명의 말씀', '주일설교')}
                className="group flex flex-col justify-between p-4 rounded-3xl bg-white hover:bg-brand-100/40 text-gray-800 hover:text-brand-650 transition-all duration-300 border border-brand-200 hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="p-2.5 rounded-2xl bg-brand-500 text-white group-hover:bg-brand-600 w-10 h-10 flex items-center justify-center mb-4 transition-colors">
                  <PlayCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] block text-brand-600 font-bold mb-0.5">말씀 은혜</span>
                  <span className="text-xs font-bold block leading-snug text-brand-600">최근 설교 보기</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate('커뮤니티', '온라인 문의')}
                className="group flex flex-col justify-between p-4 rounded-3xl bg-white hover:bg-brand-100/40 text-gray-800 hover:text-brand-600 transition-all duration-300 border border-brand-200 hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="p-2.5 rounded-2xl bg-brand-100 group-hover:bg-brand-500 group-hover:text-white text-brand-600 w-10 h-10 flex items-center justify-center mb-4 transition-colors">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] block text-brand-600 font-bold mb-0.5">인터넷 접수</span>
                  <span className="text-xs font-bold block leading-snug">새가족 등록 안내</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate('교회 안내', '오시는 길')}
                className="group flex min-h-[125px] flex-col justify-between p-4 rounded-3xl bg-white hover:bg-brand-100/40 text-gray-800 hover:text-brand-600 transition-all duration-300 border border-brand-200 hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 col-span-2 md:col-span-1 cursor-pointer"
              >
                <div className="p-2.5 rounded-2xl bg-brand-100 group-hover:bg-brand-500 group-hover:text-white text-brand-600 w-10 h-10 flex items-center justify-center mb-4 transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] block text-brand-600 font-bold mb-0.5">성전 좌표</span>
                  <span className="text-xs font-bold block leading-snug">오시는 길</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column decoration */}
          <div className="hidden lg:block lg:w-2/5 h-[340px] relative shrink-0">
            <div className="absolute right-[-40px] top-10 w-80 h-80 bg-brand-500/15 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute right-12 top-6 w-64 h-64 bg-accent-100 rounded-[40px] rotate-12 overflow-hidden shadow-lg border-4 border-white transition-transform duration-500 hover:rotate-6">
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=600')` 
                }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. Core Slogans / Pillars */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[11px] text-accent-600 font-bold uppercase tracking-widest block font-serif">OUR PILLARS</span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-700 font-serif">
            감일하남교회의 4대 핵심 소망
          </h2>
          <div className="h-1 w-12 bg-accent-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {CHURCH_VISION.slogans.map((slogan, idx) => {
            const icons = [
              <Compass className="w-6 h-6 text-brand-500" />,
              <Users className="w-6 h-6 text-brand-500" />,
              <Sprout className="w-6 h-6 text-brand-500" />,
              <HelpingHand className="w-6 h-6 text-brand-500" />
            ];
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white border border-brand-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shadow-inner">
                    {icons[idx]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-brand-700 mb-1">{slogan.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{slogan.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Worship Service Preview Block & Pastoral Letter */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Worship schedule list */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-brand-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] text-accent-600 font-bold uppercase tracking-wider block">TIMETABLE</span>
                <h3 className="text-xl font-bold text-brand-700 font-serif">예배 및 정기 모임 시간표</h3>
              </div>
              <button 
                onClick={() => onNavigate('교회 안내', '예배 안내')}
                className="text-xs text-brand-500 hover:text-brand-600 font-semibold flex items-center space-x-1"
              >
                <span>전체 일정</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            
            <div className="divide-y divide-brand-100/60">
              {WORSHIP_TIMES.slice(0, 5).map((w, idx) => (
                <div key={idx} className="py-2.5 flex justify-between items-center group">
                  <div>
                    <span className="text-sm font-semibold text-gray-800 block group-hover:text-brand-500 transition-colors">{w.name}</span>
                    <span className="text-[11px] text-gray-400 block">{w.target}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-brand-500 block">{w.time}</span>
                    <span className="text-[10px] text-gray-400 block">{w.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-brand-100/50 bg-brand-50/50 -mx-6 -mb-6 px-6 py-4 rounded-b-2xl flex items-center justify-between text-xs text-brand-600">
            <span>주일 차량 주말 수시 운행 셔틀 문의</span>
            <span className="font-bold">02-444-1004</span>
          </div>
        </div>

        {/* Pastoral Letter Highlight */}
        <div className="lg:col-span-5 bg-accent-50/70 rounded-2xl p-6 sm:p-8 border border-accent-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-4 top-4 text-accent-500/10">
            <Quote className="w-18 h-18 rotate-180" />
          </div>
          
          <div className="space-y-4 relative z-10">
            <span className="text-[10px] text-accent-600 font-bold uppercase tracking-wider block">PASTOR'S LETTER</span>
            <h3 className="text-xl font-bold text-brand-700 font-serif">사랑하는 성도들에게</h3>
            
            <p className="text-xs text-gray-600 leading-relaxed font-serif pt-1 italic">
              "감일하남교회는 단순히 형식화된 건물이 아닙니다. 한 영혼이 복음으로 싹을 틔우고, 가정이 믿음 안에서 회복되며, 지친 마음이 주님의 품 안에서 영원한 미소를 되찾는 행복의 보금자리입니다. 삶의 무거운 보따리를 무릎 아래 내려두시고, 하나님을 기쁘시게, 사람을 행복하게 하는 은혜 속에 머무십시오."
            </p>
          </div>

          <div className="pt-6 flex items-center space-x-3 border-t border-accent-200/50 mt-6 md:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=200" 
              alt="Pastor 이강산" 
              className="w-11 h-11 rounded-full object-cover border-2 border-brand-500 ring-2 ring-accent-100" 
            />
            <div>
              <span className="text-xs font-bold text-gray-800 block">이강산 담임목사</span>
              <span className="text-[10px] text-gray-500 block">감일하남교회 당회장</span>
            </div>
            <button 
              onClick={() => onNavigate('생명의 말씀', '목양서신')}
              className="ml-auto p-1.5 rounded-full bg-accent-500 text-white hover:bg-accent-600 transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </section>

      {/* 4. Warm Invite Greeting Step Banner */}
      <section className="bg-brand-50 rounded-2xl p-8 sm:p-10 border border-brand-200/40 text-center space-y-6">
        <h3 className="text-xl sm:text-2xl font-bold text-brand-700 font-serif">처음 참여하시는 성도를 위해 정다운 가이드가 준비되어 있습니다!</h3>
        <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
          예배 참가가 어색하거나 인도자가 없으신가요? 등록을 강요하지 않으니 부담 없이 오셔서 자리에 비치된 안내 책자 또는 로비의 웰컴 데스크 섬김이를 찾아 주십시오. 맛있고 시원한 웰컴 드링크와 기프트 세트가 전해집니다.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={() => onNavigate('교회 안내', '새가족 안내')}
            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-full shadow-md transition-all duration-150 flex items-center cursor-pointer"
          >
            <span>새가족 정다운 4주 교육 살펴보기</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </button>
          <button 
            onClick={() => onNavigate('교회 안내', '오시는 길')}
            className="px-5 py-2.5 bg-white hover:bg-brand-100 text-brand-600 border border-brand-200 font-semibold text-xs rounded-full shadow-sm transition-all duration-150 cursor-pointer"
          >
            대중교통 및 주차권 확인
          </button>
        </div>
      </section>

    </div>
  );
}
