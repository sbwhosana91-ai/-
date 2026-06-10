import React, { useState } from 'react';
import { 
  FileText, Calendar, Camera, BookOpen, Search, Download, 
  Check, ArrowRight, MessageSquare, Plus, Send, Award,
  HelpCircle, Sparkles, ChevronRight, User, Trash2
} from 'lucide-react';
import { 
  BULLETINS, EVENTS, GALLERY_ITEMS, INITIAL_FREE_BOARD, RESOURCES, 
  Bulletin, FreeBoardPost, ResourceItem 
} from '../data';

interface CommunitySectionProps {
  submenu: string;
}

interface BoardComment {
  id: string;
  postId: string;
  author: string;
  text: string;
  date: string;
}

export default function CommunitySection({ submenu }: CommunitySectionProps) {
  // FreeBoard states
  const [posts, setPosts] = useState<FreeBoardPost[]>(() => {
    const saved = localStorage.getItem('gamil_board_posts');
    return saved ? JSON.parse(saved) : INITIAL_FREE_BOARD;
  });
  
  const [comments, setComments] = useState<BoardComment[]>(() => {
    const saved = localStorage.getItem('gamil_board_comments');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'c-1', postId: 'p-1', author: '안용균 장로', text: '방문을 두려워하지 않고 믿음의 자리에 배석해주셔서 진심으로 가슴 깊이 환영합니다. 함께 기도로 돕겠습니다.', date: '2026-06-08' },
      { id: 'c-2', postId: 'p-2', author: '정해남 장로', text: '생수를 보급해 주시는 따스한 성도님의 배려 덕분에 뜨거운 뙤약볕도 이겨내며 주차 봉사를 이어갑니다. 감사합니다.', date: '2026-06-04' }
    ];
  });

  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [boardSearch, setBoardSearch] = useState('');
  
  // New Post Form
  const [isNewPostMode, setIsNewPostMode] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newContent, setNewContent] = useState('');

  // New Comment Form
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  // Bulletins state
  const [selectedBulletin, setSelectedBulletin] = useState<Bulletin>(BULLETINS[0]);

  // Gallery expansion
  const [galleryCategory, setGalleryCategory] = useState<'전체' | '예배' | '행사' | '다음세대' | '선교'>('전체');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Online Inquiry state
  const [inqName, setInqName] = useState('');
  const [inqCategory, setInqCategory] = useState('목회상담/심방');
  const [inqContent, setInqContent] = useState('');
  const [myInquiries, setMyInquiries] = useState<{name: string, category: string, content: string, date: string}[]>(() => {
    const saved = localStorage.getItem('gamil_my_inqs');
    return saved ? JSON.parse(saved) : [];
  });
  const [inqSuccess, setInqSuccess] = useState(false);

  // Administrative downloads
  const [rList, setRList] = useState<ResourceItem[]>(RESOURCES);
  const [rSearch, setRSearch] = useState('');

  // Add Post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newAuthor || !newContent) {
      alert("글 제목, 성명, 본문 내용을 작성해 주세요.");
      return;
    }
    const created: FreeBoardPost = {
      id: `post-${Date.now()}`,
      title: newTitle,
      author: newAuthor,
      content: newContent,
      date: new Date().toLocaleDateString(),
      views: 1
    };
    const updated = [created, ...posts];
    setPosts(updated);
    localStorage.setItem('gamil_board_posts', JSON.stringify(updated));
    setNewTitle('');
    setNewAuthor('');
    setNewContent('');
    setIsNewPostMode(false);
    setActivePostId(created.id);
  };

  // Add Comment
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePostId) return;
    if (!commentAuthor || !commentText) {
      alert("이름과 댓글 내용을 작성해 주세요.");
      return;
    }
    const created: BoardComment = {
      id: `comment-${Date.now()}`,
      postId: activePostId,
      author: commentAuthor,
      text: commentText,
      date: new Date().toLocaleDateString()
    };
    const updated = [...comments, created];
    setComments(updated);
    localStorage.setItem('gamil_board_comments', JSON.stringify(updated));
    setCommentAuthor('');
    setCommentText('');
  };

  // Submit Online Inquiry
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inqName || !inqContent) {
      alert("문의 성함과 질문 사정 내용을 기입해 주세요.");
      return;
    }
    const record = {
      name: inqName,
      category: inqCategory,
      content: inqContent,
      date: new Date().toLocaleDateString()
    };
    const updated = [record, ...myInquiries];
    setMyInquiries(updated);
    localStorage.setItem('gamil_my_inqs', JSON.stringify(updated));
    setInqName('');
    setInqContent('');
    setInqSuccess(true);
    setTimeout(() => setInqSuccess(false), 3000);
  };

  const handleDownloadResource = (id: string, name: string) => {
    setRList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, downloadCount: item.downloadCount + 1 };
      }
      return item;
    }));
    alert(`[${name}] 문서가 성도용 파일 저장소에서 정상 내려받기 완료되었습니다.`);
  };

  // Filters
  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(boardSearch.toLowerCase()));
  const filteredResources = rList.filter(item => item.title.toLowerCase().includes(rSearch.toLowerCase()));
  const activePost = posts.find(p => p.id === activePostId);
  const activePostComments = comments.filter(c => c.postId === activePostId);

  return (
    <div className="space-y-12 animate-fade-in text-sm relative">
      
      {/* Header Column */}
      <div className="border-b border-brand-200/60 pb-5">
        <span className="text-xs text-accent-600 font-bold tracking-wider block uppercase font-serif">커뮤니티</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-700 font-serif">{submenu}</h2>
      </div>

      {/* SUBMENU: 교회 소식 */}
      {submenu === '교회 소식' && (
        <div className="space-y-6">
          {[
            { tag: '교회소식', date: '2026-06-07', title: '6월 첫 주 당회원 정기 소집 및 당회 실 회주', desc: '오늘 주일 오후 3시 30분 장로 및 안수집사 임원 배석 하에 예산안 및 여름 단기 롬복 아카데미 컴퓨터 기탁 비목 조달건 승인을 위해 정기 당회가 사목실에서 예정되어 있습니다. 부원들은 빠짐없이 배석바랍니다.' },
            { tag: '교제정보', date: '2026-05-31', title: '새가족 루프탑 아웃도어 포토 존 다과 모임 성료 소식', desc: '상반기 등록해 주신 귀빈 25가정들과 담임 목사님 이하 모든 제직 구역장들이 모여 숯불 바비큐 핫도그 교우 파티를 주최하였습니다. 함께 웃으며 기도의 단을 쌓을 좋은 뿌리가 되길 기대합니다.' }
          ].map((news, i) => (
            <div key={i} className="bg-white border border-brand-100 rounded-xl p-6 shadow-sm space-y-3 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                <span className="bg-brand-50 text-brand-600 font-bold px-2 py-0.5 rounded">{news.tag}</span>
                <span>{news.date}</span>
              </div>
              <h4 className="text-base font-bold text-brand-750 font-serif leading-snug">{news.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">{news.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* SUBMENU: 주보 보기 (TRI-FOLD WEB BULLETIN MOCKUP) */}
      {submenu === '주보 보기' && (
        <div className="space-y-8">
          {/* Select Bulletin Date */}
          <div className="bg-white p-4 rounded-xl border border-brand-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <span className="text-xs font-bold text-brand-700 font-serif">주일 예배용 디지털 주보를 날짜별로 살펴보세요:</span>
            <select 
              value={selectedBulletin.id} 
              onChange={(e) => {
                const found = BULLETINS.find(b => b.id === e.target.value);
                if (found) setSelectedBulletin(found);
              }}
              className="px-4 py-2 bg-brand-50 border border-brand-200.5 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              {BULLETINS.map(b => (
                <option key={b.id} value={b.id}>{b.weekDate}</option>
              ))}
            </select>
          </div>

          {/* Tri-Fold Paper Bulletin Representation */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            
            {/* Flap 1: Worship Sequence (예배 순서) */}
            <div className="bg-white rounded-2xl border border-brand-100 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="border-b-2 border-brand-500 pb-3 mb-4 text-center">
                  <span className="text-[10px] text-accent-600 font-bold tracking-widest block uppercase font-serif">LITURGY ORDER</span>
                  <h4 className="text-base font-extrabold text-brand-700 font-serif">주일 대예배 순서표</h4>
                </div>

                <div className="space-y-3 text-xs leading-relaxed">
                  {selectedBulletin.worshipOrder.map((order, i) => (
                    <div key={i} className="flex justify-between items-start py-1 border-b border-gray-50">
                      <div className="space-y-0.5">
                        <span className="text-gray-400 block text-[10px]">{order.part}</span>
                        <span className="font-bold text-gray-800 text-[11px]">{order.item}</span>
                      </div>
                      <span className="text-brand-600 font-semibold">{order.leader}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-gray-400 text-center pt-4 italic">영과 진리로 정직히 찬송하십시오</p>
            </div>

            {/* Flap 2: Weekly Announcements (교회 소식) */}
            <div className="bg-accent-50/40 rounded-2xl border border-accent-200/50 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="border-b-2 border-accent-500 pb-3 mb-4 text-center">
                  <span className="text-[10px] text-accent-700 font-bold tracking-widest block uppercase font-serif">CHURCH NOTICES</span>
                  <h4 className="text-base font-extrabold text-brand-700 font-serif">금주의 주간 보도 사항</h4>
                </div>

                <div className="space-y-4 text-xs font-serif italic text-gray-700 leading-relaxed">
                  {selectedBulletin.announcements.map((ann, i) => (
                    <p key={i} className="bg-white/80 p-3 rounded-lg border border-accent-100">
                      {ann}
                    </p>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-gray-400 text-center pt-4">감일하남교회 행정 자치소식</p>
            </div>

            {/* Flap 3: Servers List (예배 위원 목록) */}
            <div className="bg-white rounded-2xl border border-brand-100 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="border-b-2 border-brand-500 pb-3 mb-4 text-center">
                  <span className="text-[10px] text-accent-600 font-bold tracking-widest block uppercase font-serif">WORSHIP SERVERS</span>
                  <h4 className="text-base font-extrabold text-brand-700 font-serif">배석 봉사자 목록</h4>
                </div>

                <div className="space-y-4 text-xs">
                  {selectedBulletin.servings.map((serv, i) => (
                    <div key={i} className="p-3 bg-brand-50/50 rounded-lg space-y-1 border border-brand-100/50">
                      <span className="font-bold text-brand-700 block text-[11px]">{serv.role}</span>
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div><span className="text-gray-400 block">이번 주</span><span className="font-semibold text-gray-750">{serv.thisWeek}</span></div>
                        <div><span className="text-gray-400 block">다음 주</span><span className="font-semibold text-gray-750">{serv.nextWeek}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => alert("주보 원본 양식 PDF 파일이 행정 회계서로 모의 보급 완료되었습니다.")}
                className="w-full py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-[11px] rounded-xl cursor-pointer shadow mt-4 transition-colors"
              >
                디지털 주보 원본 다운하기
              </button>
            </div>

          </div>
        </div>
      )}

      {/* SUBMENU: 행사 안내 */}
      {submenu === '행사 안내' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EVENTS.map((ev) => (
              <div 
                key={ev.id}
                className="bg-white rounded-2xl border border-brand-100 p-5 shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] bg-brand-50 text-brand-600 border border-brand-200 px-2 py-0.5 rounded font-bold">
                      {ev.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">{ev.period}</span>
                  </div>
                  <h4 className="text-sm font-bold text-brand-700 font-serif leading-snug">{ev.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">{ev.description}</p>
                </div>

                <div className="pt-4 border-t border-brand-100/50 mt-4 text-[10px] text-gray-400">
                  <span className="block mb-2">모집: {ev.target}</span>
                  <button 
                    onClick={() => alert(`[${ev.title}] 행사 대대적 참가 신청이 모의 완료되었습니다.`)}
                    className="w-full py-2 bg-brand-50 hover:bg-brand-100/50 text-brand-500 border border-brand-200.5 rounded-lg text-xs font-bold"
                  >
                    행사 참가 예치 접수
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMENU: 교회 앨범 */}
      {submenu === '교회 앨범' && (
        <div className="space-y-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 text-xs font-bold text-gray-400 border-b border-brand-100 pb-3">
            {(['전체', '예배', '행사', '다음세대', '선교'] as const).map(cat => (
              <button 
                key={cat}
                onClick={() => setGalleryCategory(cat)}
                className={`px-4 py-1.5 rounded-full border transition-all cursor-pointer
                  ${galleryCategory === cat 
                    ? 'bg-brand-500 text-white border-brand-500 shadow-sm' 
                    : 'bg-white border-brand-200 hover:bg-brand-50 text-gray-500'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {GALLERY_ITEMS
              .filter(item => galleryCategory === '전체' ? true : item.category === galleryCategory)
              .map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setLightboxUrl(item.imageUrl)}
                  className="group bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>{item.category} 포토</span>
                      <span className="font-mono">{item.date}</span>
                    </div>
                    <h5 className="font-bold text-gray-800 text-xs truncate">{item.title}</h5>
                  </div>
                </div>
              ))}
          </div>

          {/* Full-frame Lightbox */}
          {lightboxUrl && (
            <div 
              onClick={() => setLightboxUrl(null)}
              className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden p-2 shadow-2xl relative">
                <img src={lightboxUrl} alt="expanded photography portrait" className="w-full max-h-[80vh] object-contain rounded-xl" />
                <div className="text-center py-2 text-xs font-bold text-gray-500">
                  클릭해서 닫기
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUBMENU: 자유게시판 (FULLY INTERACTIVE CHATTING FORUM WITH DISCUSSIONS) */}
      {submenu === '자유게시판' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border border-brand-100 shadow-sm">
            <div className="flex space-x-3 items-center">
              <h4 className="text-xs font-bold text-brand-700 uppercase tracking-widest font-serif">성도 어울 마당</h4>
              {activePostId && (
                <button 
                  onClick={() => setActivePostId(null)}
                  className="text-xs font-bold text-brand-550 underline"
                >
                  기록 전체 리스트 보기
                </button>
              )}
            </div>
            
            <div className="flex items-center space-x-3 w-full md:w-auto">
              <div className="relative flex-grow">
                <input 
                  type="text" 
                  placeholder="게시판 제목 검색..."
                  value={boardSearch}
                  onChange={(e) => setBoardSearch(e.target.value)}
                  className="pl-8 pr-4 py-1.5 rounded-full border border-brand-300 text-xs focus:ring-1 focus:ring-brand-500 w-full md:w-56 bg-white"
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              </div>
              <button 
                onClick={() => setIsNewPostMode(!isNewPostMode)}
                className="px-4 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-full shadow cursor-pointer flex items-center"
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                <span>글쓰기</span>
              </button>
            </div>
          </div>

          {/* New Post Modal Form */}
          {isNewPostMode && (
            <div className="bg-white border border-brand-200 rounded-2xl p-6 shadow-md max-w-xl mx-auto space-y-6">
              <h4 className="text-xs font-bold text-accent-600 uppercase block tracking-wider text-center">자유게시판 새 소설 작성함</h4>
              <form onSubmit={handleCreatePost} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">글 제목 *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="제목을 기입하십시오"
                    value={newTitle} 
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">필자 (사용 닉네임) *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="홍길 성도"
                    value={newAuthor} 
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none bg-brand-50/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">게시 내용 *</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="다정한 은혜를 성도들과 편안히 나누십시오."
                    value={newContent} 
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-gray-350 focus:outline-none bg-brand-50/20"
                  />
                </div>

                <div className="flex space-x-3 justify-end pt-2">
                  <button 
                    type="button" 
                    onClick={() => setIsNewPostMode(false)}
                    className="px-4 py-2 border border-brand-200 rounded-xl text-gray-500 text-xs hover:bg-brand-50 font-semibold"
                  >
                    작성 취소
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-md text-xs"
                  >
                    피드 등록하기
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Main Forum Split display: Article vs List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* List */}
            <div className={`${activePostId ? 'lg:col-span-4' : 'lg:col-span-12'} bg-white border border-brand-100 rounded-2xl overflow-hidden shadow-sm`}>
              <div className="divide-y divide-brand-100">
                {filteredPosts.map((post) => {
                  const isActive = activePostId === post.id;
                  return (
                    <div 
                      key={post.id}
                      onClick={() => {
                        // Increment views
                        const updated = posts.map(po => po.id === post.id ? { ...po, views: po.views + 1 } : po);
                        setPosts(updated);
                        localStorage.setItem('gamil_board_posts', JSON.stringify(updated));
                        setActivePostId(post.id);
                      }}
                      className={`p-4 transition-colors cursor-pointer space-y-1
                        ${isActive 
                          ? 'bg-brand-50/80 font-bold' 
                          : 'hover:bg-brand-50/30'}`}
                    >
                      <h5 className="font-serif text-xs text-brand-700 leading-snug truncate">{post.title}</h5>
                      <div className="flex justify-between items-center text-[10px] text-gray-400">
                        <span>성도: {post.author}</span>
                        <span>조회 {post.views}회 | {post.date}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Article & Comments dialogue space */}
            {activePostId && activePost && (
              <div className="lg:col-span-8 bg-white border border-brand-150 rounded-2xl p-6 shadow-sm space-y-6">
                {/* Header */}
                <div className="border-b border-brand-100 pb-3">
                  <h4 className="text-base font-bold text-brand-700 font-serif leading-snug">{activePost.title}</h4>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>작성인: <strong className="text-gray-700">{activePost.author}</strong></span>
                    <span>등록일: {activePost.date}</span>
                  </div>
                </div>

                {/* Body */}
                <p className="text-xs text-gray-600 leading-relaxed font-sans whitespace-pre-wrap">
                  {activePost.content}
                </p>

                {/* Comments box */}
                <div className="pt-4 border-t border-brand-100 space-y-4">
                  <h5 className="font-bold text-brand-700 text-xs">피드 소진 교제댓글 ({activePostComments.length}개)</h5>
                  
                  <div className="space-y-3">
                    {activePostComments.map((comm) => (
                      <div key={comm.id} className="p-3 bg-brand-50/50 rounded-xl space-y-1 border border-brand-100/50">
                        <div className="flex justify-between text-[10px] text-gray-400">
                          <strong className="text-brand-700">{comm.author}</strong>
                          <span>{comm.date}</span>
                        </div>
                        <p className="text-xs text-gray-600 font-sans leading-none">{comm.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add comment Form */}
                  <form onSubmit={handleAddComment} className="pt-2 flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      required
                      placeholder="성도 이름"
                      value={commentAuthor} 
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      className="p-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20 max-w-[120px]"
                    />
                    <div className="relative flex-grow flex">
                      <input 
                        type="text" 
                        required
                        placeholder="은혜로운 댓글을 남기세요."
                        value={commentText} 
                        onChange={(e) => setCommentText(e.target.value)}
                        className="p-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20 flex-grow pr-10"
                      />
                      <button 
                        type="submit"
                        className="absolute right-1 top-1 p-1 bg-brand-500 text-white rounded-md hover:bg-brand-600 transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* SUBMENU: 자료실 */}
      {submenu === '자료실' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-brand-100 shadow-sm">
            <h4 className="text-xs font-bold text-brand-700 uppercase tracking-widest font-serif">행정 서식 다운로드 보관함</h4>
            <div className="relative">
              <input 
                type="text" 
                placeholder="문서명 검색..."
                value={rSearch}
                onChange={(e) => setRSearch(e.target.value)}
                className="pl-8 pr-4 py-1.5 rounded-full border border-brand-300 text-xs focus:ring-1 focus:ring-brand-500 w-52 bg-white"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-brand-100 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-brand-500 text-white font-serif uppercase tracking-wider text-[11px]">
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
                      <span className="px-2 py-0.5 bg-brand-50 text-brand-600 font-bold rounded text-[10px]">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-gray-800">{item.title}</td>
                    <td className="p-3.5 font-mono">{item.date}</td>
                    <td className="p-3.5 font-mono">{item.fileSize}</td>
                    <td className="p-3.5 font-mono font-bold text-brand-500">{item.downloadCount}회</td>
                    <td className="p-3.5 pr-6 text-center">
                      <button 
                        onClick={() => handleDownloadResource(item.id, item.title)}
                        className="p-1 px-3 bg-brand-50 hover:bg-brand-500 hover:text-white text-brand-600 rounded transition-all flex items-center justify-center mx-auto"
                      >
                        <Download className="w-3.5 h-3.5 mr-1" />
                        <span>확장</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBMENU: 온라인 문의 */}
      {submenu === '온라인 문의' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input counseling Form */}
          <div className="lg:col-span-5 bg-white border border-brand-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="text-center">
              <span className="text-[9px] bg-accent-100 text-accent-600 px-2.5 py-0.5 rounded font-bold uppercase block tracking-wider font-serif">COUNSEL MAILBOX</span>
              <h4 className="text-base font-bold text-brand-700 font-serif mt-1">온라인 상담 및 장막 심방 신청서</h4>
              <p className="text-[10px] text-gray-400 mt-0.5">내용은 외부로 절대 비공개 보호되며 오직 사목자 2인에게만 전상 암호 발송됩니다.</p>
            </div>

            {inqSuccess && (
              <div className="p-4 bg-brand-50 border border-brand-100 text-center font-bold text-xs text-brand-700 rounded-xl animate-fade-in">
                ✨ 상담권이 전상 안전 접수되었습니다! 담당 목사가 유선 상담 전송 연락을 취하겠습니다.
              </div>
            )}

            <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">문의자 본인 실명 *</label>
                <input 
                  type="text" 
                  required
                  placeholder="예: 지서연 성도"
                  value={inqName} 
                  onChange={(e) => setInqName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-brand-500 bg-brand-50/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">상담 의뢰 성격분류 *</label>
                <select 
                  value={inqCategory} 
                  onChange={(e) => setInqCategory(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-gray-300 bg-white font-sans focus:outline-none"
                >
                  <option>목회상담/심방</option>
                  <option>기도 의뢰/가정 위독</option>
                  <option>봉사 신청/부서 전직</option>
                  <option>교회 행정/재정 증서</option>
                  <option>기타 서식 문의</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">질의 상담 호소 사안 *</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="현재 겪으시는 고민이나 가정 심방을 요하시는 사정을 기탄없이 작성하여 주십시오."
                  value={inqContent} 
                  onChange={(e) => setInqContent(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-gray-350 focus:outline-none bg-brand-50/20"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-colors"
              >
                신앙 장막 심방 우편발송
              </button>
            </form>
          </div>

          {/* Right: Listed submitted inquiries (state persistence verification) */}
          <div className="lg:col-span-7 bg-white border border-brand-100 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-accent-600 uppercase tracking-widest font-serif block">보낸 나의 인터넷 질의 건 일람</h4>
            
            {myInquiries.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-12 font-sans">
                현재 컴퓨터 클라이언트에 등록하신 과거 문의 기록이 없습니다.
              </p>
            ) : (
              <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
                {myInquiries.map((inq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-neutral-50 border border-neutral-250/50 space-y-2 text-xs">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-brand-600 block bg-brand-50 px-2 py-0.5 rounded text-[10px]">
                        {inq.category}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">{inq.date}</span>
                    </div>
                    <p className="text-gray-500 font-serif leading-relaxed italic">{inq.content}</p>
                    <div className="pt-2 border-t border-neutral-200 text-[10px] text-gray-400 flex items-center justify-between">
                      <span>접수자: {inq.name}</span>
                      <span className="text-brand-500 font-bold">✨ 사역자 확인 대기 중</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
