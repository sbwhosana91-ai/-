export interface WorshipTime {
  name: string;
  target: string;
  time: string;
  location: string;
}

export interface TeacherInfo {
  role: string;
  name: string;
  phone?: string;
}

export interface DepartmentInfo {
  id: string;
  name: string;
  target: string;
  time: string;
  location: string;
  vision: string;
  goal: string;
  activities: string[];
  teachers: TeacherInfo[];
}

export interface Sermon {
  id: string;
  category: '주일설교' | '금요성령집회' | '새벽말씀' | '특별집회';
  title: string;
  scripture: string;
  date: string;
  preacher: string;
  youtubeId: string;
  summary: string;
  series?: string;
  points: string[];
}

export interface PastoralLetter {
  id: string;
  title: string;
  date: string;
  writer: string;
  content: string;
}

export interface TrainingCourse {
  id: string;
  level: string;
  name: string;
  description: string;
  target: string;
  period: string;
  syllabus: string[];
}

export interface MissionRegion {
  id: string;
  type: '국내' | '해외';
  nationOrCity: string;
  title: string;
  target: string;
  status: string;
  missionary?: string;
  prayerPoints: string[];
}

export interface Bulletin {
  id: string;
  weekDate: string;
  title: string;
  worshipOrder: {
    part: string;
    item: string;
    leader: string;
  }[];
  announcements: string[];
  servings: {
    role: string;
    thisWeek: string;
    nextWeek: string;
  }[];
}

export interface ChurchEvent {
  id: string;
  title: string;
  period: string;
  target: string;
  description: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  category: '전체' | '예배' | '행사' | '다음세대' | '선교';
  title: string;
  date: string;
  imageUrl: string;
}

export interface FreeBoardPost {
  id: string;
  title: string;
  author: string;
  content: string;
  date: string;
  views: number;
}

export interface PrayerPost {
  id: string;
  title: string;
  author: string;
  content: string;
  date: string;
  amenCount: number;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  date: string;
  fileSize: string;
  downloadCount: number;
}

// Initial Static Data
export const WORSHIP_TIMES: WorshipTime[] = [
  { name: '주일 대예배 1부', target: '장장년, 청년, 제직', time: '오전 09:00', location: '본당 (3층)' },
  { name: '주일 대예배 2부 (오후)', target: '전 성도', time: '오전 11:00', location: '본당 (3층)' },
  { name: '주일 오후 찬양예배', target: '전 성도, 찬양조장', time: '오후 02:00', location: '본당 (3층)' },
  { name: '금요성령집회', target: '전 성도, 기도 사역자', time: '오후 08:30', location: '본당 (3층)' },
  { name: '새벽기도회 (월~금)', target: '전 성도', time: '오전 05:30', location: '본당 (3층)' },
  { name: '영유아/유초등부 예배', target: '3세~13세 영유아 및 초등생', time: '오전 11:00', location: '교육관 (2층)' },
  { name: '청소년부 예배', target: '중·고등학생', time: '오전 11:00', location: '비전홀 (2층)' },
  { name: '청년부 셀 모임', target: '청년 대학생', time: '주일 오후 01:00', location: '청년 카페 (1층)' }
];

export const CHURCH_VISION = {
  theme: "하나님을 기쁘시게, 사람을 행복하게 하는 건강한 교회",
  description: "감일하남교회는 예배와 말씀, 사랑과 섬김으로 가정과 다음세대와 지역을 세워가는 교회입니다.",
  slogans: [
    { title: "예배의 기쁨이 넘치는 교회", desc: "영과 진리로 드리는 예배를 통해 하나님의 임재를 매주 역동적으로 경험합니다." },
    { title: "가정이 믿음 안에서 행복한 교회", desc: "치유와 회복을 동반한 패밀리 사역으로 부부와 자녀를 복음 위에 세워갑니다." },
    { title: "다음세대가 하나님의 꿈을 꾸는 교회", desc: "단순히 지식 전수가 아니라, 인격적 동행을 토대로 건강한 기독교 가치관을 주입합니다." },
    { title: "지역과 소통하며 삶으로 전하는 교회", desc: "우리만의 은혜가 아니라, 아픔이 있는 감일·하남 소외지역과 울타리가 되어 사랑을 전합니다." }
  ]
};

export const PASTORS: { name: string; title: string; image: string; comment: string }[] = [
  {
    name: "이강산",
    title: "담임목사",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=350",
    comment: "오직 주님의 사랑 안에서 한 영혼을 천하보다 귀히 여기며, 함께 동행하는 따뜻한 목자입니다."
  },
  {
    name: "김영수",
    title: "부목사 (교구 및 양육)",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=350",
    comment: "성도들의 삶의 돌봄과 배움을 책임지는 제자교육 전문 사역자입니다."
  },
  {
    name: "박한별",
    title: "교육전도사 (다음세대)",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=350",
    comment: "어린 영혼들의 밝은 웃음과 진리 수호를 돕는 마음이 깊은 사역자입니다."
  }
];

export const SERMONS: Sermon[] = [
  {
    id: 'sermon-1',
    category: '주일설교',
    title: '하나님을 기쁘시게, 사람을 행복하게 하라',
    scripture: '데살로니가전서 5장 16-18절',
    date: '2026-06-07',
    preacher: '이강산 담임목사',
    youtubeId: 'qN3O12QpNoU', // Simulated ID for beautiful visual mockup player
    summary: '행복은 우리의 형편이 아니라 마음의 거처에 달려있습니다. 항상 기뻐하고, 쉬지 말고 기도하며, 범사에 감사하는 삶은 곧 우리를 향하신 하나님의 진정한 기쁨이자 성도의 궁극적인 축복입니다. 이번 주간, 환경을 뛰어넘는 영적인 감사를 온몸으로 반응하고 고백하기를 권면합니다.',
    series: 'RESTART: 건강한 삶 시리즈',
    points: [
      '1. 항상 기뻐하는 것은 환경의 조건이 아니라 보좌의 영원성 때문입니다.',
      '2. 쉬지 않는 기도는 하나님과의 역동적인 끊김없는 소통이자 행복의 비밀입니다.',
      '3. 범사에 감사하는 것은 내 편에서의 타협이 아니라 주권적 섭리를 신뢰하는 고백입니다.'
    ]
  },
  {
    id: 'sermon-2',
    category: '주일설교',
    title: '사랑으로 굳건히 일어서는 믿음의 가정',
    scripture: '에베소서 5장 22-25절',
    date: '2026-05-31',
    preacher: '이강산 담임목사',
    youtubeId: 'L8Q9H6N4e_c',
    summary: '가정은 하나님께서 세상을 향해 지으신 최초의 성소입니다. 서로를 향해 복종하며, 주님이 교회를 소중히 다루시듯 부부와 자식 관계를 보살필 때 가정은 깨어지지 않는 복음의 요새가 되며 축복의 통로가 됩니다.',
    series: '가정 믿음 시리즈',
    points: [
      '1. 서로를 경외함으로 영적인 질서와 상호 존중을 구축하십시오.',
      '2. 자녀를 노엽게 하지 않고 복음적 훈계와 신뢰로 기도로 양육하십시오.',
      '3. 가정의 중심에 늘 말씀의 단을 가꾸어 함께 소통하는 연습을 단행하십시오.'
    ]
  },
  {
    id: 'sermon-3',
    category: '금요성령집회',
    title: '부르짖는 자에게 문을 여시는 약속의 성령',
    scripture: '예레미야 33장 3절',
    date: '2026-06-05',
    preacher: '이강산 담임목사',
    youtubeId: 'M9YFfL6Wb3o',
    summary: '기도는 연약한 우리의 독백이 아닙니다. 응집된 성령의 권세로 무릎을 꿇을 때, 우리가 미처 계산하지 못한 크고 은밀한 길을 여십니다. 금요일 밤에 모여 갈급한 영혼을 채워주시는 충만함을 소유합시다.',
    series: '충만: 성령 강해',
    points: [
      '1. 너는 내게 부르짖으라! 약속은 소리를 낼 수 있는 자에게 즉각적으로 임합니다.',
      '2. 크고 은밀한 일은 우리의 눈높이를 허물고 하나님의 크기로 사안에 진입하는 무대입니다.',
      '3. 끝까지 믿음으로 버텨내며 불에서 구원을 얻듯 은혜의 골든타임을 소중히 만드십시오.'
    ]
  },
  {
    id: 'sermon-4',
    category: '새벽말씀',
    title: '매일 아침에 내리는 생명의 만나',
    scripture: '출애굽기 16장 14-18절',
    date: '2026-06-09',
    preacher: '김영수 부목사',
    youtubeId: 'A8B9C10D12E',
    summary: '광야 한복판에서 생명을 공급받은 비결은 단 하나, 매일 아침 내린 일용할 은혜를 거두는 수고였습니다. 내일을 불안해하지 않고 오늘 채우시는 분깃을 온전히 향유하십시오.',
    series: '매일 새벽 묵상 강해',
    points: [
      '1. 불안의 과식을 예방하고 하루만 채우시는 만나의 절제 속 주권을 묵상하십시오.',
      '2. 아침 일찍 들로 나가 주의 성실하심을 줍는 새벽 기도의 능력을 증명하십시오.'
    ]
  }
];

export const PASTORAL_LETTERS: PastoralLetter[] = [
  {
    id: 'letter-1',
    title: '신록의 계절, 감일하남 공동체 성도들에게 드립니다.',
    date: '2026-06-01',
    writer: '이강산 담임목사',
    content: '사랑하는 성도 여러분, 푸르른 신록의 계절에 우리 마음에 복음의 새순이 돋아나기를 기대합니다. 최근 많은 분들이 삶의 고단한 무게로 찾아오시지만, 주일 예배에서 환한 얼굴로 미소 짓는 모임을 볼 때 가장 기쁘고 큰 에너지를 얻습니다. 우리 교회는 결코 무거운 짐을 가중시키는 울타리가 아닙니다. 슬픔은 쪼개고, 은혜는 곱해가는 예수님의 오두막이기를 자청합니다. 더운 날씨 건강 조심하시고, 힘내십시오. 사랑하고 축복합니다.'
  },
  {
    id: 'letter-2',
    title: '믿음의 상속자들을 향한 소망의 기도',
    date: '2026-05-15',
    writer: '이강산 담임목사',
    content: '우리의 소중한 아들, 딸들이 치열한 수험 과정과 직장 전선의 풍파 속에서 중심을 잃지 않는 방법은 단 하나, 무릎을 꿇으시는 부모세대의 등받이를 경험하는 데 있습니다. 다음세대는 교회의 미래 자산이 아니라 바로 이 순간에 실재하는 가장 뜨거운 오늘의 예배자입니다. 이들이 세상의 세속적 가치관에 물들지 않고 당당히 하나님 자녀의 깃발을 꺼내어 들 수 있도록 매순간 격려와 기도로 버텨주십시오.'
  }
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'dept-1',
    name: '영유아부 & 유초등부',
    target: '3세 ~ 13세 이하 어린이',
    time: '매주일 오전 11:00',
    location: '유년교육관 (2층)',
    vision: '예배 속에서 기쁨을 찾고 어릴 때부터 말씀을 새기는 세대',
    goal: '부모와 연계 가정을 소중히 가꾸는 쉐마 정신과 영유아 발달 주기의 조기 교육관 정립',
    activities: [
      '매월 생일 잔치 및 맞춤형 바이블 스케치 드로잉 액티비티',
      '여름 말씀 캠프 및 가을 소풍 성경 퀴즈 한마당',
      '주중 QT 스티커 챌린지 및 화상 어린이 성경 속독 코칭'
    ],
    teachers: [
      { role: '담당 사역자', name: '박한별 전도사' },
      { role: '부장 집사', name: '김지현 권사' },
      { role: '교사 리더', name: '이순영 집사' }
    ]
  },
  {
    id: 'dept-2',
    name: '청소년부',
    target: '중학교 1학년 ~ 고등학교 3학년',
    time: '매주일 오전 11:00',
    location: '비전홀 (2층)',
    vision: '세상의 혼란 앞에서 하나님의 법을 자랑스럽게 외치는 무장 청소년',
    goal: '청소년 자정 정체성 확립 및 또래 상호 구휼을 통한 캠퍼스 내 그리스도인 메신저 구축',
    activities: [
      '겨울 및 여름 성령 수련회 (뜨거운 기도와 찬양의 밤)',
      '학기별 캠퍼스 평화 기도회 및 토요 풋살/악기 클래스 소통',
      '진로 탐색 멘토링 특강 (기독교 세계관 아래 비전 수립)'
    ],
    teachers: [
      { role: '담당 사역자', name: '김영수 목사' },
      { role: '부장 집사', name: '정해남 장로' },
      { role: '교사 대표', name: '강용수 안수집사' }
    ]
  },
  {
    id: 'dept-3',
    name: '청년부',
    target: '20세 ~ 35세 이하 청년 대학생 및 미혼 직장인',
    time: '매주일 오후 12:30 (대예배 후)',
    location: '청년 전용 복합 문화공간 (1층)',
    vision: '삶의 전방에서 복음을 무기로 개척하는 창의적 청년 제자',
    goal: '가정, 학업, 청년 실업의 장벽 속에서 견고한 대안 공동체를 구성하여 실질적 연대 실현',
    activities: [
      '매주 소그룹 역동 나눔 및 소울 푸드 셰어링 셀 회집',
      '선교지 아웃리치 및 긴급 구호 연탄 나눔, 하천 미화 플로깅',
      '기독교 인문학 북클럽 및 관계/결혼 교육 정기 세미나 개설'
    ],
    teachers: [
      { role: '지도 사역자', name: '이강산 담임목사' },
      { role: '부장 집사', name: '조만석 안수집사' },
      { role: '회장', name: '임주은 청년' }
    ]
  }
];

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: 'course-1',
    level: '1단계',
    name: '새가족반',
    description: '감일하남교회에 처음 등록한 분들이 교회 정체성과 기본 시스템을 안내받고 사랑의 세례를 나누는 필수 정다운 만남 코스',
    target: '감일하남교회 신규 등록 성도 전원',
    period: '4주 과정 (매주일 오후 1:30, 새가족실)',
    syllabus: [
      '1주차: 만남과 환영 - 교회의 참 가치와 목회 철학 나눔',
      '2주차: 구원이란 무엇인가 - 우리에게 주신 보석 같은 복음의 의미',
      '3주차: 교회 생활 가이드 - 신앙 활동 로드맵 (말씀, 기도, 헌금, 교제)',
      '4주차: 소그룹 배정과 만남 - 담임 목사님과 함께하는 다과 및 은혜 수료'
    ]
  },
  {
    id: 'course-2',
    level: '2단계',
    name: '기초 신앙반',
    description: '교회를 오랫동안 다녔거나 초신자 모두가 명쾌히 답할 수 있어야 할 구원 진리 핵심 뼈대를 구비하는 반',
    target: '신앙의 기초를 단단히 쌓고 싶은 성도',
    period: '8주 과정 (매주 목요일 저녁 8시, 줌 병행)',
    syllabus: [
      '1~2주차: 유일신 여호와와 창조의 아름다움 복원',
      '3~4주차: 죄의 본질과 독생자 구원의 역사적 실증',
      '5~6주차: 성령님의 신성한 내주와 영적 무기 다루기',
      '7~8주차: 약속된 영생과 심판, 그리스도의 신부로 생활하기'
    ]
  },
  {
    id: 'course-3',
    level: '3단계',
    name: '제자훈련',
    description: '구경꾼이나 방관자가 아닌, 그리스도를 주되심으로 정독하고 목숨을 다하여 주님의 삶의 길에 인격적으로 동참하는 성취 훈련',
    target: '세례교인 이상, 소그룹 일꾼 및 제직 희망자',
    period: '12주 과정 (매주 토요일 오전 10시, 세미나실)',
    syllabus: [
      '1~3주차: 자아의 완전한 죽음과 십자가의 자기 부인',
      '4~6주차: 말씀 연구법 및 매일 묵상(QT)의 절대 습관화',
      '7~9주차: 영적 리더십 형성 및 중보 기도의 깊은 강수 뚫기',
      '10~12주차: 영혼 구원을 향한 복음 전도자의 정석과 현장 실습'
    ]
  },
  {
    id: 'course-4',
    level: '4단계',
    name: '중직자 및 직분 교육',
    description: '장로, 안수집사, 권사 등 항존직 분들이 가져야 할 종의 모습, 구체적인 헌신 행동 및 거룩한 사명 태도를 정립',
    target: '피택 임원 및 기존 제직 전원',
    period: '6주 상·하반기 과정 (금요일 밤 찬양대실)',
    syllabus: [
      '1~2주차: 성경적 직분론 - 군림하는 자가 아니라 밑둥을 떠받치는 기둥의 법',
      '3~4주차: 행정 전반 및 예배 소집, 재정의 투명성과 청지기 사명 완수',
      '5~6주차: 소외된 성도 심방 원리, 담임 목회 동역을 위한 철저한 영성 보존'
    ]
  }
];

export const MISSION_REGIONS: MissionRegion[] = [
  {
    id: 'miss-1',
    type: '국내',
    nationOrCity: '강원도 양양',
    title: '동해 시골 어촌 미자립 소망교회 협력',
    target: '농어촌 사역 활력화 및 주일학교 지원',
    status: '활발히 선교 진행 중 (매월 고정 지원 및 여름 아웃리치 지원)',
    missionary: '정인기 목사 부부',
    prayerPoints: [
      '낙후된 어촌 고령 노인 영혼들에게 복음이 거슬림 없이 투영되도록 하소서.',
      '여름 아웃리치 때 함께 연합하여 진행하는 의료, 미용, 안마 사역에 지치지 않게 하소서.'
    ]
  },
  {
    id: 'miss-2',
    type: '해외',
    nationOrCity: '필리핀 마닐라',
    title: '톤도 쓰레기 매립 마을 천사유치원 설립 및 급식',
    target: '어린이 문맹 탈출 및 영양 공급, 전인적 구원 전파',
    status: '후원금 송금 및 연 1회 청년부 단기 발룬티어 파견',
    missionary: '김수영 선교사 지부',
    prayerPoints: [
      '척박하고 위생이 취약한 톤도 지역 아이들이 질병에서 상하지 않도록 울타리가 되어주소서.',
      '교회가 전개하는 급식 사업과 성경 학습이 마중물이 되어 지역 전체가 개화하길 바랍니다.'
    ]
  },
  {
    id: 'miss-3',
    type: '해외',
    nationOrCity: '인도네시아 롬복',
    title: '롬복 섬 아동 청소년 컴퓨터 아카데미 건립',
    target: '다문화 무슬림 지역 청소년 직업 훈련 기술 개화',
    status: '작년 대지 구입 완료, 현재 교실 보강 공사 중',
    missionary: '박영길 / 이미숙 선교사',
    prayerPoints: [
      '보수적인 종교 사회 내부에서 컴퓨터 수업을 매개로 마찰 없이 기독교 사랑을 가르치게 하소서.',
      '학습 보조재(PC 20대) 안전 통관 및 안정적인 수입 부품 조달이 이루어지게 도와주소서.'
    ]
  }
];

export const BULLETINS: Bulletin[] = [
  {
    id: 'bull-1',
    weekDate: '2026년 6월 7일 (성령강림절 후 제2주)',
    title: '제26-23호 주일 예배 주보',
    worshipOrder: [
      { part: '입례 코너', item: '예배에의 부름 및 전주', leader: '다함께 (인도자)' },
      { part: '찬송 행진', item: '경배 찬송 21장 (다 찬양하여라)', leader: '다함께' },
      { part: '고백 마당', item: '대표 기도', leader: '안용균 시무장로' },
      { part: '선포 마당', item: '성경 봉독 (데살로니가전서 5:16-18)', leader: '인도자 이강산 목사' },
      { part: '찬양 봉헌', item: '성가대 찬양 (주여 부흥을 주옵소서)', leader: '시온 찬양대' },
      { part: '생명 말씀', item: '말씀 증언 (하나님을 기쁘시게, 사람을 행복하게 하라)', leader: '이강산 담임목사' },
      { part: '응답 봉헌', item: '결단의 찬송 및 봉헌 (내게 있는 모든 것을)', leader: '다함께 / 전도위원' },
      { part: '교제 선포', item: '새가족 결단 및 축도', leader: '이강산 담임목사' }
    ],
    announcements: [
      '1. [환영] 저희 교회를 처음 찾아주신 귀한 분들을 주의 이름으로 한없이 격려하고 축복합니다.',
      '2. [모임] 당회 소집이 이번 주일 오후 3:30분에 당회실에서 장로 임원 배석 하에 예정되어 있습니다.',
      '3. [선교 아웃리치] 청소년부 여름 수련회와 청년부 단기 아웃리치 롬복 컴퓨터 보급 후원 물품 및 일일 바자를 위한 찬조를 모금합니다.',
      '4. [양육 교실] 다음 주 목요일 저녁 8시부터 줌(Zoom)에서 기초 신앙반 8기 강의가 주체적으로 개설되오니 성도님들의 열화 같은 접수 바랍니다.'
    ],
    servings: [
      { role: '예배 대표 기도', thisWeek: '안용균 장로', nextWeek: '지서연 안수집사' },
      { role: '안내 및 헌금 배석', thisWeek: '1교구 (신상숙, 서정원)', nextWeek: '2교구 (조미경, 박철진)' },
      { role: '주일 점심 식사 봉사', thisWeek: '샤론 여전도회 (잔치국수)', nextWeek: '에스더 여전도회' }
    ]
  },
  {
    id: 'bull-2',
    weekDate: '2026년 5월 31일 (성령강림절)',
    title: '제26-22호 주일 예배 주보',
    worshipOrder: [
      { part: '입례 코너', item: '예배에의 부름', leader: '인도자' },
      { part: '찬송 행진', item: '경배 찬송 183장 (빈 들에 마른 풀 같이)', leader: '다함께' },
      { part: '고백 마당', item: '대표 기도', leader: '정해남 장로' },
      { part: '선포 마당', item: '성경 봉독 (에베소서 5:22-25)', leader: '인도자' },
      { part: '찬양 봉헌', item: '시온 성가대 찬양 (축복의 가정이여)', leader: '시온 찬양대' },
      { part: '생명 말씀', item: '말씀 증언 (사랑으로 굳건히 일어서는 믿음의 가정)', leader: '이강산 담임목사' },
      { part: '응답 봉헌', item: '찬송 및 축도', leader: '이강산 담임목사' }
    ],
    announcements: [
      '1. [가정의 달] 온 세대 연합 야외 가정 캠핑 대회가 무사히 성료되었습니다. 기도로 후원해주신 모든 여전도회에 깊은 감사를 전합니다.',
      '2. [공사 알림] 교회 우측 1층 청년 카페 입구 계단 타일 보수 공사가 금주 중에 전개되오니 드나드실 때 발밑 안전을 기해 주십시오.'
    ],
    servings: [
      { role: '예배 대표 기도', thisWeek: '정해남 장로', nextWeek: '안용균 장로' },
      { role: '안내 및 헌금 배석', thisWeek: '2교구 (황주영, 고미남)', nextWeek: '1교구 (신상숙, 서정원)' },
      { role: '주일 점심 식사 봉사', thisWeek: '마리아 여전도회', nextWeek: '샤론 여전도회' }
    ]
  }
];

export const EVENTS: ChurchEvent[] = [
  {
    id: 'event-1',
    title: '가족 연합 캠핑 & 말씀 페스티벌',
    period: '2026-06-25 (금) - 06-27 (일)',
    target: '가정 및 다음세대 학부모 누구나',
    description: '맑은 하늘 아래 오목 오손 텐트를 치고 자연에서 어울리며 바비큐 파티와 함께 자녀를 성령으로 올바로 이끌어줄 가정 예배 훈육법 및 찬양 마당을 엽니다.',
    category: '가족캠핑'
  },
  {
    id: 'event-2',
    title: '새가족 연합 환영 및 포토 존 파티',
    period: '2026-06-21 (주일) 대예배 직후',
    target: '상반기 새로 등록하신 귀빈 및 인도자',
    description: '따사로운 야외 루프탑 가든에서 직접 구운 수제 와플과 함께 성도들의 깜짝 환영 축하송, 감동 손글씨 선물을 증정하고 영구 기념 폴라로이드 사진 액자를 제작해 드립니다.',
    category: '새가족환영회'
  },
  {
    id: 'event-3',
    title: '청소년 여름 성령 Restart 수련회',
    period: '2026-07-27 (월) - 07-29 (수)',
    target: '중·고등학생 및 스태프 교사',
    description: '세속 미디어의 습성에서 잠시 스마트폰을 디톡스하고 오직 신실한 기도와 감격의 드라마, 조별 성경 일러스트 제작을 통해 인생의 중심점을 예수 그리스도로 안전하게 회군하는 은혜 캠프입니다.',
    category: '다음세대'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g-1', category: '예배', title: '2026 성령강림절 온세대 연합 찬양예배', date: '2026-05-31', imageUrl: 'https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&q=80&w=600' },
  { id: 'g-2', category: '행사', title: '사랑의 연탄 나눔 및 독거어르신 집수리 현장', date: '2026-04-12', imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600' },
  { id: 'g-3', category: '다음세대', title: '어린이 주일 야외 보물찾기 & 컵케이크 교실', date: '2026-05-03', imageUrl: 'https://images.unsplash.com/photo-1481824429379-07aa5e5b0739?auto=format&fit=crop&q=80&w=600' },
  { id: 'g-4', category: '선교', title: '톤도 미자립마을 생필품 구호품 발송 작업', date: '2026-05-18', imageUrl: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=600' },
  { id: 'g-5', category: '예배', title: '새벽을 깨우는 파수꾼들의 뜨거운 중보기도 현장', date: '2026-06-02', imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=600' },
  { id: 'g-6', category: '다음세대', title: '청년부 하천 살리기 에코 플로깅 자원 봉사', date: '2026-05-24', imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=600' }
];

export const INITIAL_FREE_BOARD: FreeBoardPost[] = [
  { id: 'p-1', title: '전주 주일 예배에 너무 큰 감동을 받았습니다.', author: '조성민', content: '방황하며 타지를 맴돌다가 감일 신도시로 정착하여 우연히 주일 2부 예배를 드렸습니다. 이강산 담임목사님의 웃음 띤 눈빛과 따스한 사역 정신 그리고 안내 위원 권사님들이 저를 소중한 가족을 맞아주듯 안아주셔서 성전에 들어서자마자 펑펑 눈물이 쏟아졌습니다. 이곳에서 삶을 다시 회복하고자 조심스레 신자 등록을 마쳤습니다. 기꺼이 안내해주신 분들에게 감격을 표합니다.', date: '2026-06-08', views: 42 },
  { id: 'p-2', title: '차량 주차 배석 안수집사님들의 노고에 찬탄을 보냅니다.', author: '박은혜', content: '무더위 속에 차량 주행 안전을 살피시고 상냥한 가벼운 고개 인사로 주일 에너지를 끌어올리시는 주차 안내 위원 안수집사님들의 숭고한 땀방울에 매주 경의를 표할 길이 없습니다. 감사해서 작게나마 생수를 사다가 간이 박스에 비치해두었으니 시원하게 들이켜 내십시오! 축복합니다.', date: '2026-06-03', views: 28 },
  { id: 'p-3', title: '여름 아동 성경학교 후원 물품 기증 방법 조언 구합니다.', author: '박하은', content: '영유아부 여름 미술 놀이에 요긴히 활용될 무독성 슬라임 풀 세트와 유기농 음료 50박스를 도매상가에서 확보했습니다. 혹시 이번 주일 교육관 어디로 전해드리면 될지 선생님 또는 행정실의 연락 부탁 드립니다.', date: '2026-05-30', views: 19 }
];

export const INITIAL_PRAYERS: PrayerPost[] = [
  { id: 'pr-1', title: '병마와 외투 없는 싸움 중에 있는 어머님의 쾌유를 소망합니다.', author: '정영균', content: '사랑하는 어머님께서 뇌질환 초기 판정을 받고 수술 후 현재 입원 치료차 요양 중이십니다. 마음에 극심한 평안을 굳겨 드리고 외롭지 않게 신앙으로 이길 마음 근육이 생기시길 믿음 깊은 중보를 눈물로 청합니다. 주님의 위로가 흘러가게 도와주세요.', date: '2026-06-09', amenCount: 15 },
  { id: 'pr-2', title: '어려워진 자영업 점포 계약 및 생계 활력을 위한 기도', author: '익명의 성도', content: '코로나 여파 이후 매출 제자리걸음으로 연말 가좌 매장 임대 연장을 고찰하는 고비에 서있습니다. 세상의 한숨 앞에 비굴하게 무너지지 않고, 하나님께서 쥐어주신 지혜로 최선의 영양 만점 레시피로 돌파해 나갈 수 있도록, 가정 가속화와 가게를 위해 손 모아 주십시오.', date: '2026-06-06', amenCount: 22 },
  { id: 'pr-3', title: '정서적 무기력증에 빠진 우리 초등 자녀를 위해', author: '양미연', content: '어릴 때 그토록 발랄했던 딸아이가 학교 성적 중압감으로 사춘기에 일찍 진입해 방에만 혼자 웅크리는 무기력증 양상을 품고 있습니다. 따뜻한 성경 말씀과 심방을 통해 마음 깊이가 열리고 다시 활력을 찾아 웃는 생명이 되도록 지켜주소서.', date: '2026-06-02', amenCount: 18 }
];

export const RESOURCES: ResourceItem[] = [
  { id: 'res-1', title: '주일 주간 성경 속독 말씀 가이드 (6월호)', category: '양육 자료', date: '2026-06-01', fileSize: '1.2 MB', downloadCount: 135 },
  { id: 'res-2', title: '6월 셀모임 소그룹 삶 나눔지 (신록의 기쁨)', category: '소그룹 나눔지', date: '2026-05-28', fileSize: '480 KB', downloadCount: 211 },
  { id: 'res-3', title: '성도용 가정 중보 기도 양식 및 서식 PDF', category: '교회 서식', date: '2026-05-15', fileSize: '320 KB', downloadCount: 89 },
  { id: 'res-4', title: '구원 교리 성취 십자가 학습 오디오 교재 가이드', category: '양육 자료', date: '2026-05-10', fileSize: '3.4 MB', downloadCount: 54 }
];
