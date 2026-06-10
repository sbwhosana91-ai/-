import React from 'react';
import { Church, Compass, Phone, Mail, HelpCircle, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-700 text-brand-100 border-t border-brand-600 pt-16 pb-12 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-brand-600/70 items-start">
          
          {/* Main church card */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-white text-brand-700 flex items-center justify-center font-bold">
                <Church className="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <span className="text-base font-extrabold tracking-tight text-white block">감일하남교회</span>
                <span className="text-[10px] text-accent-100 block font-serif tracking-widest uppercase">Gamil Hanam Church</span>
              </div>
            </div>
            
            <p className="text-xs text-brand-200 leading-relaxed max-w-sm">
              하나님을 기쁘시게, 사람을 행복하게 하는 건강한 감일하남교회는 예배의 기쁨과 가정 신앙의 무너진 계단을 회복하여 지역과 열방을 하나님의 미소로 연결하는 소망의 문입니다.
            </p>
          </div>

          {/* Quick contact nodes */}
          <div className="md:col-span-4 space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">성전 가이드라인</h4>
            
            <div className="space-y-2 text-brand-200">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                <span>경기도 하남시 감일백로 123 (감일하남교회 비전빌딩 2-4층)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-accent-500 flex-shrink-0" />
                <span>02-444-1004 (행정 사무처 상담실)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-accent-500 flex-shrink-0" />
                <span>sbwhosana91@gmail.com (담임목회실 서신함)</span>
              </div>
            </div>
          </div>

          {/* Worship target summary brief */}
          <div className="md:col-span-3 space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-serif">주일 공동 대예배 정보</h4>
            <p className="text-brand-200 leading-relaxed">
              * 주일 1부 대예배: 주일 오전 09:00 (본당 3층)<br />
              * 주일 2부 대예배: 주일 오전 11:00 (본당 3층)<br />
              * 금요 성령 대집회: 금요일 밤 08:30 (본당 3층)
            </p>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-300 gap-4">
          <span>&copy; {new Date().getFullYear()} 감일하남교회. All Rights Reserved. 사목등록번호: 214-88-23491</span>
          <div className="flex space-x-4">
            <a href="#logo-container" className="hover:text-white transition-colors" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>상단으로 이동</a>
            <span>|</span>
            <span className="text-accent-500 font-serif">하나님 나라의 기쁜 소식</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
