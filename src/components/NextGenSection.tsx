import React, { useState } from 'react';
import { 
  Compass, Flame, Users, Calendar, MapPin, Award, ArrowRight,
  Sparkles, Heart, HeartCrack, Camera, Plus, Check, MessageCircle
} from 'lucide-react';
import { DEPARTMENTS, DepartmentInfo } from '../data';

interface NextGenSectionProps {
  submenu: string;
}

export default function NextGenSection({ submenu }: NextGenSectionProps) {
  // Translate submenu selection to initial department selection
  const getDeptIndex = () => {
    if (submenu === '영유아부 / 유초등부') return 0;
    if (submenu === '청소년부') return 1;
    if (submenu === '청년부') return 2;
    return 0; // Default
  };

  const initialIdx = getDeptIndex();
  const [activeDept, setActiveDept] = useState<DepartmentInfo>(DEPARTMENTS[initialIdx]);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [joinedDeptList, setJoinedDeptList] = useState<string[]>([]);

  // Sync state if submenu changes
  React.useEffect(() => {
    const idx = getDeptIndex();
    setActiveDept(DEPARTMENTS[idx]);
  }, [submenu]);

  const handleJoinInquiry = (deptName: string) => {
    if (joinedDeptList.includes(deptName)) {
      alert("이미 상담 예약이 진행 중입니다. 곧 사역 심방 담당자가 통보 문자를 발송해 드립니다.");
      return;
    }
    const parentName = prompt("상담 신청 부모님 또는 성도님의 함자를 적어주세요:");
    if (!parentName) return;
    setJoinedDeptList([...joinedDeptList, deptName]);
    alert(`${parentName} 님, 감일하남교회 ${deptName} 가입 및 주일 신앙반 가동 상담이 실시간 예약되었습니다. 사역 부장 교사가 직접 배석 연락을 취하겠습니다.`);
  };

  return (
    <div className="space-y-12 animate-fade-in text-sm">
      
      {/* Dynamic Header */}
      <div className="border-b border-brand-200/60 pb-5">
        <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">다음세대</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
      </div>

      {/* SUBMENU: 주일학교 소개 */}
      {submenu === '주일학교 소개' && (
        <div className="space-y-10">
          <div className="relative rounded-2xl overflow-hidden bg-brand-700 text-white p-8 sm:p-12 shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1481824429379-07aa5e5b0739?auto=format&fit=crop&q=80&w=800')` }}
            />
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="text-xs font-bold text-accent-100 uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 inline-block font-sans">
                쉐마 기독 신조
              </span>
              <p className="text-xl sm:text-2xl font-serif leading-relaxed text-accent-500 font-semibold">
                "다음세대는 교회의 먼 미래가 아니라, 바로 오늘 살아 숨쉬는 오늘의 예배자이자 살아 움직이는 소중한 교회입니다."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-gray-500 leading-relaxed font-serif">
            <div className="space-y-4 font-sans">
              <h4 className="text-base font-bold text-brand-700 font-serif">말씀 중심, 사랑 공동체로서의 성장</h4>
              <p>
                세상이 제시하는 극단적 개인주의와 성적 제일주의의 그늘에서 자녀들의 자아존중감은 수시로 무너지고 상처를 입습니다. 감일하남교회 주일학교는 신앙이라는 단순 종교 강요에 앞서, 자식들의 아픔을 듣고 품어줄 교사들의 눈물겨운 일대일 교학 멘토링 관계를 성취합니다.
              </p>
              <p>
                매주 흥미진진한 바이블 아트 드로잉, 풋살 클래스, 악기 배우기 등의 소그룹 취미활동을 엮어 교회가 지루한 잔소리방이 아닌 주말에 가장 달려가고픈 쉼터임을 온몸으로 각인시켜 줍니다.
              </p>
            </div>
            
            <div className="bg-white border border-brand-100 rounded-2xl p-6 shadow-sm space-y-4 font-sans">
              <span className="text-xs font-bold text-accent-600 block uppercase font-serif">우리 주일학교의 3대 약속</span>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <span className="text-brand-500 text-sm font-bold mt-0.5">✝</span>
                  <div>
                    <strong className="text-gray-800 block text-xs">말씀으로 지능이 성숙하는 아이들</strong>
                    <span className="text-[11px] text-gray-400">매주 쉬운 성경 퀴즈 한마당과 매일 스티커 약속 챌린지 묵상 교육</span>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-brand-500 text-sm font-bold mt-0.5">✝</span>
                  <div>
                    <strong className="text-gray-800 block text-xs">예배로 당당히 구별되는 청소년</strong>
                    <span className="text-[11px] text-gray-400">캠퍼스 소그룹 자발적 찬양클럽 활성화와 마음 중심 회복 축제</span>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-brand-500 text-sm font-bold mt-0.5">✝</span>
                  <div>
                    <strong className="text-gray-800 block text-xs">사랑과 봉사를 결단하는 청년들</strong>
                    <span className="text-[11px] text-gray-400">국내 농어촌 미자립 소모임 보살핌 및 해외 컴퓨터 아카데미 컴퓨터 기증 선봉</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENUS: 부서 상세 카탈로그 (영유아/유초등부, 청소년부, 청년부) */}
      {(submenu === '영유아부 / 유초등부' || submenu === '청소년부' || submenu === '청년부') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Department Main visual detail card */}
          <div className="lg:col-span-8 bg-white border border-brand-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex justify-between items-start border-b border-brand-100 pb-4">
              <div>
                <span className="text-[10px] text-accent-600 font-bold uppercase tracking-widest block font-serif">DEPARTMENT DETAILS</span>
                <h3 className="text-xl font-bold text-brand-700 font-serif">{activeDept.name}</h3>
              </div>
              <span className="text-[11px] bg-brand-50 text-brand-600 border border-brand-200.5 px-3 py-1 rounded-full font-bold">
                방 개설: {activeDept.location}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-500">
              <div className="space-y-1">
                <span className="font-bold text-gray-800 block">교실 비전</span>
                <p className="leading-relaxed font-serif italic text-sm text-brand-600">"{activeDept.vision}"</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-gray-800 block">연도 교육 목표</span>
                <p className="leading-relaxed">{activeDept.goal}</p>
              </div>
            </div>

            {/* Timetable / Target brief panel */}
            <div className="bg-brand-50/50 p-4 rounded-xl flex flex-wrap gap-4 justify-between items-center text-xs border border-brand-100/50">
              <div>
                <span className="text-gray-400 block">예배 및 모임 연령</span>
                <span className="font-bold text-gray-800">{activeDept.target}</span>
              </div>
              <div>
                <span className="text-gray-400 block">주일 정기 예배 시간</span>
                <span className="font-bold text-brand-600">{activeDept.time}</span>
              </div>
              <button 
                onClick={() => handleJoinInquiry(activeDept.name)}
                className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                신앙상담 및 입반 등록조사
              </button>
            </div>

            {/* Department Active Activities */}
            <div className="space-y-3">
              <h4 className="text-base font-bold text-brand-750 font-serif">연중 주요 특별 교육 활동 리스트</h4>
              <div className="space-y-2">
                {activeDept.activities.map((act, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                    <span className="h-2 w-2 rounded-full bg-accent-500"></span>
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Department Teachers panel */}
          <div className="lg:col-span-4 bg-white border border-brand-100 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-accent-600 uppercase tracking-widest block font-serif">교육 담당 교사 및 사역진</h4>
            
            <div className="space-y-3">
              {activeDept.teachers.map((teach, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-brand-50/40 transition-colors">
                  <div>
                    <span className="font-bold text-gray-800 block text-xs">{teach.name}</span>
                    <span className="text-[10px] text-gray-400">{teach.role}</span>
                  </div>
                  <button 
                    onClick={() => alert(`${teach.name} 교사에게 심방 예약 전화 콜백 알림이 실시간 접수되었습니다.`)}
                    className="p-1 px-2.5 bg-brand-50 hover:bg-brand-100 text-[10px] text-brand-600 border border-brand-200.5 rounded font-bold"
                  >
                    일대일 무료 상담
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 bg-accent-50/60 rounded-xl border border-accent-100 text-[11px] text-gray-500 leading-relaxed font-serif">
              🛡️ **감일하남교회 주일교사 임명 지수**: 우리 교회 교사들은 범죄이력 조회 완비 및 아동 아웃리치 케어 연수 자격을 모두 엄격히 획득한 검증된 인격자들로만 배석됩니다. 안심하고 자녀들을 위탁해 주세요.
            </div>
          </div>

        </div>
      )}

      {/* SUBMENU: 다음세대 소식 */}
      {submenu === '다음세대 소식' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { tag: '여름성경학교', date: '2026-06-08', title: '영유아부 / 유초등부 여름 성경학교 보조 도구 기부 현황 소식', desc: '성도들의 열화와 같은 협찬으로 안전하고 무공해한 컬러 클레이 슬라임과 생수 80박스가 무사 수령 배석되었습니다. 이번 성경 학교를 통해 자녀들이 주님의 영광을 시각적으로 터치하며 깊이 사랑하는 마당으로 구성하겠음을 전합니다.', role: '유년 교육부서 스태프 정회원 일동' },
            { tag: '단기 아웃리치', date: '2026-06-04', title: '청년부 8월 인도네시아 롬복 컴퓨터 보급 사역자 발대 세미나 개시', desc: '다음주 토요일 오후 2시부터 청년 전용 전당 카페에서 롬복 현지 다문화 무슬림 커뮤니티 정합을 위한 정다운 인도네시아 기초 실생활 언어 및 보조 에티켓 연수 포럼이 개시됩니다. 컴퓨터 조립 및 기증 포장을 보조할 청년 자원봉사 성도들의 전폭적 입영을 요합합니다.', role: '이강산 담임목사 및 청년 자도자' }
          ].map((news, i) => (
            <div 
              key={i}
              className="bg-white border border-brand-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-accent-100 text-accent-600 px-2.5 py-0.5 rounded font-bold">{news.tag}</span>
                  <span className="text-[10px] text-gray-400 font-mono">{news.date}</span>
                </div>
                <h4 className="text-sm font-bold text-brand-700 leading-snug font-serif">{news.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">{news.desc}</p>
              </div>

              <div className="pt-4 border-t border-brand-100 mt-4 flex justify-between items-center text-[10px] text-gray-400">
                <span>필자: {news.role}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-500" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBMENU: 사진 앨범 */}
      {submenu === '사진 앨범' && (
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h4 className="text-sm font-bold text-brand-700 font-serif">주일학교 및 다음세대들의 즐거운 웃음 가득한 사진관</h4>
            <p className="text-xs text-gray-400">자녀의 사생활을 수호하고자 모자이크 처리 요청은 관리 사령실을 통해 즉시 가동됩니다.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="nextgen-gallery">
            {[
              { id: 'ng-1', title: '어린이 성경동화 컬러링 발표회', url: 'https://images.unsplash.com/photo-1481824429379-07aa5e5b0739?auto=format&fit=crop&q=80&w=400' },
              { id: 'ng-2', title: '청소년부 축구 피스 컵 주말 대회', url: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=400' },
              { id: 'ng-3', title: '청년부 찬양 페스티벌 & 바운스', url: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=400' },
              { id: 'ng-4', title: '소그룹 여름 가족 정다운 캠핑', url: 'https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&q=80&w=400' }
            ].map((pic) => (
              <div 
                key={pic.id}
                onClick={() => setLightboxImage(pic.url)}
                className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer aspect-video bg-neutral-100"
              >
                <img src={pic.url} alt={pic.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-2 text-center">
                  <span className="text-[10px] text-white font-bold">{pic.title}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Simulated Lightbox Dialog window */}
          {lightboxImage && (
            <div 
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden p-2 shadow-2xl relative">
                <img src={lightboxImage} alt="Fullscreen print" className="w-full max-h-[80vh] object-contain rounded-xl" />
                <div className="text-center py-2 text-xs font-bold text-gray-500">
                  클릭해서 닫기
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
