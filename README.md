# Julie Park | Portfolio

[![CI](https://github.com/julie-park-dev/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/julie-park-dev/portfolio/actions/workflows/ci.yml)

A bilingual developer portfolio with an AI assistant that answers questions using only the portfolio's own data.

**Live site: https://julie-park.pages.dev/?lang=en** | [한국어 요약](#한국어-요약)

[![Portfolio home screen in English](docs/screenshot-en.png)](https://julie-park.pages.dev/?lang=en)

This repository is a public snapshot published without its earlier commit history. Resource IDs in the config files are placeholders.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React 18, Vite 5, React Router 6, Tailwind CSS 3, Chart.js |
| Server | Cloudflare Pages Functions |
| Database | Cloudflare D1 (Ask Julie limits and question log) |
| AI | Google Gemini API |
| CI | GitHub Actions |

## Folder structure

```
functions/
├── _middleware.js      # Swaps meta and og tags for ?lang=en
└── api/                # Pages Functions entry points (file path = route)
server/                 # Function logic: Ask Julie and API proxies
migrations/             # D1 tables
public/                 # Images, og image, _routes.json
src/
├── components/         # portfolio/ holds the portfolio sections
├── context/            # Pomodoro timer state
├── data/               # Portfolio content, text stored as { ko, en }
├── i18n/               # Language detection and UI dictionaries
├── pages/              # Portfolio pages and mini apps
└── utils/              # Notion sync for the mini apps
wrangler.toml           # Cloudflare Pages config
```

## Korean and English

- **UI text** lives in two dictionaries with the same keys: `src/i18n/ko.js` and `src/i18n/en.js`.
- **Content** in `src/data` stores each text as `{ ko, en }`. `src/i18n/content.js` resolves it to one language. The site and Ask Julie share this data.
- **Language choice** follows this order: `?lang=ko|en`, then the saved choice in localStorage, then the browser language. Non-Korean browsers get English.
- **Link previews** need server work, because preview bots do not run JavaScript. For `?lang=en`, `functions/_middleware.js` rewrites the title, description, og, and Twitter tags with `HTMLRewriter`.

The mini app screens are in Korean only.

## Ask Julie

Visitors can ask about Julie's work. The browser calls `/api/ask-julie`, and the server calls Gemini.

- **Portfolio data only.** The system prompt contains the portfolio data and tells the model to use nothing else. If the answer is missing, the model is told to say so and point to Contact. Off-topic requests get a fixed reply.
- **Prompt injection.** Each question is wrapped in a tag and treated as data, not instructions. The response must match a JSON schema, and the server keeps only known section ids as sources. These steps lower the risk but cannot remove it.
- **Key stays on the server.** The Gemini key is a Cloudflare secret. It is never included in the client bundle.
- **Limits.** 10 answers per visitor per day, 3 attempts per visitor per minute, and 100 answers per day for the whole site. Failed calls do not count toward the daily limits.
- **Privacy.** The database stores the question and its time, not the answer. Visitor counts use a salted hash, never the raw IP address. Questions are kept for 30 days, then deleted by a cleanup that runs with the first answered question of each day.

Main files: [`server/ask-julie.js`](server/ask-julie.js), [`server/ask-julie-prompt.js`](server/ask-julie-prompt.js), [`server/ask-julie-store.js`](server/ask-julie-store.js)

## Run locally

Requires Node.js 22.

```bash
npm ci
cp .env.example .env
npm run dev
```

The site runs without any keys. To try Ask Julie, set `GEMINI_API_KEY` and `ASK_JULIE_ENABLED=true` in `.env`. Local limits and logs stay in memory, so D1 is not needed.

`.env.example` describes every variable. Never put secrets in variables that start with `VITE_`, because they end up in the client bundle.

## Deploy

The site runs on Cloudflare Pages.

1. Create a D1 database: `npx wrangler d1 create portfolio-ask-julie`
2. In `wrangler.toml`, replace `name` with your Pages project name and `database_id` with the ID from step 1.
3. Create the tables: `npx wrangler d1 migrations apply portfolio-ask-julie --remote`
4. In the Cloudflare dashboard, add `GEMINI_API_KEY` and `ASK_IP_SALT` as secrets. Ask Julie stays off without them. Mini app features need the other keys in `.env.example`.
5. If you use Notion sync, put your database IDs in `.env.production`. Leave them empty to skip Notion.
6. Replace `https://julie-park.pages.dev` in `index.html`, `functions/_middleware.js`, and `src/i18n/index.js` with your address.
7. Build and deploy: `npm run build`, then `npx wrangler pages deploy`

## Working with AI

This site was built with Claude Code.

| Julie | Claude Code |
| --- | --- |
| Sets direction and picks from the drafts | Suggests directions and screen drafts |
| Defines the scope and what must not change | Investigates the code first, then stops |
| Approves changes before any edit | Writes the code after approval |
| Checks secrets, public content, and the build before deploying | Reports what changed and what stayed the same |

[`CLAUDE.md`](CLAUDE.md) holds the project rules that Claude Code reads.

## 한국어 요약

포트폴리오 데이터만 근거로 답하는 AI 질문 창이 있는 한/영 개발자 포트폴리오입니다.

**사이트: https://julie-park.pages.dev/?lang=ko**

- **저장소**: 이전 커밋 이력 없이 올린 공개용 사본입니다. 설정 파일의 리소스 ID는 예시 값입니다.
- **기술**: React 18, Vite 5, Tailwind CSS 3, Cloudflare Pages Functions, D1, Google Gemini API, GitHub Actions
- **한/영 전환**: 화면 문구는 `src/i18n/ko.js`와 `en.js`, 프로젝트와 경력 글은 `src/data`의 `{ ko, en }`에 있습니다. 언어는 `?lang=`, 저장된 선택, 브라우저 언어 순서로 정합니다. 미리보기 봇은 JavaScript를 실행하지 않아서 `?lang=en`의 og 태그는 서버에서 바꿉니다.
- **Ask Julie**: 시스템 프롬프트에 포트폴리오 데이터를 넣고 그 안에서만 답하게 했습니다. Gemini 키는 서버에만 둡니다. 답변은 한 사람당 하루 10번, 사이트 전체 하루 100번까지입니다. IP는 원문 대신 해시로만 저장합니다. 질문은 30일 보관하고, 그날 첫 답변 때 지난 기록을 지웁니다.
- **로컬 실행**: `npm ci`, `.env.example`을 `.env`로 복사, `npm run dev` 순서입니다. 키가 없어도 사이트는 열립니다.
- **배포**: D1을 만들고 `wrangler.toml`의 `name`과 `database_id`를 본인 값으로 바꿉니다. 비밀값은 Cloudflare 대시보드에 등록합니다. 전체 순서는 [Deploy](#deploy)에 있습니다.
- **AI 활용**: 방향, 범위, 승인, 배포 전 확인은 Julie가 맡고, 조사와 구현은 Claude Code가 맡았습니다.

## License

© 2026 Julie Park. All rights reserved. The code and content are public for viewing only. Do not copy, modify, or redistribute them without permission.

© 2026 Julie Park. 모든 권리 보유. 코드와 콘텐츠는 열람용으로만 공개합니다. 허락 없이 복사, 수정, 재배포할 수 없습니다.
