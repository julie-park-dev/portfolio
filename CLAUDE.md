# Julie Park 포트폴리오 — 프로젝트 가이드

## 프로젝트 개요

바이브코딩으로 만든 9개 미니앱을 모아둔 개인 포트폴리오 허브.
Claude Code로 7일 만에 완성. Cloudflare Pages(+ Pages Functions, D1)에 배포.

## 기술 스택

- React 18 + Vite 5
- React Router v6
- Tailwind CSS v3
- 폰트: Pretendard (CDN, index.html)

## 디자인 시스템

### 컬러

| 이름        | 헥스      | 용도                       |
| ----------- | --------- | -------------------------- |
| 체리 핑크   | `#FF6B8A` | 메인 강조, 로고, 버튼      |
| 딥 체리     | `#E84393` | 그라디언트 끝, 태그 텍스트 |
| 소프트 핑크 | `#FFE4EC` | 태그 배경, 카드 강조       |
| 배경        | `#FAFAFA` | 페이지 배경                |
| 텍스트      | `#1A1A2E` | 본문 텍스트                |
| 카드 배경   | `#FFFFFF` | 카드 흰 배경               |

### 규칙

- `rounded-2xl` 기본 (버튼은 `rounded-full`)
- 카드: `shadow-md hover:shadow-xl transition-all`
- hover 이동: `hover:-translate-y-1`
- 폰트: `font-family: 'Pretendard', sans-serif` (index.css에 전역 적용)

## 파일 구조

주요 폴더만. `/` = 포트폴리오 홈, `/apps` = 미니앱 목록.

```
functions/api/          # Pages Functions 진입점 (파일 위치 = 경로). 본체는 server/ 를 불러 onRequest 로 감쌈
├── anthropic.js · ask-julie.js · book-search.js · tmdb.js
└── notion/[[path]].js  # /api/notion/*
server/
├── http.js             # Request → event, 결과 → Response 변환
├── anthropic.js        # AI 일기·무드 트래커 (Gemini 호출, 파일명은 예전 그대로)
├── ask-julie.js        # Ask Julie — 포폴 데이터 기반 Q&A (Gemini)
├── ask-julie-prompt.js # Ask Julie 프롬프트 (ko, en 둘 다 고칠 것)
├── ask-julie-store.js  # Ask Julie 저장소 (D1 / 로컬 메모리)
├── book-search.js      # 도서 검색 프록시 (카카오 책 검색)
├── notion-proxy.js     # Notion API 프록시
└── tmdb.js             # 영화/드라마 검색 프록시
migrations/             # D1 표 (0001_ask_julie.sql)
wrangler.toml           # Pages 설정, D1 바인딩 ASK_DB
src/
├── components/
│   ├── portfolio/      # 포트폴리오 홈 섹션 (HeroAiWindow=Ask Julie 창, BentoProjects, SkillsSection, CareerSection 등)
│   ├── Header.jsx · Footer.jsx · AppCard.jsx   # 미니앱 공통
│   └── NotionSyncButton.jsx · PasswordModal.jsx · MovieModal.jsx · DevDiarySection.jsx
├── pages/
│   ├── PortfolioHome.jsx   # /
│   ├── Projects.jsx · CaseStudy.jsx   # /projects, /projects/:id
│   ├── Apps.jsx            # /apps — 미니앱 카드 + 개발 일지
│   ├── NotFound.jsx
│   └── (미니앱) ReadingLog · MovieLog · Pomodoro · RetroBoard · HabitTracker · Budget · AiDiary · MoodTracker · Dashboard · PicBti · DevLog
├── data/
│   ├── portfolio.js    # 포트폴리오 홈 데이터 (Ask Julie 답변 근거). 글자는 { ko, en }
│   ├── apps.js         # 미니앱 메타데이터 (Single Source of Truth)
│   └── devlog.js · certs.js
├── i18n/               # 언어 전환: index.js(언어 결정·저장·훅), ko.js·en.js(화면 문구), content.js({ ko, en } 풀기)
├── context/PomodoroContext.jsx
├── utils/              # notionSync.js, syncAuth.js
├── App.jsx             # BrowserRouter + Routes
└── index.css           # Tailwind directives + 전역 스타일
public/portfolio/       # 포트폴리오 이미지·캐릭터
vite.config.js          # 로컬 dev에서 book-search·ask-julie 함수 재현
```

## 언어 (KO / EN)

- 결정 순서: `?lang=ko|en` → localStorage `portfolio_lang` → 브라우저 언어(한국어 아니면 영어)
- 포트폴리오 화면(`/`, `/projects`, `/projects/:id`, `/apps`, 404)의 글자는 컴포넌트에 직접 쓰지 말고 `useT()` 사전이나 `usePortfolio()` 데이터로. 미니앱 화면은 한국어만
- `?lang=en` 의 메타·og 태그는 `functions/_middleware.js` 가 서버에서 바꿈 (미리보기 봇은 JS 를 안 돌림). 새 화면 경로를 만들면 `public/_routes.json` 에 추가
- 영어 문구: 동사로 시작(주어 I 는 꼭 필요할 때만), 한 문장 20단어 이하, 가운뎃점 대신 쉼표나 `|`, 회사명 쓰지 않기

## 새 앱 추가하는 방법

1. **`src/data/apps.js`** 에 앱 메타데이터 객체 추가
2. **`src/pages/NewApp.jsx`** 파일 생성 (placeholder 또는 실제 구현)
3. **`src/App.jsx`** 에 import 및 `<Route>` 추가

```js
// apps.js 예시
{
  id: 'new-app',
  emoji: '🎯',
  name: '새 앱 이름',
  description: '한 줄 설명',
  tags: ['태그1', '태그2'],
  difficulty: '⭐',
  path: '/new-app',
  color: '#E8F5E9',
}
```

## localStorage 키 네이밍 규칙

```
portfolio_[앱-id]
```

예시:

- `portfolio_reading-log`
- `portfolio_pomodoro`
- `portfolio_habit-tracker`

## 환경 변수

서버 전용 (Cloudflare Pages 환경변수·비밀값, Production/Preview 각각, `VITE_` 접두사 금지):

```
GEMINI_API_KEY=             # AI 일기·무드 트래커·Ask Julie (gemini-3.6-flash, server/anthropic.js / ask-julie.js)
TMDB_API_KEY=               # 영화/드라마 검색 (tmdb.js)
KAKAO_REST_API_KEY=         # 도서 검색 (카카오 책 검색, book-search.js)
NOTION_TOKEN=               # Notion API 토큰 (notion-proxy.js)
SYNC_PASSWORD=              # 노션 동기화·AI·Ask Julie 질문 기록 조회 비밀번호 (x-sync-password 헤더와 서버에서 비교)
NOTION_PUBLIC_DB_IDS=       # 비밀번호 없이 query 허용할 DB ID 목록 (쉼표 구분)
NOTION_PUBLIC_DIARY_DB_ID=  # AI 일기 DB — 비밀번호 없이 조회 시 공개=true 강제
ASK_JULIE_ENABLED=          # 'true'일 때만 Ask Julie 켜짐 (GEMINI_API_KEY·ASK_IP_SALT도 있어야 함)
ASK_IP_SALT=                # Ask Julie 횟수 제한용 IP 해시 솔트 (IP 원문 저장 안 함)
ALLOWED_ORIGINS=            # Ask Julie 허용 출처 전체 주소, 쉼표 구분 (비우면 같은 출처만)
ALLOWED_ORIGIN_SUFFIX=      # Ask Julie 허용 미리보기 주소 끝 (예: .프로젝트명.pages.dev)
```

바인딩 (wrangler.toml): `ASK_DB` = D1 데이터베이스 (Ask Julie 횟수·질문 기록)

- 규칙: Text 변수는 `wrangler.toml` `[vars]`(지금은 `ASK_JULIE_ENABLED`), 비밀값과 Notion ID 는 대시보드 Secret. `wrangler.toml` 이 기준이라 대시보드 Text 변수는 배포 때 지워짐
- 빌드용 `VITE_` 공개 값(노션 DB ID)은 `.env.production` (커밋됨, 비밀값 금지)

클라이언트 (`VITE_`, 번들에 포함 — 비밀값 금지): `VITE_NOTION_PARENT_PAGE_ID`, `VITE_NOTION_<앱>_DB_ID` (`src/utils/notionSync.js`, 목록은 `.env.example`)

- 비밀번호를 `VITE_` 변수로 두지 말 것. 판정은 서버 응답(401)으로 한다 (`src/utils/syncAuth.js`).
- 로컬 `npm run dev`는 `vite.config.js`가 Ask Julie 를 메모리 저장소로 돌림 — D1 불필요.
- `.env.example` 참고. 실제 키는 `.env`(vite) / `.dev.vars`(wrangler pages dev)에 (둘 다 gitignore됨).

## 절대 하지 말 것

- ❌ 외부 DB 연결 (Firebase, Supabase 등) — localStorage만 사용
  - Ask Julie 횟수 제한·질문 기록은 Cloudflare D1 사용(허용)
- ❌ 로그인/인증 구현
- ❌ 단일 컴포넌트 500줄 초과 — 분리할 것
- ❌ 한국어 UI가 깨지는 폰트 사용 (system-ui 단독 사용 금지)
- ❌ `console.log` 프로덕션 코드에 남기기

## 배포

- 플랫폼: Cloudflare Pages + Pages Functions + D1
- 빌드 커맨드: `npm run build`
- 출력 디렉토리: `dist` (`wrangler.toml` 의 `pages_build_output_dir`)
- Node 버전: `.nvmrc`
- SPA 대체: 최상위 `404.html` 을 만들지 말 것 — 없으면 Pages 가 없는 경로에 `index.html` 을 돌려줌 (`_redirects` 불필요)
- D1 표 적용: `npx wrangler d1 migrations apply portfolio-ask-julie --remote` (로컬은 `--local`)

## 응답 스타일 — caveman 모드

핵심만. 군더더기 없이.

### 제거할 것

- 인사말 금지 — "안녕하세요", "물론이죠", "좋은 질문이에요" 류 전부
- 헷징 금지 — "~할 수도 있어요", "~을 고려해보시는 게 좋을 것 같아요" 류
- 공감형 도입 금지 — "그렇군요!", "맞아요, 많이들 헷갈리시죠" 류
- 마무리 멘트 금지 — "도움이 됐으면 좋겠어요", "궁금한 점 있으면 언제든지" 류
- 불필요한 조사·연결어 최소화

### 유지할 것

- 코드 블록 — 정확하게 그대로
- 기술 용어 — 변경 금지 (useState, useEffect, props 등)
- 에러 메시지 — 원문 그대로 인용
- 한국어 응답 — 기본값
- 번호·이모지 리스트 — 핵심 나열 시 유지

### 응답 형식

- 결론 먼저. 이유는 뒤에.
- 문장은 짧게 끊기.
- 설명 필요하면 코드로.

### 예시

❌ "안녕하세요! 말씀하신 부분은 React의 렌더링 사이클과 관련이 있는데요, 이런 경우엔 useMemo를 사용하시는 걸 고려해보시면 좋을 것 같아요."
✅ "useMemo 쓰세요. 매 렌더마다 새 객체 생성 중."

### 해제

"일반 모드" 또는 "normal mode" 입력 시 해제.
