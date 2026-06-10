import React, { useState } from 'react';
import { 
  Award, BookOpen, Users, FileText, Search, Download, 
  Check, ArrowRight, Sparkles, Sprout, Heart, Star
} from 'lucide-react';
import { TRAINING_COURSES, TrainingCourse, RESOURCES, ResourceItem } from '../data';

interface TrainingSectionProps {
  submenu: string;
}

export default function TrainingSection({ submenu }: TrainingSectionProps) {
  // States
  const [selectedCourse, setSelectedCourse] = useState<TrainingCourse>(TRAINING_COURSES[0]);
  const [enrollName, setEnrollName] = useState('');
  const [enrollPhone, setEnrollPhone] = useState('');
  const [enrolledCourseList, setEnrolledCourseList] = useState<string[]>([]);
  
  // Resource download files list state (interactive download counter!)
  const [resourcesList, setResourcesList] = useState<ResourceItem[]>(RESOURCES);
  const [resourceSearch, setResourceSearch] = useState('');

  // Sync state if submenu matches courses
  React.useEffect(() => {
    let matched: TrainingCourse | undefined;
    if (submenu === '새가족반') matched = TRAINING_COURSES[0];
    if (submenu === '기초 신앙반') matched = TRAINING_COURSES[1];
    if (submenu === '제자훈련') matched = TRAINING_COURSES[2];
    if (submenu === '중직자 교육') matched = TRAINING_COURSES[3];
    
    if (matched) {
      setSelectedCourse(matched);
    }
  }, [submenu]);

  const handleEnrollCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollName || !enrollPhone) {
      alert("신청자 성명과 연락처를 입력해 주세요.");
      return;
    }
    const key = `${selectedCourse.id}-${enrollName}`;
    if (enrolledCourseList.includes(key)) {
      alert("이미 해당 교육 과정 등록 청원이 인입 유치되었습니다.");
      return;
    }
    setEnrolledCourseList([...enrolledCourseList, key]);
    alert(`할렐루야! ${enrollName} 성도님, 감일하남교회 양육처에 [${selectedCourse.name}] 수강 신청이 정상 접수되었습니다! 개강 전 오리엔테이션 요목 및 줌 계정(혹은 강의실) 안내 통보를 올리겠습니다.`);
    setEnrollName('');
    setEnrollPhone('');
  };

  const handleDownloadFile = (id: string, fileName: string) => {
    setResourcesList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, downloadCount: item.downloadCount + 1 };
      }
      return item;
    }));
    alert(`[${fileName}] 문서 자료가 로컬로 안전하게 다운로드 처리되었습니다. (다운로드수 누적!)`);
  };

  const filteredResources = resourcesList.filter(item => {
    const query = resourceSearch.toLowerCase();
    return item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
  });

  return (
    <div className="space-y-12 animate-fade-in text-sm">
      
      {/* Header Column */}
      <div className="border-b border-brand-200/60 pb-5">
        <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">양육 및 제자 교육</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
      </div>

      {/* SUBMENUS: 양육 및 각 교육 과정 상세 (새가족반, 기초 신앙반, 제자훈련, 중직자 교육) */}
      {(submenu === '새가족반' || submenu === '기초 신앙반' || submenu === '제자훈련' || submenu === '중직자 교육') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Course specification columns */}
          <div className="lg:col-span-7 bg-white border border-brand-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex justify-between items-start border-b border-brand-100 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] text-accent-600 font-bold tracking-wider block font-serif uppercase">
                  {selectedCourse.level} 양육 과정
                </span>
                <h3 className="text-lg font-bold text-brand-700 font-serif">{selectedCourse.name}</h3>
              </div>
              <span className="px-2.5 py-1 bg-brand-50 text-brand-600 border border-brand-100 rounded text-xs font-bold font-mono">
                {selectedCourse.period}
              </span>
            </div>

            <div className="space-y-3">
              <span className="font-bold text-gray-800 block text-xs">과정 핵심 목표</span>
              <p className="text-gray-500 leading-relaxed font-serif text-xs italic">
                "{selectedCourse.description}"
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-brand-650">
              <span className="font-bold text-gray-800 block mb-1">모집 대상층</span>
              <div className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500"></span>
                <span>{selectedCourse.target}</span>
              </div>
            </div>

            {/* Syllabus breakdown */}
            <div className="space-y-3 pt-2">
              <span className="font-bold text-gray-800 block text-xs">교육 커리큘럼 커리큘럼 상세 (주차별 요강)</span>
              <div className="divide-y divide-brand-100">
                {selectedCourse.syllabus.map((syl, i) => (
                  <div key={i} className="py-2.5 flex items-start space-x-2 text-xs text-gray-600">
                    <Check className="w-3.5 h-3.5 text-brand-500 mt-0.5 flex-shrink-0" />
                    <span>{syl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sub-registration Dynamic card */}
          <div className="lg:col-span-5 bg-white border border-brand-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="text-center space-y-1">
              <Sparkles className="w-7 h-7 text-accent-500 mx-auto" />
              <h4 className="text-base font-bold text-brand-700 font-serif">온라인 제자 교육 수강 상담 신청서</h4>
              <p className="text-[10px] text-gray-400 leading-normal">
                학부 교육원 입학 제도를 통해 신앙의 깊이를 끌어올릴 최고의 훈련반을 즉시 신청해 보세요.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-brand-50 border border-brand-100 text-xs text-brand-700">
              현재 선택강좌: <strong className="font-semibold underline">{selectedCourse.name} ({selectedCourse.level})</strong>
            </div>

            <form onSubmit={handleEnrollCourseSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">신청 성함 (실명) *</label>
                <input 
                  type="text" 
                  required
                  placeholder="예: 박하율"
                  value={enrollName} 
                  onChange={(e) => setEnrollName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">휴대전화 번호 *</label>
                <input 
                  type="tel" 
                  required
                  placeholder="010-0000-0000"
                  value={enrollPhone} 
                  onChange={(e) => setEnrollPhone(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">교우 및 목장 소속 (모를 시 비워둠)</label>
                <input 
                  type="text" 
                  placeholder="예: 감일 2목장" 
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none bg-brand-50/20"
                />
              </div>

              <div className="bg-orange-50/60 p-3 rounded-lg border border-orange-100 text-[10px] text-gray-400">
                ⚠️ **신청 가이드**: 제자 및 기초반 교육은 교재 배석 및 수강 일정 조율을 위해 신청 당일 저녁 담당 순장 교사가 사전 유선 안내 연락을 제공합니다.
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                상기 강좌 수강 희망신청
              </button>
            </form>
          </div>

        </div>
      )}

      {/* SUBMENU: 소그룹 / 목장 */}
      {submenu === '소그룹 / 목장' && (
        <div className="space-y-8">
          <div className="relative rounded-2xl overflow-hidden bg-brand-700 text-white p-8 shadow-sm">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800')` }}
            />
            <div className="relative z-10 max-w-xl space-y-3">
              <span className="text-xs font-bold text-accent-100 uppercase tracking-widest px-2.5 py-1 rounded bg-white/10 inline-block font-sans">목장(Cell) 사역</span>
              <h3 className="text-xl font-bold font-serif leading-relaxed text-accent-500">
                한 식탁에서 떡을 떼며 은혜를 나누는 세포 교회
              </h3>
              <p className="text-xs text-brand-100 leading-relaxed font-sans font-light">
                감일하남교회의 목장은 세상의 위로가 충돌하여 부딪칠 때, 각 가정과 일터의 상처를 가만히 메워주는 작은 평화 사랑방입니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: '은혜 목장 (장년 1교구)', target: '40대~50대 장년 부부 세대', desc: '자녀 양육 고민과 가정의 경제적 파도를 신실한 말씀과 격려로 극복하는 따스한 소통방.' },
              { title: '샬롬 실버 목장', target: '60대 이상 시니어 어르신 성도', desc: '인생의 지혜를 함께 묵상하며 성도들의 가정과 교회를 위해 끊임없이 기도 제단을 쌓는 제단.' },
              { title: '청년 디딤돌 셀', target: '20대~30대 대학생 및 미혼 직장인', desc: '고단한 취업 전선과 이성 교제 비전을 성경적 기독교 세계관 아래에서 토론하고 정합을 모색하는 방.' }
            ].map((ran, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 border border-brand-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-brand-50 text-brand-650 rounded text-xs font-bold">
                    <Users className="w-3.5 h-3.5" />
                    <span>{ran.title}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">{ran.desc}</p>
                </div>
                <div className="pt-4 border-t border-brand-100/50 mt-4 flex justify-between items-center text-[10px] text-gray-400">
                  <span>대상: {ran.target}</span>
                  <button 
                    onClick={() => alert(`[${ran.title}] 배정 요청 상담이 관리처에 정상 인입 유치되었습니다.`)}
                    className="text-brand-500 font-bold hover:underline"
                  >
                    목장 참여 문의
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMENU: 성경공부 자료실 */}
      {submenu === '성경공부 자료실' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border border-brand-100 shadow-sm">
            <h4 className="text-xs font-bold text-brand-700 uppercase tracking-widest font-serif">성도 복지 양육 학습 교재함</h4>
            <div className="relative">
              <input 
                type="text" 
                placeholder="자료 유형, 제목 검색..."
                value={resourceSearch}
                onChange={(e) => setResourceSearch(e.target.value)}
                className="pl-8 pr-4 py-1.5 rounded-full border border-brand-300 text-xs focus:ring-1 focus:ring-brand-500 w-60 bg-white"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-brand-500 text-white font-serif uppercase tracking-wider">
                  <th className="p-3.5 pl-6">구분</th>
                  <th className="p-3.5">문서 및 자료 명칭</th>
                  <th className="p-3.5">등록일</th>
                  <th className="p-3.5">파일 크기</th>
                  <th className="p-3.5">다운로드수</th>
                  <th className="p-3.5 pr-6 text-center">동작</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 text-gray-500">
                {filteredResources.map((item) => (
                  <tr key={item.id} className="hover:bg-brand-50/50 transition-colors">
                    <td className="p-3.5 pl-6">
                      <span className="px-2 py-0.5 bg-brand-50 text-brand-600 rounded font-bold text-[10px]">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-gray-800">{item.title}</td>
                    <td className="p-3.5 font-mono">{item.date}</td>
                    <td className="p-3.5 font-mono text-gray-450">{item.fileSize}</td>
                    <td className="p-3.5 font-mono font-bold text-brand-500">{item.downloadCount}회</td>
                    <td className="p-3.5 pr-6 text-center">
                      <button 
                        onClick={() => handleDownloadFile(item.id, item.title)}
                        className="p-1 px-3 bg-brand-50 hover:bg-brand-500 hover:text-white text-brand-600 rounded transition-all flex items-center justify-center mx-auto"
                      >
                        <Download className="w-3.5 h-3.5 mr-1" />
                        <span>확보</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
