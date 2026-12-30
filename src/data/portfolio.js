import { toastProject, toastCaseStudy } from './caseStudyToast.js'

// 포트폴리오 홈(/)과 전체 프로젝트(/projects)는 이 파일만 읽습니다. (아삭 토스트만 caseStudyToast.js 에서 가져옴)
// 문구를 바꿀 때는 여기만 고치면 됩니다.

export const profile = {
  name: 'Julie Park',
  nameKo: { ko: '박주리', en: 'Julie Park' }, // 헤더에서 이름 옆에 작은 글씨로 표시
  label: { ko: 'AI-native Full-stack Developer, 7년 차 개발자', en: 'AI-native Full-stack Developer, 6+ years' },
  headline: {
    ko: '아이디어 하나로\n서비스 하나를,\n혼자서도 끝까지 만듭니다.',
    en: 'From idea\nto live service,\nbuilt solo, end to end.',
  }, // \n 위치에서 줄바꿈 (세 줄 고정)
  intro: [
    {
      ko: '기획, UI/UX, 개발, 배포, 알리기까지. AI와 역할을 나눠 빠르게 만들고, 결정과 책임은 제가 집니다.',
      en: 'Developer with 6+ years of building and running e-commerce services — a B2C shop, a B2B shop, and an internal ERP. Started on the frontend; now I ship full-stack work with AI, and I own every decision and result.',
    },
  ],
  email: 'wnfl2828@gmail.com', // Contact 버튼·푸터 [복사]로 클립보드에 복사. 비어 있으면 숨김
  github: 'https://github.com/julie-park-dev', // Contact 띠 아이콘 링크, Ask Julie 답변 근거. 비어 있으면 숨김
  linkedin: 'https://www.linkedin.com/in/julie-park-dev/', // 위와 같음
  siteRepo: 'https://github.com/julie-park-dev/portfolio', // 푸터 "이 사이트 코드", Ask Julie 답변 근거
  resume: '/resume.pdf', // public/resume.pdf 가 없으면 버튼이 숨겨짐
  updated: { ko: '2026.12', en: 'Dec 2026' }, // 푸터 "마지막 업데이트"
}

// 홈 섹션 순서와 제목 위 작은 라벨. id 는 헤더 메뉴·주소(#id) 에 쓰임
export const sections = {
  about: { id: 'about', label: '01 / About' },
  career: { id: 'career', label: '02 / Career' },
  how: { id: 'how', label: '03 / How I work' },
  projects: { id: 'projects', label: '04 / Projects' },
  skills: { id: 'skills', label: '05 / Skills' },
  writing: { id: 'writing', label: '06 / Writing' }, // 글(posts)을 다시 넣으면 contact 라벨을 07 로
  contact: { id: 'contact', label: '06 / Contact' },
}

// 메인 라벨 아래: 이름(굵게) 다음 줄에 역할(영어, 진하게), 그 아래 이 문구(회색)
export const aboutRole = 'AI-native Full-stack Developer'
export const aboutLine = { ko: '박주리 · 7년 차 개발자', en: 'Frontend to full stack, 6+ years' }

// 메인 오른쪽 AI 창: 실제 작업 기록을 재구성한 대화 (who: 'me' | 'AI')
export const heroScript = [
  { who: 'me', text: { ko: '포폴 카드에 이미지 6개를 연결해 줘', en: 'Link six images to the portfolio cards' } },
  { who: 'AI', text: {
    ko: '먼저 조사했어요. 바뀔 파일 2개, 미니앱은 건드리지 않습니다. 진행할까요?',
    en: 'Checked first. Two files will change, mini apps stay untouched. Proceed?',
  } },
  { who: 'me', text: { ko: '승인. 증빙 이미지는 커밋하지 마', en: "Approved. Don't commit the screenshots" } },
  { who: 'AI', text: { ko: '반영 완료. 커밋 3070959, 미리보기 배포 ✓', en: 'Done. Commit 3070959, preview deployed ✓' } },
]

// AI 창 질문 영역의 추천 질문 (ASK_ENABLED 가 true 일 때만 보임)
export const askSuggestions = [{ ko: '가장 큰 프로젝트는?', en: 'What is the biggest project?' }, { ko: 'AI를 어떻게 써요?', en: 'How does Julie use AI?' }, { ko: '백엔드 경험은?', en: 'Any backend experience?' }]

// 메인 Built with 줄 (도구 이름만, 로고 없음)
export const builtWith = {
  ai: ['Claude Code', 'Claude', 'Claude API', 'Gemini API'],
  ship: ['GitHub Actions', 'Supabase', 'Cloudflare Pages', 'Vercel'],
}

// Ask Julie 근거용 문장 (화면 표시 없음)
export const aiTools = {
  ko: 'ChatGPT 등 여러 AI 도구를 비교해 써 보고, 기획과 개발은 Claude를 주력으로 씁니다.',
  en: 'Compared several AI tools, including ChatGPT. Uses Claude as the main tool for planning and development.',
}

// 숫자 데이터 (홈 화면에서는 빠짐. Ask Julie 근거로 남겨 둠)
export const stats = [
  { value: { ko: '17만 명', en: '170,000' }, desc: { ko: '유형 테스트 누적 사용자', en: 'total users of the personality quiz' } },
  { value: { ko: '9개', en: '9' }, desc: { ko: '미니앱 7일 제작', en: 'mini apps built in 7 days' } },
  { value: { ko: '3개월', en: '3 months' }, desc: { ko: '백엔드 전환 후 신규 기능 3건', en: '3 new features shipped after moving to backend' } },
  { value: { ko: '7년 차', en: '6+ years' }, desc: { ko: '프론트엔드에서 풀스택으로', en: 'from frontend to full stack' } },
]

// 숫자 줄 아래 "AI와 일하는 방식" 4단계
export const aiWorkLabel = { ko: '작업 흐름', en: 'Workflow' }
export const aiWorkTitle = { ko: 'AI와 일하는 방식', en: 'How I work with AI' }
export const aiWorkSteps = [
  { title: { ko: '기획', en: 'Plan' }, desc: {
    ko: 'AI와 기획 방향과 화면 시안을 여러 개 내고, 고르는 건 제가 합니다',
    en: 'Explore directions and screen drafts with AI. I make the final call.',
  } },
  { title: { ko: '조사', en: 'Investigate' }, desc: {
    ko: '코드를 바꾸기 전에 먼저 조사하고 멈춥니다. 승인 후에만 수정합니다',
    en: 'Investigate first, then stop. Change code only after approval.',
  } },
  { title: { ko: '구현', en: 'Build' }, desc: {
    ko: '기획 대화와 코딩 작업을 나눠, 바뀌면 안 되는 범위를 먼저 정합니다',
    en: 'Keep planning and coding sessions separate. Define what must not change first.',
  } },
  { title: { ko: '점검', en: 'Check' }, desc: {
    ko: '비밀값, 공개 범위, 빌드를 직접 확인하고 배포합니다',
    en: "Check secrets, what's public, and the build by hand before deploying.",
  } },
]
// 4단계 아래 "이 사이트를 만든 과정 보기 →" 링크 주소. 비어 있으면 숨김 (5단계에서 '/how')
export const howPageLink = ''

export const careerIntro = {
  label: { ko: '경력', en: 'Career' },
  title: { ko: '퍼블리셔에서 풀스택까지', en: 'From HTML/CSS to full stack' },
  text: {
    ko: '2020년 2월 퍼블리셔로 입사해 2024년부터 React 프론트엔드를, 2026년 9월부터 백엔드와 DB까지 맡고 있습니다.',
    en: 'Joined in February 2020 to build UI in HTML/CSS. Moved to React in 2024, then added backend and database work in September 2026.',
  },
  mobileText: {
    ko: '자동차 부품 이커머스에서 B2C 쇼핑몰, B2B, ERP를 맡고 있습니다.',
    en: 'Works on a B2C shop, a B2B shop, and an ERP at an automotive parts e-commerce company.',
  }, // 768px 미만에서 text·note 대신 이 한 줄
  note: {
    ko: '회사 지원 Claude Max로 업무 전반에 AI를 활용하고, 작업 방식·맥락·인수인계 문서를 만들어 팀원 4명과 공유했습니다.',
    en: 'I use Claude Max (provided by the company) in daily work, and wrote the workflow, context, and handover docs now shared with four teammates.',
  }, // 소개 아래 한 줄. 비면 숨김
  start: {
    ko: '2019년 10월 웹 퍼블리셔로 개발 경력 시작',
    en: 'Started a development career in October 2019, building web UI in HTML/CSS',
  }, // 화면에는 안 나오고 Ask Julie 만 읽음 (careerIntro 를 통째로 전달)
}

// 경력 섹션 맨 위 세로 타임라인 (오래된 것부터, 최근일수록 점 색이 진함)
export const careerTimeline = [
  { date: { ko: '2019.10', en: 'Oct 2019' }, title: { ko: '웹 퍼블리셔로 시작', en: 'Started in web UI development' }, desc: {
    ko: '홈쇼핑 회사(계약직)에서 자사몰 2곳의 PC·모바일 화면을 혼자 퍼블리싱했고, 계약을 1개월 연장했습니다.',
    en: 'Built desktop and mobile UI for two online shops as a solo contractor at a home-shopping company.',
  } },
  { date: { ko: '2020.02', en: 'Feb 2020' }, title: { ko: '퍼블리셔로 입사', en: 'Joined as a UI developer' }, desc: {
    ko: '자동차 부품 이커머스에서 JSP 기반 쇼핑몰 퍼블리싱, Adobe XD 시안 제작, jQuery로 UI 개선을 맡았습니다.',
    en: 'Joined an automotive parts e-commerce company. Built UI for a JSP shop, designed mockups in Adobe XD, and improved UI with jQuery.',
  } },
  { date: '2024', title: { ko: 'React 프론트엔드 전환', en: 'Moved to React' }, desc: {
    ko: 'React 화면 개발을 시작하고, 2025년 쇼핑몰 React 리뉴얼에서 게시판과 마이페이지를 직접 개발했습니다.',
    en: 'Started building screens in React. Built the board pages and the My Page section for the 2025 React rebuild of the shop.',
  } },
  { date: '2026', title: { ko: '운영 요청 처리 표준화', en: 'Standardized support requests' }, desc: {
    ko: '반복 요청을 SQL 모음으로 표준화해 건당 처리 시간을 30분~1시간에서 약 15분으로 줄였습니다.',
    en: 'Turned repeat requests into a SQL library. Cut handling time from 30–60 minutes to about 15 minutes per request.',
  } },
  { date: { ko: '2026.09', en: 'Sep 2026' }, title: { ko: '풀스택 전환', en: 'Moved to full stack' }, desc: {
    ko: 'Java, Spring Boot, SQL Server 저장 프로시저까지 맡아 3개월간 신규 기능 3건을 개발했습니다.',
    en: 'Took on Java, Spring Boot, and SQL Server stored procedures. Built three new features in three months.',
  } },
  { date: { ko: '2026.10', en: 'Oct 2026' }, title: { ko: '비회원 구매 오픈', en: 'Launched guest checkout' }, desc: {
    ko: '프론트엔드, 백엔드, DB까지 혼자 개발. 화면 17종, API 20개. 오픈 후 2개월간 장애 0건.',
    en: 'Built the frontend, backend, and database solo: 17 screens and 20 APIs. Zero incidents in the first two months.',
  } },
]
// 경력 카드 묶음 제목. 화면에서 뒤에 " N건" 을 붙임 (PC 소제목, 768px 미만 접기 제목 공통)
export const careerCardsTitle = { ko: '자동차 부품 이커머스 · 주요 프로젝트', en: 'Key projects at an automotive parts e-commerce company' }

export const careers = [
  {
    tag: { ko: '신규 기능, 2026', en: 'New feature, 2026' },
    title: { ko: '비회원 구매와 주문조회', en: 'Guest checkout and order lookup' },
    problem: {
      ko: '회원가입을 해야만 구매할 수 있어 구매 문턱이 높았습니다.',
      en: 'Customers had to sign up before buying, which raised the barrier to purchase.',
    },
    action: {
      ko: '기획팀 기획서를 바탕으로 프론트엔드, 백엔드, DB까지 혼자 개발했습니다. 회원 전용이던 장바구니, 주문, 결제 흐름에 비회원 경로를 추가하고, 미결 안건 12건을 의사결정표로 정리해 확정했습니다. 화면 17종과 API 20개를 설계, 구현했습니다.',
      en: "Built the frontend, backend, and database solo from the planning team's spec. Added a guest path to the members-only cart, order, and payment flows. Settled 12 open issues with a decision table. Designed and built 17 screens and 20 APIs.",
    },
    result: {
      ko: '4주 만에 운영 배포. 2026.10 오픈 후 2개월간 장애 0건. 단위 테스트 134개, 기존 회원 흐름은 변경 없이 유지했습니다.',
      en: 'Shipped to production in four weeks. Zero incidents in the two months after the October 2026 launch. Kept the existing member flow intact and covered the work with 134 unit tests.',
    },
  },
  {
    tag: { ko: '신규 기능, 2026', en: 'New feature, 2026' },
    title: { ko: '차량번호 없이 차량등록', en: 'Vehicle registration without a plate number' },
    problem: {
      ko: '차량번호 조회가 안 되는 고객은 맞는 부품을 찾지 못했습니다.',
      en: 'Customers whose plate lookup failed could not find parts that fit.',
    },
    action: {
      ko: '브랜드부터 등급까지 4단계 선택 기능을 화면, API, DB까지 단독으로 개발했습니다.',
      en: 'Built a four-step picker, from brand to trim, solo across UI, API, and database.',
    },
    result: {
      ko: '착수 1개월 만에 운영 배포. 기획 테스트 메모 12건을 모두 반영했습니다.',
      en: 'Shipped to production one month after starting. Resolved all 12 issues raised in QA.',
    },
  },
  {
    tag: { ko: '동시성, 2026', en: 'Concurrency, 2026' },
    title: { ko: '선착순 쿠폰 발급', en: 'First-come, first-served coupons' },
    problem: {
      ko: '몇 초에 몰리는 요청에서 수량 초과와 중복 발급 위험이 있었습니다.',
      en: 'Requests arriving within seconds risked over-issuing and duplicate coupons.',
    },
    action: {
      ko: '잠금 안에서 최종 판정하고 잠금 전 조회로 사전 차단하는 구조를 설계했습니다.',
      en: 'Designed a two-step check: filter requests before the lock, then make the final decision inside it.',
    },
    result: {
      ko: '운영 회차마다 약 3초 안에 마감, 중복 0건. 천만 행대 테이블의 전체 스캔을 운영 반영 전에 찾아 고쳤습니다.',
      en: 'Each coupon drop closes in about three seconds with zero duplicates. Found and fixed a full table scan on tens of millions of rows before release.',
    },
  },
  {
    tag: { ko: '장애 대응, 2026', en: 'Incident response, 2026' },
    title: { ko: '로그인 토큰 갱신 오류', en: 'Login token refresh bug' },
    problem: {
      ko: '오랜만에 접속하면 내 차량이 선택되지 않았습니다.',
      en: 'Returning customers could not select their saved vehicle after a long break.',
    },
    action: {
      ko: '프론트 문제로 보이던 현상을 서버 인증 처리까지 추적해 선제 갱신을 추가했습니다.',
      en: 'Traced what looked like a frontend bug to server-side authentication. Added early token refresh.',
    },
    result: {
      ko: '분석부터 운영 반영까지 1일. 재현 방법을 만들어 확인 시간을 5분 이내로 줄였습니다.',
      en: 'Went from analysis to production in one day. Built a repro that cut verification to under five minutes.',
    },
  },
  {
    tag: { ko: '협업, 2024 ~ 2025', en: 'Collaboration, 2024 – 2025' },
    title: { ko: '쇼핑몰 전면 리뉴얼', en: 'Full shop rebuild' },
    problem: { ko: '기존 JSP 기반 쇼핑몰을 React로 전환해야 했습니다.', en: 'The JSP-based shop had to move to React.' },
    action: {
      ko: '사내 유일한 프론트엔드 담당으로 외주 개발사와 주 1~2회 조율하고, 게시판과 마이페이지는 직접 개발했습니다.',
      en: 'Worked as the only in-house frontend developer. Synced with the outsourced team once or twice a week. Built the board pages and the My Page section directly.',
    },
    result: {
      ko: '오픈 후 외주 산출물을 인수해 사내에서 운영하고 있습니다.',
      en: 'Took over the outsourced code after launch. The shop now runs in-house.',
    },
  },
  {
    tag: { ko: '운영 표준화, 2026', en: 'Operations, 2026' },
    title: { ko: '운영 요청 처리 절차', en: 'Support request playbook' },
    problem: { ko: '데이터 수정 요청 처리가 담당자 경험에 의존했습니다.', en: 'Data-fix requests depended on whoever had the experience.' },
    action: {
      ko: '유형별 처리 절차 12종과 검증된 SQL, 복구 쿼리를 만들었습니다.',
      en: 'Wrote 12 procedures by request type, with verified SQL and rollback queries.',
    },
    result: {
      ko: '반복 요청을 SQL 모음으로 표준화해 건당 처리 시간을 30분~1시간에서 약 15분으로, 하루 처리량을 5~6건에서 15건 이상으로 늘렸습니다. 약 1만 개 업체 계정의 잔액을 점검해 불일치를 찾아 바로잡았습니다.',
      en: 'Cut handling time from 30–60 minutes to about 15 minutes per request. Raised daily throughput from 5–6 requests to 15+. Audited balances across about 10,000 business accounts and fixed the mismatches found.',
    },
  },
]

export const workLabel = { ko: '일하는 방식', en: 'How I work' }
export const workTitle = { ko: 'AI에 맡기는 것과 직접 하는 것을 나눕니다', en: 'What goes to AI, and what stays with me' }

export const rules = [
  { title: { ko: '조회 먼저, 수정은 승인 후.', en: 'Look first, change after approval.' }, desc: { ko: '원인을 확인하기 전에는 코드를 고치지 않습니다.', en: 'No code changes until the cause is confirmed.' } },
  { title: { ko: '운영 실행은 사람이.', en: 'Humans own production.' }, desc: {
    ko: 'SQL 초안은 AI가 쓰고 테스트 DB에서 먼저 실행한 뒤, 운영 실행은 직접 판단합니다.',
    en: 'AI drafts SQL, which runs on a test database first. Production runs are a human decision.',
  } },
  { title: { ko: '복구 쿼리를 먼저 씁니다.', en: 'Write the rollback first.' }, desc: { ko: '쓰기 작업 전에 되돌릴 방법을 준비합니다.', en: 'Prepare a way back before changing any data.' } },
  { title: { ko: '바뀌는 것과 바뀌지 않는 것을 적습니다.', en: 'List what changes and what stays the same.' }, desc: { ko: '변경 범위를 명시하고 회귀 항목을 테스트에 넣습니다.', en: 'State the scope and add regression items to the tests.' } },
  { title: { ko: '인수인계 파일로 잇습니다.', en: 'Hand off through files.' }, desc: {
    ko: '세션이 바뀌어도 작업이 이어지게 다음 작업과 결과를 기록합니다.',
    en: 'Record next steps and results so work carries over to the next session.',
  } },
]

export const rulesNote =
  {
    ko: '규칙은 실패에서 나왔습니다. AI가 세운 설계가 기존 흐름과 맞지 않았던 뒤로 기존 프로시저를 먼저 읽고 설계하고, 첫 실행에서 실패한 SQL 뒤로 테스트 DB 선실행을 규칙으로 두었습니다.',
    en: 'These rules came from failures. One AI design clashed with an existing flow, so existing procedures are now read first. One SQL script failed on its first run, so every script now runs on a test database first.',
  }

export const sideLabel = { ko: '사이드 프로젝트', en: 'Side projects' }
export const sideTitle = { ko: '직접 기획하고 배포한 것들', en: 'Planned, built, and shipped' }

// 새 프로젝트 추가: 항목 하나 + 캡처를 public/portfolio/ 에 넣고 image 에 경로 지정
// image 가 없으면 캡처 자리에 프로젝트 이름만 표시
// featured: true 면 홈에도 표시, false 면 /projects 에만 표시. 홈과 /projects 순서는 이 배열 순서
// 홈은 앞의 4개만 featured (데스크톱 2×2, 빈칸 없음). 5~8번은 홈 "더 보기" 줄과 /projects 에만
// demo(사이트), repo(코드), blog(제작기) 는 값이 있을 때만 링크로 표시
// repo 는 공개 저장소가 있는 프로젝트만. 카드, 상세 페이지, Ask Julie 가 같은 값을 씀
// badge 는 이름 옆 작은 배지(예: '운영 중'). 비어 있으면 숨김
// me(내가 결정한 일), ai(AI가 한 일)는 설명 아래 두 줄(결정 줄 먼저). 빈 값이면 그 줄 숨김
export const sideProjects = [
  toastProject,
  {
    id: 'motion',
    name: { ko: '모션 스터디 갤러리', en: 'Motion Study Gallery' },
    description:
      {
        ko: '코드로 만든 모션 작품을 감상하고, 작품마다 제작 프롬프트와 응용 템플릿을 복사해 나만의 버전으로 다시 만들 수 있는 갤러리입니다.',
        en: "A gallery of motion pieces made with code. Copy each piece's prompt or template and remake it your way.",
      },
    design: {
      ko: '빌드 없는 정적 사이트로 만들고, 작품은 원본 HTML을 고치지 않고 iframe으로 띄우며, 프롬프트는 작품마다 파일로 관리해 공개용 사본만 내보내게 했습니다.',
      en: 'Built as a static site with no build step. Runs each piece in an iframe with its original HTML untouched. Keeps prompts in one file per piece and publishes only the public versions.',
    },
    stack: 'HTML, CSS, Vanilla JS',
    demo: 'https://cherryplan-motion.vercel.app/',
    image: '/portfolio/motion.png',
    ai: '',
    me: '',
    featured: true,
  },
  {
    id: 'quiz',
    name: { ko: '캐릭터 유형 테스트', en: 'Character Quiz' },
    description: {
      ko: '영화 캐릭터 매칭 유형 테스트를 5일 만에 만들어 누적 사용자 17만 명 이상을 기록했습니다(Google Analytics, 2026.01~12).',
      en: 'Built a movie character quiz in five days. Reached 170,000+ total users (Google Analytics, Jan–Dec 2026).',
    },
    design: {
      ko: '화면 흐름과 점수 구조를 먼저 정하고, 공유하고 싶은 결과 문구를 중심으로 설계했습니다. 제작 과정을 올린 X 게시물은 조회 108만 회를 기록했습니다.',
      en: 'Set the screen flow and scoring first, then designed around results people want to share. The making-of post on X reached 1.08 million views.',
    },
    stack: 'React, TypeScript, Vite, Vercel',
    demo: 'https://the-kings-warden2.vercel.app/',
    image: '/portfolio/quiz.png',
    ai: { ko: '화면 코드, 결과 계산 로직', en: 'UI code, result scoring logic' },
    me: { ko: '문항과 결과 유형 설계, 공유 흐름, X 홍보', en: 'Questions and result types, sharing flow, promotion on X' },
    featured: true,
  },
  {
    id: 'ticket',
    name: { ko: '티켓 오픈 캘린더', en: 'Ticket Open Calendar' },
    description: {
      ko: '예매처 3곳에서 공연 72개, 일정 257건을 매일 자동 수집하는 캘린더를 만들었습니다(2026.12 기준).',
      en: 'Built a calendar that collects ticket on-sale dates from three ticketing sites every day. Covers 72 shows and 257 dates (as of December 2026).',
    },
    badge: { ko: '운영 중', en: 'Live' },
    design: {
      ko: '서비스 키는 배포 비밀값에만 두고, 화면은 공개 키와 행 수준 보안으로 읽기만 하도록 했습니다.',
      en: 'Keeps the service key in deployment secrets only. The page reads data with a public key and row-level security.',
    },
    stack: 'Node.js, GitHub Actions, Supabase',
    demo: 'https://encore-planner.pages.dev/',
    demoLabel: { ko: '사이트 (가상 데이터 데모)', en: 'Live site (sample-data demo)' },
    repo: 'https://github.com/julie-park-dev/ticket-open-calendar',
    image: '/portfolio/ticket.png',
    ai: { ko: '예매처별 수집기 코드', en: 'Scrapers for each ticketing site' },
    me: { ko: '수집 대상, 일정 표시 규칙, 자동 수집 주기', en: 'What to collect, how dates are shown, how often it runs' },
    featured: true,
  },
  {
    id: 'shorts',
    name: { ko: '영상 분석 파이프라인', en: 'Video Analysis Pipeline' },
    description: {
      ko: '채널을 스캔해 이슈 점수를 매기고, 자막과 댓글로 쇼츠 구간을 AI로 분석하도록 만들었습니다. 자동 생성한 쇼츠 최고 조회수 5만 회를 기록했습니다.',
      en: 'Scans channels, scores trending topics, and finds Shorts clips with AI from captions and comments. The top auto-generated Short reached 50,000 views.',
    },
    design: {
      ko: '예약 실행, 알림, 결과 사이트 자동 배포까지 한 흐름으로 묶었습니다.',
      en: 'Connected scheduled runs, alerts, and result-site deployment in one flow.',
    },
    stack: 'Python, LLM API, GitHub Actions',
    demo: '',
    image: '',
    ai: { ko: '파이프라인 코드, 영상 분석', en: 'Pipeline code, video analysis' },
    me: { ko: '채널 선정 기준, 자동 실행 구조', en: 'Channel selection criteria, automation design' },
    featured: false,
  },
  {
    id: 'picbti',
    name: { ko: '픽BTI', en: 'PicBTI' },
    description: {
      ko: '이미지 분석과 음성 합성을 하나의 흐름으로 연결했습니다.',
      en: 'Connected image analysis and speech synthesis in one flow.',
    },
    design: '',
    stack: '',
    demo: 'https://pic-bti.netlify.app/',
    image: '/portfolio/pick.png',
    ai: { ko: '사진 분석, 음성 기능 연결', en: 'Photo analysis, voice integration' },
    me: { ko: '결과 문구 톤, 공유 흐름', en: 'Tone of the result copy, sharing flow' },
    featured: false,
  },
]

// 홈의 "더 보기" 줄 (/projects 로 가는 링크). 뒤에 featured: false 항목 이름이 자동으로 붙음
// featured: false 항목이 하나도 없으면 홈에서 숨김
// 사이드 프로젝트 상세 페이지 (/projects/:id). 키는 sideProjects 의 id 와 같게. 빈 값('' 또는 [])은 화면에서 숨김
export const caseStudies = {
  toast: toastCaseStudy,
  quiz: {
    title: { ko: '캐릭터 유형 테스트', en: 'Character Quiz' },
    summary: {
      ko: '작품 속 캐릭터 5유형 중 나와 맞는 유형을 찾아 주는 테스트로, 누적 사용자 17만 명 이상을 기록했습니다.',
      en: 'A quiz that matches you with one of five movie characters. Reached 170,000+ total users.',
    },
    image: '/portfolio/quiz.png',
    overview: [
      { label: { ko: '기간', en: 'When' }, value: {
        ko: '기획 포함 5일, 개발 3일(2026.02.22 ~ 02.24, 커밋 31개)',
        en: '5 days with planning, 3 days of development (Feb 22–24, 2026, 31 commits)',
      } },
      { label: { ko: '역할', en: 'Role' }, value: {
        ko: '기획, 문항·결과 설계, 개발, 배포, 홍보 전부 혼자',
        en: 'Planning, questions and results, development, deployment, and promotion, all solo',
      } },
      {
        label: { ko: '기술', en: 'Stack' },
        value: 'React 18, TypeScript, Vite 5, Tailwind CSS v3, React Router, Firebase(Firestore), Google Analytics, Vercel',
      },
      { label: { ko: '상태', en: 'Status' }, value: { ko: '운영 중 (사이트 접속 가능, 2026.12 확인)', en: 'Live (checked December 2026)' } },
    ],
    demo: 'https://the-kings-warden2.vercel.app/',
    why: {
      ko: '영화를 본 관객이 자기와 닮은 캐릭터를 찾아보고 결과를 공유하며 놀 수 있게 만들고 싶었습니다.',
      en: 'Made for moviegoers to find the character most like them, then share and compare results.',
    },
    decisions: [
      {
        title: { ko: '동점이면 마지막 선택 우선', en: 'Break ties with the last answer' },
        body: {
          ko: '선택지마다 유형 점수를 2~3점 더하고, 최고 점수가 같으면 마지막에 고른 유형을, 그래도 같으면 정해 둔 순서를 따르게 했습니다.',
          en: 'Each option adds 2–3 points to a type. Ties go to the last chosen type, then to a fixed order.',
        },
      },
      {
        title: { ko: '참여 흐름을 단계별로 측정', en: 'Measure each step' },
        body: {
          ko: '테스트 시작, 문항 응답, 테스트 완료, 결과 유형을 Google Analytics 이벤트로 남겼습니다.',
          en: 'Logged quiz start, answers, completion, and result type as Google Analytics events.',
        },
      },
      {
        title: { ko: '참여자 수는 한 세션에 한 번만', en: 'Count each player once per session' },
        body: {
          ko: '결과 화면에서 Firestore 참여자 수를 1 올리되, 같은 브라우저 세션에서는 다시 올리지 않게 했습니다.',
          en: 'The result screen adds one to a Firestore counter. The same browser session never counts twice.',
        },
      },
    ],
    aiSplit: {
      ai: { ko: '화면 코드, 결과 계산 로직', en: 'UI code, result scoring logic' },
      me: {
        ko: '문항과 결과 유형 설계, 결과 문구, 공유 흐름, X 홍보',
        en: 'Questions and result types, result copy, sharing flow, promotion on X',
      },
      how: {
        ko: '문항과 점수 구조를 먼저 정해 넘기고, AI가 만든 화면을 직접 테스트하며 고쳤습니다.',
        en: 'Fixed the questions and scoring first and handed them over. Tested the AI-built screens by hand and corrected them.',
      },
    },
    features: [
      {
        ko: '인트로, 10문항(문항당 선택지 4개), 결과 분석 로딩, 결과 화면 순서',
        en: 'Intro, 10 questions with four options each, a loading screen, then the result',
      },
      { ko: '진행률 표시(현재 문항 / 전체 문항)', en: 'Progress indicator (current / total questions)' },
      {
        ko: '캐릭터 5유형 결과: 이미지, 한 줄 타이틀, 설명, 공유용 문구',
        en: 'Five character results with an image, a one-line title, a description, and share text',
      },
      { ko: '결과 문구 복사, 다시 테스트하기', en: 'Copy the result text, retake the quiz' },
      { ko: '누적 참여자 수 표시', en: 'Total player count' },
      {
        ko: '모바일 우선 레이아웃(최대 폭 480px, 터치 영역 44px)',
        en: 'Mobile-first layout (480px max width, 44px touch targets)',
      },
    ],
    troubles: [],
    results: [
      {
        ko: '누적 사용자 17만 명 이상 (Google Analytics, 2026.01~12)',
        en: '170,000+ total users (Google Analytics, Jan–Dec 2026)',
      },
      { ko: '제작 과정을 올린 X 게시물 조회 108만 회', en: '1.08 million views on the making-of post on X' },
    ],
  },
  ticket: {
    title: { ko: '티켓 오픈 캘린더', en: 'Ticket Open Calendar' },
    summary:
      {
        ko: '예매처 3곳의 콘서트 티켓 오픈 공지를 자동으로 모아, 선예매·일반 예매·취소 마감 일정을 한 캘린더로 보여 주는 서비스입니다.',
        en: 'Collects concert ticket notices from three ticketing sites automatically. Shows presales, general sales, and cancellation deadlines in one calendar.',
      },
    image: '/portfolio/ticket.png',
    overview: [
      { label: { ko: '기간', en: 'When' }, value: { ko: '2026.12.08 ~ 2026.12.14 (7일, 커밋 65개)', en: 'Dec 8–14, 2026 (7 days, 65 commits)' } },
      { label: { ko: '역할', en: 'Role' }, value: { ko: '기획, 개발, 배포, 운영 혼자', en: 'Planning, development, deployment, and operations, all solo' } },
      {
        label: { ko: '기술', en: 'Stack' },
        value:
          {
            ko: 'HTML, CSS, Vanilla JavaScript(빌드 없음), Node.js 20(외부 의존성 없는 수집기), Supabase(PostgreSQL, RLS, Auth), GitHub Actions, Cloudflare Pages',
            en: 'HTML, CSS, Vanilla JavaScript (no build), Node.js 20 (scrapers with no dependencies), Supabase (PostgreSQL, RLS, Auth), GitHub Actions, Cloudflare Pages',
          },
      },
      { label: { ko: '상태', en: 'Status' }, value: { ko: '운영 중 (하루 4회 자동 수집)', en: 'Live (collects data four times a day)' } },
    ],
    demo: 'https://encore-planner.pages.dev/',
    links: [{ label: { ko: '사이트 보기 (가상 데이터 데모)', en: 'Visit site (sample-data demo)' }, href: 'https://encore-planner.pages.dev/', primary: true }],
    why: {
      ko: '예매처마다 오픈 일정과 취소표 일정을 따로 확인해야 하는 게 번거로워서, 한 화면에 모아 보려고 만들었습니다.',
      en: 'Checking each ticketing site for sale and cancellation dates was tedious. Built one screen for all of them.',
    },
    decisions: [
      {
        title: { ko: '서비스 키는 비밀값에만, 화면은 읽기만', en: 'Keep the service key secret, make the page read-only' },
        body: {
          ko: 'service 키는 GitHub Actions 비밀값에만 두고, 화면에는 공개 키만 넣었습니다. 행 수준 보안(RLS)으로 화면용 테이블 6개만 누구나 읽게 하고, 쓰기는 관리자 계정만 가능하게 했습니다.',
          en: 'Stored the service key only in GitHub Actions secrets and gave the page a public key. Row-level security (RLS) opens six display tables for reading. Only the admin account can write.',
        },
      },
      {
        title: { ko: '예매처마다 수집기를 따로', en: 'One scraper per ticketing site' },
        body: {
          ko: '예매처마다 페이지 구조가 달라 수집기를 파일 단위로 나눴습니다. 한 곳이 실패해도 나머지는 계속 수집하고, 모든 수집기에 DB에 쓰지 않는 시험 실행과 저장한 표본 재사용 옵션을 두어 예매처에 요청을 다시 보내지 않고 파서를 고칠 수 있게 했습니다.',
          en: "Split scrapers by file because each ticketing site's pages differ. If one fails, the others keep running. Added dry runs and saved samples, so parser fixes need no new requests to ticketing sites.",
        },
      },
      {
        title: { ko: '같은 공연은 합치고, 애매하면 사람이 판단', en: 'Merge duplicates, leave unclear cases to a person' },
        body: {
          ko: '공연장 이름, 첫 공연일, 제목 유사도로 같은 공연을 판정해 확실하면 자동으로 합치고, 애매하면 관리자 화면의 합치기 후보로 올리게 했습니다.',
          en: 'Matches shows by venue, first date, and title similarity. Clear matches merge automatically. Unclear ones go to a review list on the admin page.',
        },
      },
      {
        title: { ko: '예매처 요청은 최소로', en: 'Keep ticketing site requests low' },
        body: {
          ko: '새 공지만 상세를 읽고, 요청 사이에 2초 간격을 두었습니다.',
          en: 'Reads details only for new notices and waits two seconds between requests.',
        },
      },
      {
        title: { ko: '스키마는 마이그레이션 파일로', en: 'Manage the schema in migration files' },
        body: {
          ko: '다른 서비스와 같이 쓰는 DB라 기존 객체를 덮어쓰는 SQL을 쓰지 않았습니다. 새 컬럼이 아직 없어도 화면과 수집기가 멈추지 않게 폴백을 넣었습니다.',
          en: 'Shares its database with another service, so no SQL overwrites existing objects. Added fallbacks so the page and scrapers keep working before new columns exist.',
        },
      },
    ],
    aiSplit: {
      ai: { ko: '예매처별 수집기 코드', en: 'Scrapers for each ticketing site' },
      me: { ko: '수집 대상, 일정 표시 규칙, 자동 수집 주기', en: 'What to collect, how dates are shown, how often it runs' },
      how: {
        ko: '작업 맥락 문서 하나에 구조와 결정 사항을 쌓아 두고, 새 작업은 그 문서를 읽고 이어가게 했습니다. 다음 단계는 제가 보낼 때까지 시작하지 않게 했습니다.',
        en: 'Kept the structure and decisions in one context document. Each new task started by reading it. The next step waited for my go-ahead.',
      },
    },
    features: [
      {
        ko: '예매처 3곳 공지 자동 수집(GitHub Actions 예약 실행)',
        en: 'Automatic collection from three ticketing sites (scheduled GitHub Actions)',
      },
      {
        ko: '월간 캘린더, 날짜순 리스트, 임박한 일정, 모바일 점 캘린더',
        en: 'Monthly calendar, date list, upcoming dates, and a dot calendar for mobile',
      },
      {
        ko: '공연 상세: 회차별 취소 마감, 취소표 지점과 그날까지의 수수료',
        en: 'Show details: cancellation deadline per date, likely ticket-return times, and the fee up to each day',
      },
      { ko: '인기 공연 필터(찜 수·공지 조회수 1,000 이상)', en: 'Popular filter (1,000+ saves or notice views)' },
      {
        ko: '회차 딥링크, 구글 캘린더 링크 복사, .ics 내려받기',
        en: 'Deep links per date, Google Calendar links, and .ics downloads',
      },
      {
        ko: '관리자 화면: 일정 수정, 공연 숨기기, 상품 URL 직접 추가, 합치기 후보 처리',
        en: 'Admin page: edit dates, hide shows, add product URLs, and review merge candidates',
      },
      {
        ko: '하단 방문자 수(브라우저당 하루 1회, 관리자 제외)',
        en: 'Visitor count in the footer (once per browser per day, admin excluded)',
      },
    ],
    troubles: [
      {
        problem: { ko: '로그인한 상태에서 화면이 "불러오는 중…"에서 멈췄습니다.', en: 'The page froze on "Loading…" for logged-in users.' },
        cause: {
          ko: '로그인 상태 변화 콜백 안에서 권한 확인 RPC를 기다리는 동안, 토큰 갱신 잠금과 맞물려 이후 쿼리가 끝없이 대기했습니다.',
          en: 'A permission RPC was awaited inside the auth state callback. It deadlocked with the token refresh lock, so later queries never finished.',
        },
        solution: {
          ko: '권한 확인을 콜백 밖(setTimeout 0)에서 실행하게 바꿔, 로그인 상태에서도 정상으로 불러오게 했습니다.',
          en: 'Moved the permission check out of the callback (setTimeout 0). Pages now load normally when logged in.',
        },
      },
      {
        problem: {
          ko: '첫 수집에서 service 키로도 쓰기가 권한 오류(42501)로 거부됐습니다.',
          en: 'The first run failed to write with a permission error (42501), even with the service key.',
        },
        cause: {
          ko: 'SQL 에디터로 만든 테이블에 역할별 GRANT가 자동으로 붙지 않았습니다.',
          en: 'Tables created in the SQL editor did not get role GRANTs automatically.',
        },
        solution: {
          ko: 'GRANT를 마이그레이션 파일로 명시하고, 테이블을 추가할 때마다 GRANT를 함께 넣는 규칙을 정했습니다.',
          en: 'Added GRANTs to the migration files. Every new table now ships with its GRANT.',
        },
      },
    ],
    results: [{ ko: '공연 72개, 일정 257건 수집 (2026.12 기준)', en: 'Collected 72 shows and 257 dates (as of December 2026)' }],
  },
  motion: {
    title: { ko: '모션 스터디 갤러리', en: 'Motion Study Gallery' },
    summary: {
      ko: '코드로 만든 모션을 브라우저에서 바로 감상하고, 제작 프롬프트를 복사해 나만의 버전으로 다시 만들 수 있는 갤러리입니다.',
      en: 'Watch code-made motion in the browser, then copy the prompt and make your own version.',
    },
    image: '/portfolio/motion.png',
    overview: [
      { label: { ko: '기간', en: 'When' }, value: { ko: '2026.10.07 (하루, 커밋 8개)', en: 'Oct 7, 2026 (1 day, 8 commits)' } },
      { label: { ko: '역할', en: 'Role' }, value: {
        ko: '기획, 크리에이티브 디렉션, 작품 검수와 공개 승인 (커밋 모두 본인)',
        en: 'Planning, creative direction, review and release approval (all commits by Julie)',
      } },
      {
        label: { ko: '기술', en: 'Stack' },
        value: {
          ko: 'HTML, CSS, Vanilla JS(빌드 없음), GSAP core(홈 오프닝, 셀프 호스팅), Playwright(테스트, 미리보기 캡처), ffmpeg, Vercel',
          en: 'HTML, CSS, Vanilla JS (no build), GSAP core (home opening, self-hosted), Playwright (tests, preview capture), ffmpeg, Vercel',
        },
      },
      { label: { ko: '상태', en: 'Status' }, value: { ko: 'v0.1 공개 (2026.10.07), 작품 4점', en: 'v0.1 released (Oct 7, 2026), four pieces' } },
    ],
    demo: 'https://cherryplan-motion.vercel.app/',
    why: {
      ko: 'X에 공유한 모션은 영상으로만 소비되고 제작 방법을 찾기 어려워서, 방문자가 작품을 직접 실행해 보고 프롬프트를 복사해 응용할 수 있는 갤러리로 기획했습니다.',
      en: 'Motion shared on X gets watched as video, and the method is hard to find. Planned a gallery where visitors run each piece and reuse its prompt.',
    },
    decisions: [
      {
        title: { ko: '프레임워크 없이, 빌드 없이', en: 'No framework, no build' },
        body: {
          ko: '페이지가 적고 상호작용이 복사·시트·접기 수준이라 React나 번들러를 쓰지 않았습니다. public 폴더가 그대로 배포됩니다.',
          en: 'The site has few pages and only simple interactions: copy, sheets, and folds. Skipped React and bundlers. The public folder deploys as is.',
        },
      },
      {
        title: { ko: '작품은 원본 그대로 iframe으로', en: 'Show originals in an iframe' },
        body: {
          ko: '작품의 전역 CSS·JS가 사이트 화면과 부딪히지 않도록 작품 파일을 따로 두고 상세 페이지에서 정사각형 iframe으로 띄웠습니다. 배포본은 원본을 그대로 복사합니다.',
          en: 'Global CSS and JS in a piece could clash with the site. Kept each piece in its own file and shows it in a square iframe. The deployed copy matches the original.',
        },
      },
      {
        title: { ko: '복사는 미리 불러오고 3단계로 대비', en: 'Preload the prompt, copy with three fallbacks' },
        body: {
          ko: 'iOS Safari는 클릭 뒤 비동기 요청을 거친 복사를 거부해서, 프롬프트를 페이지 로드 때 미리 받아 두고 클립보드 API, execCommand, 수동 복사 상자 순서로 대비했습니다.',
          en: 'iOS Safari rejects a copy that follows an async request. Prompts load with the page. Copying tries the Clipboard API, then execCommand, then a manual copy box.',
        },
      },
      {
        title: { ko: '검증 안 된 프롬프트는 재현용으로 표시', en: 'Label unverified prompts as recreations' },
        body: {
          ko: '실제 입력 문구와 대조하지 않은 프롬프트는 "재현용 프롬프트"로 표시하고 결과가 다를 수 있다고 안내했습니다. 내부 메모는 공개 사본에 넣지 않았습니다.',
          en: 'Prompts not checked against the original input are labeled as recreation prompts. A note says results may differ. Internal notes stay out of the public copy.',
        },
      },
      {
        title: { ko: '공개 승인한 작품만 공개', en: 'Publish approved pieces only' },
        body: {
          ko: '제작 예정 작품의 번호나 제목이 방문자 브라우저에 보이지 않도록, 공개 레지스트리에는 공개 승인한 작품만 두었습니다.',
          en: 'The public registry lists approved pieces only. Visitors cannot see numbers or titles of upcoming work.',
        },
      },
    ],
    aiSplit: {
      ai: {
        ko: '저장한 프롬프트 원문으로 작품 제작, 사이트 통합과 테스트',
        en: 'Making pieces from saved prompts, site integration, and tests',
      },
      me: {
        ko: '크리에이티브 디렉션 결정, 작품 검수와 공개 승인, 라이선스 선택',
        en: 'Creative direction, review and release approval, license choice',
      },
      how: {
        ko: '작품 하나씩 제작, 브라우저 렌더 확인, 검수, 개선 순서로 진행하고, 제가 승인한 뒤에 다음 작품으로 넘어갔습니다.',
        en: 'Worked one piece at a time: make, check the browser render, review, improve. Moved on only after my approval.',
      },
    },
    features: [
      {
        ko: '갤러리: 화면에 보이는 카드만 반복 영상 미리보기, 미리보기 정지 버튼',
        en: 'Gallery: loops previews only for visible cards, with a stop button',
      },
      { ko: '작품 상세: 정사각형 작품 화면, 재생·정지', en: 'Piece page: square stage with play and pause' },
      {
        ko: '프롬프트 복사(재현용·원본 구분)와 원본 HTML 보기',
        en: 'Copy prompts (recreation or original) and view the source HTML',
      },
      {
        ko: '내 버전 만들기: 몇 칸만 채우면 응용 프롬프트를 미리 보고 복사',
        en: 'Make your own: fill in a few fields, preview the new prompt, and copy it',
      },
      { ko: '녹화 모드(?record=1): 화면 UI 없이 작품만', en: 'Recording mode (?record=1): the piece without any UI' },
      {
        ko: '홈 오프닝 애니메이션, 동작 줄이기 설정이면 정적 화면',
        en: 'Home opening animation, or a still screen when reduced motion is on',
      },
      {
        ko: '카드에서 상세로 이어지는 화면 전환(View Transitions)',
        en: 'Transitions from card to detail page (View Transitions)',
      },
    ],
    troubles: [
      {
        problem: {
          ko: '갤러리용 반복 영상의 처음과 끝 이음새가 어긋났습니다.',
          en: 'Gallery preview loops had a visible seam between the end and the start.',
        },
        cause: {
          ko: '가짜 시계로 캡처하니 첫 장면이 작품이 그려지기 전 상태였고, 화면 갱신이 16ms 간격에서만 일어나 루프 끝 시점(9.000초)을 정확히 찍을 수 없었습니다.',
          en: 'A fake clock captured the first frame before the piece was drawn. Screen updates came only every 16ms, so the exact loop end (9.000s) was missed.',
        },
        solution: {
          ko: '작품의 시간과 화면 갱신을 직접 제어하는 캡처 도구로 바꿔 1/30초씩 한 프레임씩 찍고, 마지막 프레임이 첫 프레임과 픽셀 단위로 같은지 자동으로 확인하게 했습니다.',
          en: 'Switched to a capture tool that controls time and rendering directly. It shoots one frame per 1/30 second and checks that the first and last frames match by pixel.',
        },
      },
      {
        problem: {
          ko: '평범한 중급 휴대폰에서도 첫 방문 오프닝이 축약판으로 나올 수 있었습니다.',
          en: 'Ordinary mid-range phones could get the shortened opening on a first visit.',
        },
        cause: {
          ko: 'CPU 코어 수와 메모리 용량으로 저사양을 추측했는데, 이 값은 애니메이션 성능을 나타내지 못했습니다.',
          en: 'Guessed low-end devices from CPU cores and memory. Neither value reflects animation performance.',
        },
        solution: {
          ko: 'CPU 스로틀링으로 실제 프레임을 재 보고 기기 추측을 없앴습니다. 첫 방문은 전체, 재방문과 데이터 절약 모드만 축약판, 동작 줄이기는 정적 화면으로 정했습니다.',
          en: 'Measured real frames with CPU throttling and removed the device guess. First visits get the full opening. Return visits and data saver get the short one, and reduced motion gets a still screen.',
        },
      },
      {
        problem: { ko: '휴대폰에서 오프닝이 저절로 끊길 수 있었습니다.', en: 'The opening could stop by itself on phones.' },
        cause: {
          ko: '주소창이 접히고 펼쳐질 때도 화면 크기 변경 이벤트가 오는데, 모든 크기 변경에서 오프닝을 건너뛰고 있었습니다.',
          en: 'Phones fire a resize event when the address bar folds. Every resize was skipping the opening.',
        },
        solution: { ko: '화면 폭이 바뀔 때(회전 등)만 건너뛰게 했습니다.', en: 'Skips only when the width changes, such as on rotation.' },
      },
    ],
    results: [],
  },
}

export const sideMore = { ko: '더 보기', en: 'More' }

// UI/UX 전후 비교. 비어 있으면 홈에서 섹션 숨김
// 형식: { title: '', before: '/portfolio/xxx-before.png', after: '/portfolio/xxx-after.png', change: '한 줄 설명' }
export const beforeAfterLabel = 'UI/UX'
export const beforeAfterTitle = { ko: '바꾸기 전과 후', en: 'Before and after' }
export const beforeAfter = []

export const postsLabel = { ko: '쓴 글', en: 'Writing' }
export const postsTitle = { ko: '작업하며 정리한 글', en: 'Notes from the work' }

// url 이 빈 항목은 화면에 표시하지 않음. 전부 비어 있으면 "쓴 글" 섹션 자체가 숨겨짐
export const posts = []

export const skillsTitle = { ko: '실무 스킬과 자격', en: 'Skills and certifications' }

// kind: 'work' 실무 / 'side' 개인 프로젝트. 카드 안에서 줄을 나눠 표시(개인 프로젝트가 없으면 그 줄 숨김). Ask Julie 도 이 목록을 읽음
const w = (name) => ({ name, kind: 'work' })
const sd = (name) => ({ name, kind: 'side' })
export const skillGroups = [
  {
    label: { ko: '프론트엔드', en: 'Frontend' },
    items: [w('React'), w('Recoil'), w('Vite'), w('Tailwind CSS'), sd('TypeScript'), sd('Next.js'), sd('Three.js'), sd('React Three Fiber'), sd('Web Audio API')],
  },
  { label: { ko: '백엔드', en: 'Backend' }, items: [w('Java'), w('Spring Boot'), w('MyBatis'), w('REST API')] },
  { label: 'DB', items: [w('SQL Server'), w({ ko: '저장 프로시저', en: 'Stored Procedures' }), sd('PostgreSQL'), sd('Supabase'), sd('Cloudflare D1')] },
  { label: { ko: '배포·운영', en: 'Deployment & Ops' }, items: [w('Git'), w('Jenkins'), sd('GitHub Actions'), sd('Vercel'), sd('Cloudflare Pages')] },
]

// 자격. 이 순서 그대로 표시(날짜순 정렬 안 함). date 가 비면 날짜 칸 없이. Ask Julie 도 이 목록을 읽음
export const licenses = [
  { name: { ko: '정보처리산업기사', en: 'Industrial Engineer, Information Processing' }, note: '', issuer: { ko: '한국산업인력공단', en: 'HRD Korea' }, date: { ko: '2016.06', en: 'Jun 2016' } },
  { name: 'SQLD', note: '', issuer: { ko: '한국데이터산업진흥원', en: 'Korea Data Agency' }, date: { ko: '2023.04', en: 'Apr 2023' } },
  { name: { ko: '정보처리기사', en: 'Engineer, Information Processing' }, note: { ko: '필기 합격 · 실기 2027 응시 예정', en: 'Written exam passed, practical exam planned for 2027' }, issuer: { ko: '한국산업인력공단', en: 'HRD Korea' }, date: '' },
  { name: { ko: 'ERP정보관리사 2급', en: 'ERP Information Manager, Level 2' }, note: { ko: '회계, 물류, 인사', en: 'Accounting, logistics, HR' }, issuer: { ko: '한국생산성본부', en: 'Korea Productivity Center' }, date: { ko: '2014.06 ~ 2015.05', en: 'Jun 2014 – May 2015' } },
  { name: { ko: '사무자동화산업기사', en: 'Industrial Engineer, Office Automation' }, note: '', issuer: { ko: '한국산업인력공단', en: 'HRD Korea' }, date: { ko: '2015.10', en: 'Oct 2015' } },
  { name: { ko: 'GTQ 1급', en: 'GTQ (Graphic Technology Qualification), Level 1' }, note: '', issuer: { ko: '한국생산성본부', en: 'Korea Productivity Center' }, date: { ko: '2019.09', en: 'Sep 2019' } },
  { name: { ko: '컴퓨터활용능력 2급', en: 'Computer Specialist in Spreadsheet & Database, Level 2' }, note: '', issuer: { ko: '대한상공회의소', en: 'Korea Chamber of Commerce and Industry' }, date: { ko: '2015.08', en: 'Aug 2015' } },
]

// 수료. url 이 있으면 이름에 링크. 홈에서는 Anthropic 과정을 한 줄로 묶어 표시
export const certificates = [
  { name: { ko: 'Google Analytics 개인 자격(GAIQ)', en: 'Google Analytics Individual Qualification (GAIQ)' }, issuer: 'Google', date: { ko: '2026.02', en: 'Feb 2026' }, url: '' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: { ko: '2026.03', en: 'Mar 2026' }, url: 'https://verify.skilljar.com/c/iyb643a9mkrs' },
  { name: 'Claude Code 101', issuer: 'Anthropic', date: { ko: '2026.04', en: 'Apr 2026' }, url: 'https://verify.skilljar.com/c/xzy52i5mavvj' },
  { name: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', date: { ko: '2026.04', en: 'Apr 2026' }, url: 'https://verify.skilljar.com/c/is798rxk68yo' },
  { name: 'Introduction to Claude Cowork', issuer: 'Anthropic', date: { ko: '2026.03', en: 'Mar 2026' }, url: 'https://verify.skilljar.com/c/zj68rjizu9wc' },
  { name: 'Claude 101', issuer: 'Anthropic', date: { ko: '2026.03', en: 'Mar 2026' }, url: 'https://verify.skilljar.com/c/4sggmzss489r' },
]

// {count} 는 apps.js 의 연습용 앱 개수로 바뀜
export const miniApps = {
  ko: '독서 기록, 포모도로, 습관 트래커 등 연습용 앱 {count}개',
  en: '{count} practice apps, including a reading log, a Pomodoro timer, and a habit tracker',
}
