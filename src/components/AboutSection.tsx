import React, { useState } from 'react';
import { 
  Building, User, MapPin, Clipboard, Check, Trophy, Heart, ArrowRight,
  BookOpen, Calendar, HelpCircle, Users, Mail, Phone, ExternalLink 
} from 'lucide-react';
import { WORSHIP_TIMES, CHURCH_VISION, PASTORS } from '../data';

interface AboutSectionProps {
  submenu: string;
}

export default function AboutSection({ submenu }: AboutSectionProps) {
  // Address copy state
  const [copied, setCopied] = useState(false);
  
  // Newcomer registration state
  const [newReg, setNewReg] = useState({
    name: '',
    phone: '',
    ageGroup: '청년층 (20~30대)',
    address: '',
    pastorCare: 'yes',
    note: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Address copy handler
  const handleCopyAddress = () => {
    navigator.clipboard.writeText("경기도 하남시 감일백로 123 (감일하남교회 비전빌딩 2-4층)");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Newcomer submit handler
  const handleNewcomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReg.name || !newReg.phone) {
      alert("성함과 연락처를 꼭 기입해 주세요.");
      return;
    }
    // Simulate API registration, save into local storage for dynamic persistence
    const existing = JSON.parse(localStorage.getItem('gamil_newcomers') || '[]');
    const record = {
      ...newReg,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString()
    };
    localStorage.setItem('gamil_newcomers', JSON.stringify([...existing, record]));
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setNewReg({
      name: '',
      phone: '',
      ageGroup: '청년층 (20~30대)',
      address: '',
      pastorCare: 'yes',
      note: ''
    });
  };

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Dynamic Header */}
      <div className="border-b border-brand-200/60 pb-5">
        <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">교회 안내</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
      </div>

      {/* SUBMENU 1: 교회 소개 */}
      {submenu === '교회 소개' && (
        <div className="space-y-8">
          <div className="relative rounded-2xl overflow-hidden bg-brand-700 text-white p-8 sm:p-12 shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&q=80&w=800')` }}
            />
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="text-xs font-bold text-accent-100 uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 inline-block">교회 핵심 이념</span>
              <p className="text-xl sm:text-2xl font-serif leading-relaxed text-accent-500 font-semibold">
                감일하남교회는 복음으로 사람을 살리고, 사랑으로 가정을 세우며, 말씀으로 다음세대를 양육하는 교회입니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-600 leading-relaxed">
            <div className="space-y-4">
              <h4 className="text-base font-bold text-brand-700 font-serif">함께 슬퍼하고, 함께 웃는 공동체</h4>
              <p>
                우리는 구경꾼들의 집단이 아닙니다. 예배라는 엄숙한 의식 뒤에 숨은 고단함과 아픔까지 예수 그리스도의 등대 아래 서로 흘려보내는 유기적 참 생명체입니다. 하나님을 예배하는 기쁨이 전 성도들의 뼛속에 스며, 일상 속 한 분 한 분이 천국 잔치의 주인공이 되도록 매주 전폭적으로 돕습니다.
              </p>
              <p>
                새 신도시인 감일 지구와 하남 원도심의 소중한 연합 고리를 형성하여 기독교 본연의 무조건적 희생과 봉사를 구체화합니다. 물질적 지원이 필요한 이웃을 말없이 끌어안고 함께 발을 맞추어 걷습니다.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-base font-bold text-brand-700 font-serif">성경이 증언하는 건강한 교회 모델</h4>
              <p>
                사도행전의 초대 예루살렘 교회처럼 예배의 열정은 하늘을 찌르며, 배움과 양육 앞에는 가장 정직한 자세로 무릎을 꿇고, 성도의 살림살이를 동등히 돌보는 소중한 시스템을 지켜갑니다. 지친 마음으로 발걸음을 돌린 낙심자들에게도 이곳은 영원한 구원의 도피성입니다.
              </p>
              <div className="p-4 bg-brand-50 border border-brand-200/50 rounded-xl">
                <span className="text-xs font-bold text-brand-600 block mb-1">교회 표어 암송</span>
                <span className="text-sm font-semibold text-gray-800 font-serif">
                  "예수 그리스도의 은혜와 그를 아는 지식에서 함께 자라가는 어린양들" (벧후 3:18)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU 2: 담임목사 인사말 */}
      {submenu === '담임목사 인사말' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Portrait Detail photo card */}
          <div className="md:col-span-4 bg-white border border-brand-100 p-3 rounded-2xl shadow-sm text-center">
            <img 
              src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=400" 
              alt="Pastor 이강산" 
              className="w-full h-80 object-cover rounded-xl mb-4 shadow-inner" 
            />
            <h4 className="text-lg font-bold text-gray-800 font-serif">이 강 산 담임목사</h4>
            <span className="text-xs text-brand-500 block font-medium">하나님을 사랑하고 양을 위해 우는 목자</span>
            
            <div className="mt-4 pt-4 border-t border-brand-100 text-left space-y-2 text-xs text-gray-500">
              <div className="flex justify-between"><span>학력</span><span className="font-semibold text-gray-700">총신대학 신학대학원 (M.Div)</span></div>
              <div className="flex justify-between"><span>이력</span><span className="font-semibold text-gray-700">해외선교연구소 협력 및 사목</span></div>
            </div>
          </div>

          {/* Sincere Greeting Text */}
          <div className="md:col-span-8 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-brand-700 font-serif leading-snug">
              사랑하는 여러분,<br />
              감일하남교회 홈페이지를 방문해 주셔서 진심으로 환영합니다.
            </h3>

            <div className="space-y-4 text-sm text-gray-600 leading-relaxed font-serif">
              <p>
                감일하남교회는 <span className="text-brand-600 font-bold font-sans">“하나님을 기쁘시게, 사람을 행복하게 하는 건강한 교회”</span>라는 명확하고 따스한 비전을 품고 세워진 교회입니다.
              </p>
              <p>
                참된 교회는 수억 원짜리 화려한 장식물이 세련되게 모여진 무생물 콘크리트 빌딩이 아닙니다. 예수 그리스도의 거룩한 보혈과 대가 없는 사랑으로 부름받은 성도 한 영혼 일상의 연동체가 곧 참 성전입니다. 그렇기에 우리 교회는 한 영혼의 아픔을 보물처럼 다루고, 깨어지는 상처 많은 가정을 가만히 붙잡아주며, 다음세대가 주님 안에서 무한한 영적 우주의 꿈을 마음껏 꾸도록 돕는 인큐베이터가 되기를 자청합니다.
              </p>
              <p>
                처음 교회를 방문하여 문을 두드리시는 외지인분들도 원래 있던 형제 자매처럼 머물러 피로를 이길 수 있으며, 마음속 오랜 갈급을 풀지 못한 기독인들에게는 맑은 샘물 같은 주님의 말씀과 동행 만남을 아낌없이 베풉니다.
              </p>
              <p className="font-bold text-brand-700 pt-2 block">
                감일하남교회에서 하나님을 만나는 희락, 성도를 연대하는 복, 삶이 찬양처럼 고쳐져 함께 무럭무럭 자라가는 신앙 은혜를 만끽하십시오.
              </p>
            </div>

            <div className="pt-4 border-t border-brand-200/50 text-right">
              <span className="text-xs text-gray-400 block mb-1">감일하남교회 성도 일동과 함께</span>
              <span className="text-base font-bold text-brand-600 font-serif">담임목사 이 강 산 드림</span>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU 3: 교회 비전과 슬로건 */}
      {submenu === '교회 비전과 슬로건' && (
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-brand-700 font-serif">하나님 나라의 모형을 땅끝까지 수호합니다</h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              교회의 모든 커리큘럼과 사역 방향은 직원의 명예가 아니라, 하나님을 영화롭게 하고 사람들의 실질적 전인 구원을 활성화하는 데 집중됩니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CHURCH_VISION.slogans.map((vision, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-brand-100 shadow-sm hover:shadow-md transition-all duration-150 flex space-x-4"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-brand-700 font-serif">{vision.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{vision.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMENU 4: 예배 안내 */}
      {submenu === '예배 안내' && (
        <div className="space-y-8">
          <div className="bg-brand-50 rounded-2xl p-6 border border-brand-200/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-base font-bold text-brand-700 font-serif mb-1">모든 예배의 회복과 기쁨</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                몸과 마음이 무너져 평온을 찾으시나요? 문은 주일 및 평일 내내 환해져 당신의 무릎 꿇기를 응원합니다.
              </p>
            </div>
            <button 
              onClick={handleCopyAddress}
              className="text-xs bg-white text-brand-600 border border-brand-200 px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-brand-50 transition-colors"
            >
              내비게이션 주소 복사하기
            </button>
          </div>

          {/* Interactive Worship timetable list with dynamic visual design */}
          <div className="bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-brand-500 text-white p-4 text-xs font-bold font-serif uppercase tracking-wider text-center md:text-left">
              <span className="md:col-span-3 text-left">예배/집회 명칭</span>
              <span className="md:col-span-3">대상 성도</span>
              <span className="md:col-span-3">정기 시간</span>
              <span className="md:col-span-3">예배 성전 장소</span>
            </div>
            
            <div className="divide-y divide-brand-100">
              {WORSHIP_TIMES.map((w, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2 p-4 text-xs text-gray-600 hover:bg-brand-50/50 transition-colors text-center md:text-left">
                  <span className="md:col-span-3 font-bold text-brand-700 text-sm">{w.name}</span>
                  <span className="md:col-span-3 flex items-center justify-center md:justify-start text-gray-500">{w.target}</span>
                  <span className="md:col-span-3 font-mono font-bold text-brand-600 flex items-center justify-center">{w.time}</span>
                  <span className="md:col-span-3 flex items-center justify-center md:justify-start">
                    <span className="px-2 py-1 rounded bg-brand-100/70 text-brand-700 font-semibold">{w.location}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU 5: 섬기는 사람들 */}
      {submenu === '섬기는 사람들' && (
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="text-xl font-bold text-brand-700 font-serif">함께 동행하며 양을 지키는 섬김이들을 소개합니다</h3>
            <p className="text-xs text-gray-400">교회 사역자들은 언제나 열려있으며 성도들의 고민 상담 및 심방 전화를 기쁘게 받습니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PASTORS.map((p, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs block text-accent-100 font-semibold uppercase">{p.title}</span>
                    <span className="text-lg font-bold block">{p.name} 목사</span>
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <p className="text-xs text-gray-500 leading-relaxed font-serif italic">
                    "{p.comment}"
                  </p>
                  <button 
                    onClick={() => alert(`${p.name} 님께 심방 요망 알림이 발송되었습니다. 등록된 번호로 곧 개별 연결해 드릴게요.`)}
                    className="w-full py-2 bg-brand-50 hover:bg-brand-100/80 text-brand-600 font-bold text-[11px] rounded-lg transition-colors border border-brand-200/50"
                  >
                    일대일 심방상담 청원하기
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMENU 6: 오시는 길 */}
      {submenu === '오시는 길' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Directions / map info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-brand-100 shadow-sm space-y-4">
              <span className="text-xs text-accent-600 font-bold uppercase tracking-wider block">ADDRESS</span>
              <h4 className="text-base font-bold text-brand-750">감일백로 신성전 빌딩</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                경기도 하남시 감일백로 123 (감일하남교회 비전빌딩 2-4층)
              </p>
              
              <button 
                onClick={handleCopyAddress}
                className="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5" />
                    <span>복사완료! 내비에 붙여넣으세요</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-4 h-4 mr-1.5" />
                    <span>주소 클립보드 복사하기</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-brand-100 shadow-sm space-y-4">
              <span className="text-xs text-accent-600 font-bold uppercase tracking-wider block">교통수단 및 오시는 길</span>
              
              <div className="space-y-3 text-xs leading-relaxed text-gray-500">
                <div>
                  <span className="font-bold text-gray-800 block">🚇 지하철 안내</span>
                  <p>5호선 마천역 1번 출구에서 순환 버스 35번 탑승 후 하남감일제1고교 앞 하차, 도보 3분</p>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">🚌 버스 안내</span>
                  <p>일반 버스: 31번, 33번, 38번 탑승 후 "감일하남교회 웰타운" 정거장 하차</p>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">🚗 승용차 주차 가이드</span>
                  <p>교회 지하 1~2층 전용 주차장 구비 (무료 이용, 예배 참석 차량용 주차 스티커 로비 배부)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Beautiful interactive CSS/HTML map with markers */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-brand-100 p-4 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-accent-600 uppercase tracking-wider block font-serif">Simulated Interactive Map (하남 감일지구 성전 중심)</h4>
            
            {/* Styled vector landscape representing the map */}
            <div className="relative h-96 w-full bg-slate-100 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center">
              
              {/* Map grid decoration */}
              <div className="absolute inset-0" style={{ 
                backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
                backgroundSize: '20px 20px' 
              }} />

              {/* Subway tracks & roads decor */}
              <div className="absolute top-1/4 left-0 right-0 h-4 bg-orange-100/80 -rotate-6 border-y border-orange-200" />
              <div className="absolute top-1/2 left-0 right-0 h-8 bg-amber-100/50 rotate-3 border-y border-amber-200" />
              <div className="absolute left-1/3 top-0 bottom-0 w-6 bg-slate-200 -rotate-12" />

              {/* Nearby landmark indicators */}
              <div className="absolute top-8 left-12 p-2 bg-white rounded shadow-sm border border-slate-300 text-[10px] text-gray-500 font-bold">
                🏢 감일중학교
              </div>
              <div className="absolute bottom-12 right-12 p-2 bg-white rounded shadow-sm border border-slate-300 text-[10px] text-gray-500 font-bold">
                🏡 감일 스윗시티 아파트 후문
              </div>
              <div className="absolute top-1/3 right-8 p-2 bg-white rounded shadow-sm border border-slate-300 text-[10px] text-gray-500 font-bold">
                🚇 5호선 마천역 방향 (차량 5분)
              </div>
              <div className="absolute bottom-8 left-16 p-2 bg-white rounded shadow-sm border border-slate-300 text-[10px] text-gray-500 font-bold">
                🌳 감일문화역사공원
              </div>

              {/* CHURCH MARKER */}
              <div className="absolute top-[48%] left-[46%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="relative flex h-3 w-3 mb-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-600"></span>
                </div>
                
                {/* Information window */}
                <div className="bg-brand-600 text-white rounded-xl py-2 px-3 shadow-xl border border-brand-500 text-xs font-bold text-center space-y-1 min-w-[150px]">
                  <div className="flex items-center justify-center space-x-1">
                    <span className="text-[10px] text-accent-100">⛪</span>
                    <span>감일하남교회</span>
                  </div>
                  <span className="text-[9px] text-brand-100 font-normal">비전빌딩 2~4층</span>
                </div>
              </div>

              {/* Map tool controls */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 shadow text-[10px] text-gray-500">
                <span>📍 서울 위례/하남 교차대로 인접</span>
                <span>줌 가능(+ / -)</span>
              </div>
            </div>

            <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl text-xs text-gray-500">
              <span>내비게이션 어플 검색어: <strong className="text-brand-700">"감일하남교회"</strong></span>
              <span className="text-brand-500 font-bold">카카오맵/티맵/네이버 지원</span>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU 7: 새가족 안내 */}
      {submenu === '새가족 안내' && (
        <div className="space-y-12">
          
          {/* Welcome intro */}
          <div className="bg-brand-50 rounded-2xl p-6 sm:p-8 border border-brand-200/50 flex flex-col lg:flex-row gap-6 items-center">
            <div className="rounded-full bg-white p-4 flex-shrink-0 text-brand-500 shadow-md">
              <Trophy className="w-10 h-10 text-accent-500" />
            </div>
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="text-lg font-bold text-brand-700 font-serif">함께 걸어가는 든든한 등받이</h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
                저희 교회는 당장의 교인 불리기가 목적이 아닙니다. 처음 오신 한 분 한 분이 신앙 안에서 참 치유를 맛보고 마음 편히 뿌리를 내려 성숙의 도정에 오를 때까지 온유한 손길로 함께 동행합니다.
              </p>
            </div>
          </div>

          {/* Stepped Process layout */}
          <div className="space-y-6">
            <h4 className="text-base font-bold text-brand-700 font-serif text-center mb-4">새가족 주일만남 4단계 과정</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '1주차', title: '환영 마당', desc: '예배 안내 위원들의 에스코트 아래 새가족실에서 가벼운 다과를 나누며, 담임 목사님과 첫 상냥한 통교를 행합니다.' },
                { step: '2주차', title: '구원 기초', desc: '인간의 구속과 하나님 사랑의 중심 맥락인 보석 같은 예수의 보혈, 십자가 언약 가치를 핵심 정리합니다.' },
                { step: '3주차', title: '교회 적응', desc: '우리 교회에서 섬기는 부서, 사역 시스템, 순장 및 구역 목장 시스템 등을 찬찬히 해부하여 드립니다.' },
                { step: '4주차', title: '수료 파티', desc: '성도들의 격렬한 수료 축하 박수 속에 목장 배정이 되며 기념 텀블러와 꽃다발이 수여됩니다.' }
              ].map((s, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-xl p-5 border border-brand-100 shadow-sm relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 px-2.5 py-1 bg-accent-500 text-white font-bold text-[9px] rounded-bl-lg">
                    {s.step}
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-bold text-brand-700 text-sm mt-1">{s.title}</h5>
                    <p className="text-[11px] text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Registration Form */}
          <div className="bg-white rounded-2xl border border-brand-200 p-6 sm:p-8 shadow-sm max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-1">
              <span className="text-[10px] font-bold text-accent-600 block">ONLINE WELCOME</span>
              <h4 className="text-lg font-bold text-brand-700 font-serif">인터넷 새가족 방문 등록 신청서</h4>
              <p className="text-[11px] text-gray-400">교회 주일에 방문하기 전 미리 등록하시면, 안내 위원이 예배실 입구에서 따뜻하게 에스코트해 드립니다.</p>
            </div>

            {isSubmitted ? (
              <div className="bg-brand-50 border border-brand-200 rounded-xl p-6 text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 bg-brand-500 text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold">
                  ✓
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-brand-700">새가족 방문 신청 완료!</h5>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto">
                    {newReg.name} 성도님, 감일하남교회 방문 신청이 정상 등록되었습니다! 다음 주일 예배 전 안내 사역 전도사가 개별 연락을 취하여 친절을 보태겠습니다.
                  </p>
                </div>
                <button 
                  onClick={handleResetForm}
                  className="text-xs text-brand-500 font-bold hover:underline"
                >
                  새로 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleNewcomerSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">성함 (실명) *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="홍길동"
                      value={newReg.name} 
                      onChange={(e) => setNewReg({...newReg, name: e.target.value})}
                      className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">연락처 *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="010-1234-5678"
                      value={newReg.phone} 
                      onChange={(e) => setNewReg({...newReg, phone: e.target.value})}
                      className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">연령대 분류</label>
                    <select 
                      value={newReg.ageGroup} 
                      onChange={(e) => setNewReg({...newReg, ageGroup: e.target.value})}
                      className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none bg-white font-sans"
                    >
                      <option>청소년 (10대)</option>
                      <option>청년층 (20~30대)</option>
                      <option>장년층 (40~50대)</option>
                      <option>실버 장년 (60대 이상)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700 block">담임목사 일대일 다과 심방 희망여부</label>
                    <div className="flex space-x-4 pt-2.5">
                      <label className="flex items-center space-x-1 cursor-pointer">
                        <input 
                          type="radio" 
                          name="pastorCare" 
                          checked={newReg.pastorCare === 'yes'} 
                          onChange={() => setNewReg({...newReg, pastorCare: 'yes'})} 
                        />
                        <span>예, 희망합니다</span>
                      </label>
                      <label className="flex items-center space-x-1 cursor-pointer">
                        <input 
                          type="radio" 
                          name="pastorCare" 
                          checked={newReg.pastorCare === 'no'} 
                          onChange={() => setNewReg({...newReg, pastorCare: 'no'})} 
                        />
                        <span>부담되어 추후 결정</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">현재 거주지 주소</label>
                  <input 
                    type="text" 
                    placeholder="하남시 감일동..."
                    value={newReg.address} 
                    onChange={(e) => setNewReg({...newReg, address: e.target.value})}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none bg-brand-50/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">목회자에게 하고 싶은 정성을 담은 첫 마디 / 기도제목</label>
                  <textarea 
                    rows={3}
                    placeholder="첫 방문 소감 또는 안내를 받기 원하시는 요구사항을 적어주세요."
                    value={newReg.note} 
                    onChange={(e) => setNewReg({...newReg, note: e.target.value})}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none bg-brand-50/20"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  미리 방문 예치 신청하기
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
