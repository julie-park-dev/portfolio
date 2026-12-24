// Ask Julie — 메인 AI 창의 질문에 포폴 데이터만 근거로 답한다 (Gemini)
// POST { question, lang: 'ko' | 'en' }  → { answer, sources: [섹션 id], remaining }
// GET  ?status=1     → { enabled, remaining }  (Gemini 호출 없음)
// GET  ?log=1 + x-sync-password 헤더 → 최근 30일 질문 기록 { logs: [{ q, date }] }
//
// 저장소: D1 (바인딩 ASK_DB, 표는 migrations/0001_ask_julie.sql, 메서드는 ask-julie-store.js)
//   ask_daily    (날짜, IP 해시 | _site, count)  하루 성공 횟수. 질문 전에 +1 로 자리를 잡고 초과·실패면 되돌림
//   ask_attempts (IP 해시, 시각)                 최근 1분 시도
//   ask_log      (날짜, 시각, 질문)              질문 내용과 날짜만 (IP·답변 저장 안 함)
//   ask_meta     cleaned = 날짜                  30일 지난 기록을 마지막으로 지운 날짜
// IP 는 원문을 저장하지 않고 ASK_IP_SALT 로 해시한 값만 쓴다.
// 허용 출처: 같은 출처 + ALLOWED_ORIGINS(쉼표 구분) + ALLOWED_ORIGIN_SUFFIX(예: .julie-park.pages.dev, https 만)
import { createHash, timingSafeEqual } from 'node:crypto'
import { getPortfolio } from '../src/i18n/content.js'
import { buildPrompt } from './ask-julie-prompt.js'

const MODEL = 'gemini-3.5-flash-lite'
const MAX_QUESTION = 200
const MAX_BODY_BYTES = 2048
const MAX_ANSWER = { ko: 400, en: 700 } // 영어는 같은 내용이 더 길다
const MAX_OUTPUT_TOKENS = 400
const PER_DAY = 10 // 한 사람 하루 (성공 기준)
const PER_MINUTE = 3 // 한 사람 1분 (시도 기준)
export const SITE_PER_DAY = { value: 100 } // 사이트 전체 하루 (성공 기준). 테스트에서만 바꿈
const KEEP_DAYS = 30
const GEMINI_TIMEOUT_MS = 8000 // 한 번 호출 시간 초과
const GEMINI_RETRY_DELAY_MS = 1000
const SITE_KEY = '_site'
export const SOURCE_IDS = ['about', 'how', 'projects', 'career', 'skills']

export const RETRY = '잠시 후 다시 시도해 주세요'

// 언어별 시스템 프롬프트 (근거 데이터 포함). 답변 언어 = 화면에서 고른 언어
const SYSTEM_PROMPT = {
  ko: buildPrompt('ko', getPortfolio('ko'), SOURCE_IDS),
  en: buildPrompt('en', getPortfolio('en'), SOURCE_IDS),
}

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    answer: { type: 'STRING' },
    sources: { type: 'ARRAY', items: { type: 'STRING', enum: SOURCE_IDS } },
  },
  required: ['answer', 'sources'],
}

// ---------- 공통 ----------
const sha256 = (s) => createHash('sha256').update(String(s)).digest()
const kstDate = (ms = Date.now()) => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10)

// 기본값 없음: 두 환경변수가 비어 있으면 같은 출처(페이지와 함수가 같은 주소)만 허용
export function allowedOrigin(origin, env = {}, selfOrigin = '') {
  if (!origin) return null
  if (selfOrigin && origin === selfOrigin) return origin
  const list = String(env.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean)
  if (list.includes(origin)) return origin
  const raw = String(env.ALLOWED_ORIGIN_SUFFIX || '').trim()
  if (raw) {
    // 점으로 시작하게 맞춤: '.julie-park.pages.dev' 는 'abc.julie-park.pages.dev' 만, 'eviljulie-park.pages.dev' 는 안 됨
    const suffix = raw.startsWith('.') ? raw : '.' + raw
    let u
    try { u = new URL(origin) } catch { return null }
    if (u.protocol === 'https:' && u.origin === origin && u.hostname.endsWith(suffix)) return origin
  }
  return null
}

function makeReply(origin) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin' }
  if (origin) headers['Access-Control-Allow-Origin'] = origin
  return (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) })
}

function header(headers, name) {
  const h = headers || {}
  return h[name] ?? h[name.toLowerCase()] ?? Object.entries(h).find(([k]) => k.toLowerCase() === name)?.[1]
}

// Cloudflare 가 넣는 접속 IP. 로컬 vite 는 소켓 주소를 같은 헤더로 넣어 줌
function clientIp(headers) {
  return header(headers, 'cf-connecting-ip') || 'unknown'
}

// max 글자를 넘으면 그 안의 마지막 문장 끝에서 자름
export function trimAnswer(text, max = MAX_ANSWER.ko) {
  const t = String(text || '').trim()
  if (t.length <= max) return t
  const head = t.slice(0, max)
  let cut = -1
  for (const m of head.matchAll(/[.!?…。](?=\s|$)/g)) cut = m.index + 1
  return cut > 0 ? head.slice(0, cut) : head.trimEnd() + '…'
}

function checkPassword(headers, env) {
  const expected = env.SYNC_PASSWORD
  const given = header(headers, 'x-sync-password')
  if (!expected || !given) return false
  let decoded
  try { decoded = decodeURIComponent(given) } catch { return false }
  return timingSafeEqual(sha256(decoded), sha256(expected))
}

// ---------- 핸들러 ----------
// 요청 처리 본체 (event 모양 입력). 배포는 functions/api/ask-julie.js, 로컬은 vite.config.js 가 부름
// 실패 이유 한 줄 (질문, IP, 키는 남기지 않음)
function logGeminiFail({ status, reason }) {
  console.error(`[ask-julie] gemini_fail status=${status ?? '-'} reason=${reason}`)
}

// Gemini 한 번 호출. 성공이면 { ok, parsed }, 실패면 { ok:false, status, reason, retry }
async function callGemini(question, lang, apiKey) {
  let res
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT[lang] }] },
        contents: [{ role: 'user', parts: [{ text: `<question>${question}</question>` }] }],
        generationConfig: {
          maxOutputTokens: MAX_OUTPUT_TOKENS,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: 'minimal' },
        },
      }),
    })
  } catch (err) {
    const timeout = err?.name === 'TimeoutError' || err?.name === 'AbortError'
    return { ok: false, status: null, reason: timeout ? 'timeout' : 'network', retry: true }
  }
  if (!res.ok) {
    return { ok: false, status: res.status, reason: 'http', retry: res.status === 429 || res.status >= 500 }
  }
  let data
  try {
    data = await res.json()
  } catch {
    return { ok: false, status: res.status, reason: 'bad_body', retry: true }
  }
  const cand = data?.candidates?.[0]
  const text = (cand?.content?.parts || []).map((p) => p.text || '').join('')
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    const finish = String(cand?.finishReason || 'none').toLowerCase()
    return { ok: false, status: res.status, reason: `not_json_${finish}`, retry: true }
  }
  if (typeof parsed?.answer !== 'string' || !parsed.answer.trim()) {
    return { ok: false, status: res.status, reason: 'no_answer', retry: true }
  }
  return { ok: true, parsed }
}

// env: 환경변수, s: 저장소 (ask-julie-store.js 의 d1Store / memoryStore). 없으면 꺼진 것으로 처리
export async function askJulie(event, env = {}, s = null) {
  const headers = event.headers || {}
  const origin = allowedOrigin(header(headers, 'origin'), env, event.selfOrigin)
  const reply = makeReply(origin)
  const qs = event.queryStringParameters || {}

  if (event.httpMethod === 'OPTIONS') return reply(origin ? 204 : 403, {})

  // 질문 기록 조회 (비밀번호)
  if (event.httpMethod === 'GET' && qs.log) {
    if (!checkPassword(headers, env)) return reply(401, { error: '비밀번호가 틀렸어요' })
    if (!s) return reply(503, { error: '지금은 질문을 받지 않아요' })
    return reply(200, { logs: await s.listLogs() })
  }

  const enabled = env.ASK_JULIE_ENABLED === 'true' && !!env.GEMINI_API_KEY && !!env.ASK_IP_SALT && !!s
  const today = kstDate()
  const ipHash = () => sha256(env.ASK_IP_SALT + clientIp(headers)).toString('hex').slice(0, 32)

  // 화면 첫 표시용 상태 (켜짐 여부, 남은 횟수)
  if (event.httpMethod === 'GET' && qs.status) {
    if (!enabled) return reply(503, { error: '지금은 질문을 받지 않아요', enabled: false })
    const used = await s.getDaily(today, ipHash())
    return reply(200, { enabled: true, remaining: Math.max(0, PER_DAY - used) })
  }

  if (event.httpMethod !== 'POST') return reply(405, { error: 'Method Not Allowed' })
  if (!enabled) return reply(503, { error: '지금은 질문을 받지 않아요' })
  if (!origin) return reply(403, { error: '허용되지 않은 요청이에요' })

  const raw = event.body || ''
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) return reply(400, { error: '질문은 200자까지 쓸 수 있어요' })
  let question = ''
  let lang = 'ko'
  try {
    const parsedBody = JSON.parse(raw || '{}')
    question = String(parsedBody.question ?? '').trim()
    if (parsedBody.lang === 'en') lang = 'en'
  } catch { question = '' }
  if (!question) return reply(400, { error: '질문을 입력해 주세요' })
  if (question.length > MAX_QUESTION) return reply(400, { error: '질문은 200자까지 쓸 수 있어요' })

  const now = Date.now()
  const me = ipHash()

  // 1) 하루 횟수: 먼저 +1 로 자리를 잡고, 반환값이 한도를 넘으면 되돌림 (원자적이라 동시 요청도 정확)
  const mine = await s.incrDaily(today, me)
  if (mine > PER_DAY) {
    await s.decrDaily(today, me)
    return reply(429, { error: '오늘 질문 횟수를 다 썼어요', code: 'daily', remaining: 0 })
  }
  const left = PER_DAY - (mine - 1) // 이번 질문이 실패했을 때 남는 횟수

  // 2) 1분 제한 (시도 기준): 기록하고 센 값이 넘으면 기록과 하루 자리를 되돌림
  const attempt = await s.addAttempt(me, now)
  if (attempt.recent > PER_MINUTE) {
    await s.removeAttempt(attempt.id)
    await s.decrDaily(today, me)
    return reply(429, { error: '1분에 3번까지 물어볼 수 있어요', code: 'minute', remaining: left })
  }

  // 3) 사이트 전체 하루 횟수
  const site = await s.incrDaily(today, SITE_KEY)
  if (site > SITE_PER_DAY.value) {
    await s.decrDaily(today, SITE_KEY)
    await s.removeAttempt(attempt.id)
    await s.decrDaily(today, me)
    return reply(429, { error: '오늘 질문이 마감됐어요', code: 'site', remaining: left })
  }

  // 실패(429·5xx·시간 초과·네트워크·JSON 아님)면 1초 뒤 한 번만 다시 시도
  let result = await callGemini(question, lang, env.GEMINI_API_KEY)
  if (!result.ok && result.retry) {
    logGeminiFail(result)
    await new Promise((r) => setTimeout(r, GEMINI_RETRY_DELAY_MS))
    result = await callGemini(question, lang, env.GEMINI_API_KEY)
  }
  if (!result.ok) {
    logGeminiFail(result)
    // 성공했을 때만 하루 횟수 차감: 잡아 둔 자리 되돌림 (1분 시도 기록은 남김)
    await s.decrDaily(today, me)
    await s.decrDaily(today, SITE_KEY)
    return reply(502, { error: RETRY, remaining: left })
  }
  const parsed = result.parsed

  const answer = trimAnswer(parsed.answer, MAX_ANSWER[lang])
  const sources = [...new Set((Array.isArray(parsed.sources) ? parsed.sources : []).filter((id) => SOURCE_IDS.includes(id)))]

  try {
    await s.cleanup(today, kstDate(now - KEEP_DAYS * 86400e3), now)
    await s.addLog(today, now, question)
  } catch (err) {
    console.error('[ask-julie] 기록 저장 실패:', err.message)
  }

  return reply(200, { answer, sources, remaining: Math.max(0, PER_DAY - mine) })
}
