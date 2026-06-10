import React, { useState } from 'react';
import { 
  Play, Pause, BookOpen, Volume2, Calendar, User, Search, 
  ArrowRight, Heart, Award, ArrowUpRight, CheckCircle, FileText
} from 'lucide-react';
import { SERMONS, PASTORAL_LETTERS, Sermon } from '../data';

interface SermonSectionProps {
  submenu: string;
}

export default function SermonSection({ submenu }: SermonSectionProps) {
  // Translate submenu to sermon categories if needed
  const getInitialCategory = () => {
    if (submenu === '금요성령집회') return '금요성령집회';
    if (submenu === '새벽말씀 / 묵상') return '새벽말씀';
    if (submenu === '특별집회') return '특별집회';
    return '주일설교';
  };

  const initialCat = getInitialCategory();
  
  // States
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [currentSermon, setCurrentSermon] = useState<Sermon>(SERMONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  
  // Media Player states
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(12); // Simulated progress %
  const [activeTab, setActiveTab] = useState<'summary' | 'scripture' | 'points'>('summary');
  const [downloaded, setDownloaded] = useState(false);

  // Sync state if submenu changes
  React.useEffect(() => {
    const cat = getInitialCategory();
    setSelectedCategory(cat);
    const found = SERMONS.find(s => s.category === cat);
    if (found) {
      setCurrentSermon(found);
    }
  }, [submenu]);

  // Filters
  const filteredSermons = SERMONS.filter(s => {
    const matchesCategory = submenu === '설교 시리즈' || selectedSeries 
      ? true 
      : s.category === selectedCategory;
      
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.scripture.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.summary.toLowerCase().includes(searchQuery.toLowerCase());
                          
    const matchesSeries = selectedSeries ? s.series === selectedSeries : true;
    
    return matchesCategory && matchesSearch && matchesSeries;
  });

  // Series catalog list
  const allSeries = Array.from(new Set(SERMONS.map(s => s.series).filter(Boolean)));

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSermonSelect = (sermon: Sermon) => {
    setCurrentSermon(sermon);
    setIsPlaying(false);
    setProgress(0);
    setDownloaded(false);
  };

  const handleDownloadSummary = () => {
    setDownloaded(true);
    setTimeout(() => {
      alert("주일 말씀 요약 PDF 및 통교 파일이 비전 자료실에서 클라이언트로 모의 다운로드 유치되었습니다.");
      setDownloaded(false);
    }, 1200);
  };

  return (
    <div className="space-y-12 animate-fade-in text-sm">
      
      {/* 1. Header Column */}
      <div className="border-b border-brand-200/60 pb-5 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">생명의 말씀</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
        </div>
        
        {/* Search bar inside sermons / series */}
        {submenu !== '목양서신' && (
          <div className="relative">
            <input 
              type="text" 
              placeholder="본문, 제목 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-4 py-1.5 rounded-full border border-brand-300 text-xs focus:ring-1 focus:ring-brand-500 w-60 bg-white"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
          </div>
        )}
      </div>

      {/* SUBMENU: 목양서신 */}
      {submenu === '목양서신' && (
        <div className="space-y-8 max-w-3xl mx-auto">
          {PASTORAL_LETTERS.map((letter) => (
            <div 
              key={letter.id}
              className="bg-accent-50/50 border border-accent-200/50 rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden"
            >
              {/* Decorative paper headers */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-500" />
              
              <div className="space-y-6">
                <div className="flex justify-between items-start border-b border-accent-200/40 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-brand-700 font-serif">{letter.title}</h3>
                    <div className="flex items-center space-x-3 text-xs text-gray-400 mt-1">
                      <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {letter.date}</span>
                      <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {letter.writer}</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-accent-100 text-accent-600 px-2 py-1 rounded font-bold font-serif">기쁨 교학</span>
                </div>

                {/* Main letter content */}
                <p className="text-sm font-serif leading-relaxed text-gray-700 whitespace-pre-wrap italic">
                  {letter.content}
                </p>

                <div className="flex justify-end items-center space-x-3 pt-4 border-t border-accent-200/30 text-xs text-gray-400">
                  <span>감일하남교회 목양 연구소</span>
                  <Award className="w-4 h-4 text-brand-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBMENU: 설교 시리즈 */}
      {submenu === '설교 시리즈' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allSeries.map((seriesName) => {
              const count = SERMONS.filter(s => s.series === seriesName).length;
              return (
                <div 
                  key={seriesName}
                  onClick={() => setSelectedSeries(selectedSeries === seriesName ? null : (seriesName || null))}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-44
                    ${selectedSeries === seriesName 
                      ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold ring-2 ring-brand-500/20 shadow-md' 
                      : 'border-brand-200 bg-white hover:bg-brand-50/50 hover:shadow-sm'}`}
                >
                  <div className="space-y-3">
                    <span className="text-[10px] text-accent-600 font-bold uppercase block tracking-wider font-serif">SERMON SERIES</span>
                    <h4 className="text-lg font-bold text-brand-700 font-serif">{seriesName}</h4>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-semibold">{count}개의 강론 강해 자료</span>
                    <span className="text-brand-500 font-bold flex items-center">
                      {selectedSeries === seriesName ? '필터 해제' : '말씀 골라보기'}
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedSeries && (
            <div className="bg-brand-50 p-4 rounded-xl text-xs text-brand-700 flex justify-between items-center">
              <span>현재 선택된 시리즈: <strong className="font-bold underline">{selectedSeries}</strong></span>
              <button 
                onClick={() => setSelectedSeries(null)}
                className="text-accent-600 font-bold hover:underline"
              >
                전체 리스트 복원
              </button>
            </div>
          )}
        </div>
      )}

      {/* OTHER SUBMENUS: 주일설교, 금요성령집회 등 (강론 플레이어 메커니즘 제공) */}
      {submenu !== '목양서신' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Simulated Video Player & Sermon detail */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. MEDIA PLAYER (Simulated YouTube block) */}
            <div className="bg-neutral-900 rounded-2xl overflow-hidden relative group shadow-xl">
              {/* Background gradient layout representing video frame */}
              <div className="h-96 w-full relative flex flex-col justify-between p-6">
                <div 
                  className="absolute inset-0 bg-cover bg-center blend-overlay opacity-30" 
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800')` }}
                />
                
                {/* Overlay top */}
                <div className="relative z-10 flex justify-between items-center text-white">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-brand-500 font-bold uppercase px-2 py-0.5 rounded tracking-widest text-white">
                      {currentSermon.category}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-wide mt-1 drop-shadow">
                      {currentSermon.title}
                    </h3>
                  </div>
                  <span className="text-xs text-neutral-400 font-mono tracking-wide">HD 1080p</span>
                </div>

                {/* Center play trigger orb */}
                <div className="relative z-10 self-center flex flex-col items-center space-y-3">
                  <button 
                    onClick={handlePlayToggle}
                    className="w-16 h-16 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover:scale-105"
                  >
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                  </button>
                  <span className="text-xs text-white/80 font-serif tracking-wider drop-shadow">
                    {isPlaying ? '말씀 재생 중...' : '클릭하여 은혜의 설교 듣기'}
                  </span>
                </div>

                {/* Progress controls overlay at bottom */}
                <div className="relative z-10 space-y-2 bg-gradient-to-t from-black/80 p-3 rounded-lg">
                  <div className="h-1 w-full bg-neutral-700 rounded-full overflow-hidden cursor-pointer">
                    <div 
                      className="h-full bg-accent-500 rounded-full transition-all duration-300"
                      style={{ width: `${isPlaying ? progress : 12}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <div className="flex items-center space-x-2">
                      <span>{isPlaying ? '04:12' : '00:00'}</span>
                      <span>/</span>
                      <span>35:12</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center"><Volume2 className="w-3.5 h-3.5 mr-1" /> 80%</span>
                      <span className="hover:text-white cursor-pointer" onClick={() => alert("설교 말씀 자막 자막 기능이 활성화되었습니다.")}>CC 한글</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. TABBED CONTENT UNDER PLAYER */}
            <div className="bg-white rounded-2xl border border-brand-100 p-6 shadow-sm space-y-6">
              <div className="flex border-b border-brand-100 pb-3 space-x-4 text-xs font-bold text-gray-400">
                <button 
                  onClick={() => setActiveTab('summary')}
                  className={`pb-3 border-b-2 transition-all cursor-pointer ${activeTab === 'summary' ? 'border-brand-500 text-brand-600' : 'border-transparent hover:text-brand-500'}`}
                >
                  요약 강론
                </button>
                <button 
                  onClick={() => setActiveTab('scripture')}
                  className={`pb-3 border-b-2 transition-all cursor-pointer ${activeTab === 'scripture' ? 'border-brand-500 text-brand-600' : 'border-transparent hover:text-brand-500'}`}
                >
                  선포 본문
                </button>
                <button 
                  onClick={() => setActiveTab('points')}
                  className={`pb-3 border-b-2 transition-all cursor-pointer ${activeTab === 'points' ? 'border-brand-500 text-brand-600' : 'border-transparent hover:text-brand-500'}`}
                >
                  핵심 은혜 짚기
                </button>
              </div>

              {/* Tab 1: Summary */}
              {activeTab === 'summary' && (
                <div className="space-y-4 font-serif leading-relaxed text-gray-600">
                  <p className="italic text-brand-600 font-semibold mb-2">"{currentSermon.series || '절기 및 특별 강단'}"</p>
                  <p>{currentSermon.summary}</p>
                  
                  <div className="pt-4 border-t border-brand-100 flex flex-wrap gap-4 justify-between items-center">
                    <span className="text-xs text-brand-500 font-semibold">설교일: {currentSermon.date} | 봉사자: {currentSermon.preacher}</span>
                    <button 
                      onClick={handleDownloadSummary}
                      disabled={downloaded}
                      className="px-4 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-600 text-xs font-semibold rounded-lg border border-brand-200"
                    >
                      {downloaded ? '다운로드 준비 중...' : '설교 요약본 다운로드'}
                    </button>
                  </div>
                </div>
              )}

              {/* Tab 2: Scripture */}
              {activeTab === 'scripture' && (
                <div className="p-4 bg-brand-50 border border-brand-200/50 rounded-xl space-y-3 font-serif italic text-gray-700 leading-relaxed text-center">
                  <h4 className="font-bold text-center text-brand-700 not-italic">{currentSermon.scripture}</h4>
                  <p className="text-sm">
                    "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라"
                  </p>
                  <p className="text-xs text-gray-400 font-normal">*(성경 선포 본문의 연동 묵상 구절입니다)</p>
                </div>
              )}

              {/* Tab 3: Points */}
              {activeTab === 'points' && (
                <div className="space-y-3 font-serif">
                  {currentSermon.points.map((p, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-brand-500 mt-1 flex-shrink-0" />
                      <p className="text-xs leading-relaxed">{p}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* List of Other Sermons in current category */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-brand-100 p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-accent-600 uppercase tracking-widest block font-serif">
              {selectedSeries ? `"${selectedSeries}" 리스트` : `${selectedCategory} 말씀 목록`}
            </h4>

            {filteredSermons.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-10">해당 키워드의 등록된 말씀 가이드가 없습니다.</p>
            ) : (
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {filteredSermons.map((s) => {
                  const isActive = currentSermon.id === s.id;
                  return (
                    <div 
                      key={s.id}
                      onClick={() => handleSermonSelect(s)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2
                        ${isActive 
                          ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold ring-1 ring-brand-500/10' 
                          : 'border-brand-200/60 bg-white hover:bg-brand-50/40'}`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] bg-brand-100 text-brand-600 font-bold px-2 py-0.5 rounded">
                          {s.category}
                        </span>
                        <span className="text-[10px] font-mono text-gray-400">{s.date}</span>
                      </div>
                      <h5 className="text-xs font-serif leading-snug">{s.title}</h5>
                      <p className="text-[10px] text-gray-400 truncate">{s.scripture} | {s.preacher}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
