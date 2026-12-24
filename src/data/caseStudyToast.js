// 아삭 토스트 (별도 저장소). 수치는 그 저장소 main README "측정값"(2026-12-21, PR #5~#7 머지 후 최종 빌드) 기준
// portfolio.js 가 sideProjects 맨 앞과 caseStudies.toast 에 넣는다 (Ask Julie 도 같은 데이터를 씀)

const GAME = 'https://toast-griddle.pages.dev'

export const toastProject = {
  id: 'toast',
  name: { ko: '아삭 토스트', en: 'Asak Toast' },
  description: { ko: 'AI와 함께 만든 3D 브라우저 게임', en: 'A 3D browser game built with AI' },
  design: {
    ko: '철판에 굽고, 계란을 네모로 모양 잡고, 순서대로 쌓아 다섯 손님에게 내는 토스트 가게 게임입니다. 조리 중 draw call을 228개에서 124개로 줄여 60fps를 맞췄습니다.',
    en: 'A toast shop game: grill, shape the egg into a square, stack in order, and serve five customers. Cut draw calls from 228 to 124 to hold 60fps while cooking.',
  },
  stack: {
    ko: 'Three.js, React Three Fiber, TypeScript, Web Audio API, Cloudflare Pages·D1',
    en: 'Three.js, React Three Fiber, TypeScript, Web Audio API, Cloudflare Pages, D1',
  },
  demo: GAME,
  repo: 'https://github.com/julie-park-dev/asak-toast',
  image: '/portfolio/toast.webp',
  ai: {
    ko: '구현, 단위·E2E 테스트 자동화, 성능 측정과 최적화',
    en: 'Implementation, unit and E2E test automation, performance measurement and tuning',
  },
  me: {
    ko: '기획, 직접 플레이하며 문제 발견, 디자인 결정, 단계별 PR 검토',
    en: 'Planning, playtesting, design decisions, PR review at each stage',
  },
  featured: true,
}

export const toastCaseStudy = {
  title: { ko: '아삭 토스트', en: 'Asak Toast' },
  subtitle: { ko: 'AI와 함께 만든 3D 브라우저 게임', en: 'A 3D browser game built with AI' },
  summary:
    {
      ko: '철판에 굽고, 계란을 네모로 모양 잡고, 순서대로 쌓아 다섯 손님에게 내는 3D 토스트 가게 게임입니다. 3분 안에 주문 5개를 모두 60점 이상으로 내면 전체 랭킹에 올라갑니다.',
      en: 'A 3D toast shop game: grill, shape the egg into a square, stack in order, and serve five customers. Serve all five orders in three minutes, each scoring 60 or more, to join the global leaderboard.',
    },
  image: '/portfolio/toast.webp',
  video: {
    mp4: '/portfolio/toast-play.mp4',
    webm: '/portfolio/toast-play.webm',
    poster: '/portfolio/toast-play-poster.webp',
    label: {
      ko: '배포된 게임에서 실제 터치로 첫 주문을 하는 플레이 영상(빠르게 편집): 시작, 주문서, 굽기, 계란 네모 만들기, 조립, 손님 반응',
      en: 'Gameplay video of a first order on the live game, played by touch and sped up. Covers start, grilling, shaping the egg, stacking, and the customer reaction.',
    },
  },
  demo: GAME,
  links: [
    { label: { ko: '플레이하기', en: 'Play' }, href: GAME, primary: true },
  ],
  overview: [
    { label: { ko: '기간', en: 'When' }, value: {
      ko: '2026.12.21 (하루, 단계별 PR 4개 + 다듬기 PR 3개)',
      en: 'Built in one day (Dec 21, 2026): 4 stage PRs + 3 polish PRs',
    } },
    { label: { ko: '역할', en: 'Role' }, value: {
      ko: '기획, 디자인 결정, 검토, 배포 (구현은 Claude Code)',
      en: 'Planning, design decisions, review, deployment (implementation by Claude Code)',
    } },
    {
      label: { ko: '기술', en: 'Stack' },
      value: {
        ko: 'Vite, React 19, TypeScript, React Three Fiber, drei, three.js, Web Audio API, Cloudflare Pages Functions + D1, vitest',
        en: 'Vite, React 19, TypeScript, React Three Fiber, Drei, Three.js, Web Audio API, Cloudflare Pages Functions, D1, Vitest',
      },
    },
    { label: { ko: '상태', en: 'Status' }, value: { ko: '배포 완료, 전체 랭킹 운영', en: 'Live, with a global leaderboard' } },
  ],
  why: {
    ko: '유행하는 토스트 가게 영상을 보고, 굽고 쌓는 손맛을 브라우저에서 설치 없이 바로 해 볼 수 있는 게임으로 만들어 보고 싶었습니다.',
    en: 'Toast shop videos were trending. I wanted to bring the feel of grilling and stacking in a browser game with nothing to install.',
  },
  roles: {
    me: [
      {
        ko: '기획: 메뉴 3개, 고정된 주문 순서 5개, 랭킹 규칙(모든 주문 60점 이상, 걸린 시간 순)',
        en: 'Planning: three menu items, a fixed sequence of five orders, and leaderboard rules (60+ on every order, ranked by time)',
      },
      {
        ko: '직접 플레이하며 문제 발견: 재료를 꺼내는 방법이 안 보임, 계란을 저은 뒤 입력이 멈춤, 계란 대기 시간이 김',
        en: 'Playtesting: found unclear ingredient pickup, input freezing after stirring eggs, and long waits for eggs to cook',
      },
      {
        ko: '직접 플레이 피드백으로 조리 템포 조정(한 판 약 175초 → 130초, 기준 플레이어 시뮬레이션)',
        en: 'Tuned cooking tempo from playtest feedback (about 175s to 130s per round, simulated with a baseline player)',
      },
      {
        ko: '디자인 결정: 네모 식빵, 시점 전환(내려다보기·가게·조립대), 오리지널 캐릭터',
        en: 'Design decisions: square bread, three camera views (top-down, shop, assembly), and original characters',
      },
      { ko: '리스크 관리: 실제 브랜드·인물을 쓰지 않는 규칙', en: 'Risk management: no real brands or people' },
      { ko: '단계별 PR 검토와 머지', en: 'Reviewed and merged a PR at each stage' },
      { ko: 'Cloudflare 배포와 D1 설정', en: 'Deployed to Cloudflare and set up D1' },
    ],
    ai: [{ ko: '구현', en: 'Implementation' }, { ko: '단위·E2E 테스트 자동화', en: 'Unit and E2E test automation' }, { ko: '성능 측정과 최적화', en: 'Performance measurement and tuning' }],
  },
  timeline: [
    {
      step: { ko: '1단계', en: 'Stage 1' },
      title: { ko: '룩 테스트', en: 'Look-and-feel test' },
      body: {
        ko: '게임 로직 없이 장면과 품질 설정만. 철판·조명·식빵 굽기 색을 먼저 맞췄습니다.',
        en: 'Set up the scene and quality settings with no game logic. Matched the griddle, lighting, and toast colors first.',
      },
    },
    {
      step: { ko: '2단계', en: 'Stage 2' },
      title: { ko: '코어 루프 (햄치즈 한 판)', en: 'Core loop (one ham and cheese order)' },
      body: {
        ko: '메뉴 1개로 주문 → 조리 → 조립 → 포장 → 결과까지 한 판을 끝까지 할 수 있게 했습니다.',
        en: 'Made one menu item playable from start to finish: order, cook, stack, wrap, result.',
      },
    },
    {
      step: { ko: '3단계', en: 'Stage 3' },
      title: { ko: '영업 한 판', en: 'A full shift' },
      body: {
        ko: '주문 5개, 메뉴 3개, 시점 전환, 쓰레기통, 오리지널 캐릭터 손님과 사장님을 넣었습니다.',
        en: 'Added five orders, three menu items, camera views, a trash bin, and original customer and owner characters.',
      },
    },
    {
      step: { ko: '4단계', en: 'Stage 4' },
      title: { ko: '배포 마감', en: 'Launch' },
      body: {
        ko: '게임 이름, 로딩·시작 화면, 첫 판 안내, 전체 랭킹(Pages Functions + D1)을 넣고 배포했습니다.',
        en: 'Added the game name, loading and start screens, a first-round guide, and a global leaderboard (Pages Functions + D1). Deployed it.',
      },
    },
    {
      step: { ko: '5단계', en: 'Stage 5' },
      title: { ko: '다듬기', en: 'Polish' },
      body: {
        ko: '효과음(Web Audio 합성, 오디오 파일 0KB), 조리 템포(한 판 약 175초 → 130초, 제한 4분 → 3분), 링크 미리보기 이미지와 제목을 다듬었습니다.',
        en: 'Added sound effects synthesized with Web Audio (0KB of audio files). Cut a round from about 175s to 130s and the limit from 4 to 3 minutes. Refined the link preview image and title.',
      },
    },
  ],
  troubles: [
    {
      problem: { ko: '빠르게 문지르면 계란 모양이 덜 잡혔습니다.', en: 'Fast rubbing did not shape the egg enough.' },
      cause: {
        ko: '브라우저가 한 프레임 안의 pointermove를 하나로 합쳐 보내, 손가락이 지나간 길 대부분이 사라졌습니다.',
        en: "The browser merges pointermove events within a frame, so most of the finger's path was lost.",
      },
      solution: {
        ko: 'getCoalescedEvents()로 합쳐진 이벤트를 모두 다시 재생해 경로 전체를 셉니다.',
        en: 'Reads every merged event with getCoalescedEvents() and counts the full path.',
      },
    },
    {
      problem: { ko: '모바일에서 가끔 이후 탭이 전부 무시됐습니다.', en: 'On mobile, taps were sometimes ignored after a gesture.' },
      cause: {
        ko: '손을 뗀 이벤트가 오지 않거나 다른 터치 id로 다음 터치가 시작되면, 이전 제스처가 진행 중으로 남았습니다.',
        en: 'A missing pointerup, or a new touch with a different id, left the previous gesture in progress.',
      },
      solution: {
        ko: '캡처가 사라진 이전 제스처는 버리고, 포인터 캡처 해제·창 전체 pointerup·탭 숨김에서도 제스처를 정리했습니다.',
        en: 'Drops gestures that lost pointer capture. Also cleans up on lost capture, window-level pointerup, and hidden tabs.',
      },
    },
    {
      problem: { ko: '비스듬한 카메라에서 옆 칸 재료가 잡혔습니다.', en: 'The angled camera picked ingredients from the next slot.' },
      cause: {
        ko: '두께가 있는 재료의 판정 상자를 레이캐스트하면 가리킨 칸 뒤쪽 재료가 먼저 맞았습니다.',
        en: 'Raycasting against thick hit boxes hit the ingredient behind the target slot first.',
      },
      solution: {
        ko: '광선이 판정 평면(철판 표면 + 2cm)에 닿은 점이 속한 칸의 재료만 고르게 했습니다.',
        en: 'Finds where the ray meets a hit plane (griddle surface + 2cm). Picks only the ingredient in that slot.',
      },
    },
    {
      problem: { ko: '조리 중 FPS가 약 51까지 떨어졌습니다.', en: 'FPS dropped to about 51 while cooking.' },
      cause: { ko: '한 프레임 draw call이 228개였습니다.', en: 'One frame used 228 draw calls.' },
      solution: {
        ko: '베이컨 면을 6개에서 3개로 묶고, 재료 통 장식의 그림자를 빼고, 모양이 거의 그대로인 계란 메시는 다시 만들지 않게 해 124개로 줄였습니다.',
        en: 'Merged bacon faces from six to three and removed shadows from ingredient tray details. Skipped rebuilding egg meshes that barely changed. Draw calls fell to 124.',
      },
    },
  ],
  metrics: [
    { value: '60fps', label: 'FPS', note: {
      ko: '4개 조리 중·효과음 켬, 내장 GPU(Intel UHD 730) 데스크톱',
      en: 'Cooking 4 items with sound on, desktop with integrated GPU (Intel UHD 730)',
    } },
    { value: { ko: '1.58 MiB', en: '1.7 MB' }, label: { ko: '배포 용량', en: 'Deployed size' }, note: { ko: '기준 5 MB 이하', en: 'Target: 5 MB or less' } },
    { value: '228 → 124', label: { ko: 'draw call', en: 'Draw calls' }, note: { ko: '조리 중 한 프레임', en: 'Per frame while cooking' } },
    { value: { ko: '89개', en: '89' }, label: { ko: '단위 테스트', en: 'Unit tests' }, note: { ko: 'vitest, 실제 입력 플레이스루 별도', en: 'Vitest, plus separate playthroughs with real input' } },
  ],
  next: [
    { ko: '실기기(중간급 폰) 성능 측정 자동화', en: 'Automate performance tests on real mid-range phones' },
    { ko: '서버에서 한 판을 다시 돌려 보는 기록 검증', en: 'Verify scores by replaying each round on the server' },
  ],
  note: { ko: '손님과 사장님으로 나오는 캐릭터는 모두 직접 만들었습니다.', en: 'All customer and owner characters are original work.' },
}
