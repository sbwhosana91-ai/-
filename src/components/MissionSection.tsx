import React, { useState } from 'react';
import { 
  Globe, Heart, MapPin, Search, Feather, Plus, Check,
  MessageSquare, Users, Sparkles, Send, Award, HelpCircle
} from 'lucide-react';
import { MISSION_REGIONS, INITIAL_PRAYERS, PrayerPost } from '../data';

interface MissionSectionProps {
  submenu: string;
}

export default function MissionSection({ submenu }: MissionSectionProps) {
  // Interactive prayer states
  const [prayers, setPrayers] = useState<PrayerPost[]>(() => {
    const saved = localStorage.getItem('gamil_prayers');
    return saved ? JSON.parse(saved) : INITIAL_PRAYERS;
  });

  // Prayer Request Form
  const [prayerTitle, setPrayerTitle] = useState('');
  const [prayerAuthor, setPrayerAuthor] = useState('');
  const [prayerContent, setPrayerContent] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Region support cards toggle
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>('miss-1');

  // Submit prayer handler
  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerTitle || !prayerAuthor || !prayerContent) {
      alert("기도 제목과 작성 성함, 기도 내용을 상세히 고입해 주세요.");
      return;
    }

    const newPrayer: PrayerPost = {
      id: `prayer-${Date.now()}`,
      title: prayerTitle,
      author: prayerAuthor,
      content: prayerContent,
      date: new Date().toLocaleDateString(),
      amenCount: 1
    };

    const updated = [newPrayer, ...prayers];
    setPrayers(updated);
    localStorage.setItem('gamil_prayers', JSON.stringify(updated));

    // Reset Form
    setPrayerTitle('');
    setPrayerAuthor('');
    setPrayerContent('');
    setIsSubmitSuccess(true);
    setTimeout(() => setIsSubmitSuccess(false), 3000);

    triggerToast("🙏 소중한 중보기도 제목이 명단에 수록되었습니다. 함께 기도합시다!");
  };

  // Amen handling (interactive click)
  const handleAmenCounter = (id: string, author: string) => {
    const updated = prayers.map(p => {
      if (p.id === id) {
        return { ...p, amenCount: p.amenCount + 1 };
      }
      return p;
    });
    setPrayers(updated);
    localStorage.setItem('gamil_prayers', JSON.stringify(updated));

    triggerToast(`🙏 ${author}님의 기도에 함께 '아멘'으로 마음을 보탰습니다.`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-12 animate-fade-in text-sm relative">
      
      {/* Toast Notification for Interactive boards */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-brand-700 text-white font-sans font-semibold text-xs py-3 px-5 rounded-full shadow-2xl flex items-center space-x-2 border border-accent-500 animate-slide-up">
          <span className="text-sm">✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Dynamic Header */}
      <div className="border-b border-brand-200/60 pb-5">
        <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">선교 / 전도</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
      </div>

      {/* SUBMENU: 선교 비전 */}
      {submenu === '선교 비전' && (
        <div className="space-y-10">
          <div className="relative rounded-2xl overflow-hidden bg-brand-700 text-white p-8 sm:p-12 shadow-md">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=800')` }}
            />
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="text-xs font-bold text-accent-100 uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 inline-block">보냄받은 공동체</span>
              <p className="text-xl sm:text-2xl font-serif leading-relaxed text-accent-500 font-semibold">
                "교회는 우리끼리만 위로를 채워주는 정적인 온실이 아니라, 세상이라는 풍파 깊은 개척지로 쉬지 않고 구속을 흘려보내는 전진 기지입니다."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {[
              { title: '지역을 품는 사목', desc: '감일하남 지구 구제, 소외 청소년 급식 조달 및 겨울철 긴급 난방 교부 봉사' },
              { title: '농촌과 미자립 협력', desc: '강릉, 양양 등 낙후된 동해 가좌 어촌 교우들과 손잡아 여름 봉사 포럼 연합' },
              { title: '열방에 보급 컴퓨터', desc: '인도네시아 롬복 컴퓨터 보급 교실 세우기 및 천사 장학금 전송 사역' }
            ].map((v, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-brand-100 shadow-sm space-y-3">
                <Globe className="w-8 h-8 text-brand-500" />
                <h4 className="text-sm font-bold text-brand-700 font-serif">{v.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMENUS: 국내선교, 해외선교 */}
      {(submenu === '국내선교' || submenu === '해외선교') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Region Cards Grid */}
          <div className="lg:col-span-6 space-y-4">
            <h4 className="text-xs font-bold text-accent-600 uppercase tracking-widest font-serif">연합 선교지 명세</h4>
            
            <div className="space-y-3">
              {MISSION_REGIONS
                .filter(reg => submenu === '국내선교' ? reg.type === '국내' : reg.type === '해외')
                .map((reg) => {
                  const isActive = selectedRegionId === reg.id;
                  return (
                    <div 
                      key={reg.id}
                      onClick={() => setSelectedRegionId(reg.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2
                        ${isActive 
                          ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500/10' 
                          : 'border-brand-200 bg-white hover:bg-brand-50/40'}`}
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-brand-700 block">{reg.nationOrCity}</span>
                        <span className="text-[10px] bg-accent-100 text-accent-600 px-2 py-0.5 rounded font-bold font-mono">
                          {reg.type} 협력
                        </span>
                      </div>
                      <h5 className="text-xs font-serif text-gray-800">{reg.title}</h5>
                      <span className="text-[10px] text-gray-400 block">목자 선교사: {reg.missionary || '기관 기탁'}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Right Region Detail & Prayer Targets */}
          <div className="lg:col-span-6">
            {selectedRegionId ? (
              (() => {
                const reg = MISSION_REGIONS.find(r => r.id === selectedRegionId);
                if (!reg) return null;
                return (
                  <div className="bg-white border border-brand-100 rounded-2xl p-6 shadow-sm space-y-6">
                    <div className="border-b border-brand-100 pb-3">
                      <span className="text-[10px] text-gray-400 block font-mono">Mission Detail Targets</span>
                      <h4 className="text-base font-bold text-brand-700 font-serif">{reg.nationOrCity} - {reg.title}</h4>
                    </div>

                    <div className="space-y-3.5 text-xs text-gray-500 leading-relaxed font-sans">
                      <div>
                        <strong className="text-gray-800 block">선교 추진 목적</strong>
                        <p>{reg.target}</p>
                      </div>
                      <div>
                        <strong className="text-gray-800 block">추진 상태</strong>
                        <p className="font-semibold text-brand-600">{reg.status}</p>
                      </div>
                      
                      <div className="p-4 bg-brand-50 rounded-xl space-y-3 border border-brand-200/50">
                        <span className="font-bold text-brand-700 text-xs block">공동 선교 기도 요청 마당</span>
                        <div className="space-y-2.5">
                          {reg.prayerPoints.map((pt, i) => (
                            <div key={i} className="flex items-start space-x-2 text-[11px] text-gray-600 leading-relaxed">
                              <span className="text-brand-500 font-bold mt-0.5">✔</span>
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button 
                        onClick={() => alert(`[${reg.nationOrCity}] 선교 파견 및 후원 관련 문의가 정상 제출되었습니다.`)}
                        className="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow transition-colors"
                      >
                        선교 지정 정성 기부 및 물품 문의
                      </button>
                    </div>
                  </div>
                );
              })()
            ) : (
              <p className="text-xs text-gray-400 text-center py-10 bg-white rounded-xl border border-brand-100">선교지를 골라 상세 내용을 열어주세요.</p>
            )}
          </div>

        </div>
      )}

      {/* SUBMENU: 지역 전도 */}
      {submenu === '지역 전도' && (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl border border-brand-100 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-brand-700 font-serif">매주 거리에 흐르는 향기로운 복음의 발걸음</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-sans">
              감일동 빌라 단지 로터리, 하남 덕풍동 등지에서 성도들이 매주 화요일과 목요일 따뜻한 수제 뻥튀기와 보리차 생수를 매개로 삶의 무게를 지탱하는 주민들과 눈을 맞추며 가벼운 동료애를 배송합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl border border-brand-200 bg-brand-50/40 space-y-2">
              <span className="font-bold text-brand-700 text-xs block">지역 주민 초청 주말 문화 마당</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                매분기 마지막주 토요일 오후 2시 야외 마당에서 어린이 역사 인형극, 부부 행복 가든 아케이드 요령 등을 제공하여 교회가 모두의 놀터가 되도록 문턱을 내리고 전개합니다.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-brand-200 bg-brand-50/40 space-y-2">
              <span className="font-bold text-brand-700 text-xs block">주중 무료 전도 배움 스쿨</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                말주변이 없거나 낯가림이 심한가요? 일상의 대화 속에서 자연스레 영적 허전함을 찾아 복음을 부담 없이 위성 전송하는 노하우(관계 전도 모델)를 4주 완수 코스로 전수합니다.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU: 선교 소식 */}
      {submenu === '선교 소식' && (
        <div className="space-y-6">
          {[
            { title: '필리핀 톤도 지부 천사 유치원 설립 후 1년의 기적', text: '위생이 열악하고 쓰레기가 나뒹구는 톤도 마을에 우리 성도들이 보내준 피땀 어린 헌금으로 세워진 어린이 자치 유치원이 무사 개교 1주년을 수해하였습니다. 글을 읽지 못하던 60명의 현지 아이들이 이제 성경 가락을 찬송하고 매주 양질의 야채 영양 급식을 무상 탈수하는 기적의 통로가 되었습니다. 선교지의 김수영 선교사 지부에서 감사 서신을 올립니다.', date: '2026-06-03' },
            { title: '롬복 섬 컴퓨터 교실 성전 벽체 기둥 완공 속보', text: '인도네시아 롬복 섬 직업 훈련 컴퓨터 아카데미가 마침내 지붕 및 외골격 벽창 작업을 무사 결착 완료하였습니다. 금방 비가 새던 흙벽에서 안전한 콘크리트 전열선 내포 빌딩으로 거듭났습니다. 가좌 성도님들의 찬조 덕분에 여름 단기 파견 때 시동용 컴퓨터 장비 15대를 무사 적재해 발송 가능함을 상서합니다.', date: '2026-05-24' }
          ].map((sc, i) => (
            <div key={i} className="bg-white border border-brand-100 rounded-xl p-6 shadow-sm space-y-3">
              <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                <span>지상 선교 편지</span>
                <span>{sc.date}</span>
              </div>
              <h4 className="text-sm font-bold text-brand-750 font-serif leading-snug">{sc.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">{sc.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* SUBMENU: 함께 기도해주세요 (INTERACTIVE PRAYER BOARD SYSTEM) */}
      {submenu === '함께 기도해주세요' && (
        <div className="space-y-10">
          
          <div className="bg-brand-50 rounded-2xl p-6 border border-brand-200/50 flex flex-col md:flex-row gap-6 items-center">
            <Feather className="w-10 h-10 text-accent-500 flex-shrink-0" />
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-base font-bold text-brand-700 font-serif">보이지 않는 영적 전선의 뜨거운 중보기도대</h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xl">
                성도가 홀로 한숨을 내쉴 때, 기도는 그 자리를 가동합니다. 아래 본문에 당신의 가슴 조이는 눈물의 기도 제목을 올리시거나, 다른 형제 자매들의 마음에 <strong className="text-accent-600">"아멘"</strong> 클릭으로 따뜻한 하늘의 위로를 채워주십시오.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Input prayer form */}
            <div className="lg:col-span-5 bg-white border border-brand-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="text-center">
                <span className="text-[9px] bg-accent-100 text-accent-600 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider font-serif">PRAYER FORM</span>
                <h4 className="text-base font-bold text-brand-700 font-serif mt-1">중보기도 사역 청원 신청함</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">내용은 홈페이지 중보 명단에 실명 혹은 익명으로 등록 수록됩니다.</p>
              </div>

              {isSubmitSuccess && (
                <div className="p-4 bg-brand-50 border border-brand-100 text-center text-xs font-semibold text-brand-700 rounded-xl animate-fade-in">
                  ✨ 기도가 정상 제출되었습니다! 제자 공동체가 매주 월요일 밤 함께 기도해 드립니다 ^_^
                </div>
              )}

              <form onSubmit={handlePrayerSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">기도 제목 한 줄 요약 *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="예: 어머님의 쾌유를 비축해 주세요..."
                    value={prayerTitle}
                    onChange={(e) => setPrayerTitle(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">기도자 본인 성함 *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="예: 박서현 (또는 '익명 성도')"
                    value={prayerAuthor}
                    onChange={(e) => setPrayerAuthor(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">상세한 기도 내용 및 호소 *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="사안에 얽힌 사정을 자유롭고 진솔하게 나열해 주세요."
                    value={prayerContent}
                    onChange={(e) => setPrayerContent(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20 text-xs"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>중보기도판에 등재 제출</span>
                </button>
              </form>
            </div>

            {/* Right: Prayers list with Amen counters */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-xs font-bold text-accent-600 uppercase tracking-widest font-serif block">성도 중보기도 제단 한마당</h4>
              
              <div className="space-y-4.5 max-h-[580px] overflow-y-auto pr-1">
                {prayers.map((pr) => (
                  <div 
                    key={pr.id}
                    className="bg-white border border-brand-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h5 className="font-bold text-brand-700 text-sm font-serif leading-snug">{pr.title}</h5>
                        <span className="text-[10px] text-gray-400 font-mono">{pr.date}</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans">{pr.content}</p>
                    </div>

                    <div className="pt-3.5 border-t border-brand-100/50 flex justify-between items-center text-xs">
                      <span className="text-gray-400">기도 청원인: <strong className="text-gray-700 font-semibold">{pr.author}</strong></span>
                      
                      <button 
                        onClick={() => handleAmenCounter(pr.id, pr.author)}
                        className="flex items-center space-x-1.5 py-1 px-3 bg-accent-50 hover:bg-accent-100 text-accent-600 font-bold border border-accent-200.5 rounded-full transition-transform active:scale-95 cursor-pointer shadow-sm"
                      >
                        <span className="text-sm">🙏</span>
                        <span>아멘 {pr.amenCount}명</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
