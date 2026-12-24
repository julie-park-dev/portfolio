import { useSyncExternalStore } from 'react'
import ko from './ko.js'
import en from './en.js'
import { LANGS, getApps, getPortfolio } from './content.js'

// 화면 언어. 정하는 순서: 주소의 ?lang= → 저장해 둔 선택(localStorage) → 브라우저 언어(한국어가 아니면 영어)
// 화면 문구는 ko.js / en.js, 프로젝트·경력 데이터는 src/data 의 { ko, en } 필드
const STORAGE_KEY = 'portfolio_lang'
const DICT = { ko, en }
const SITE = 'https://julie-park.pages.dev'

const valid = (v) => (LANGS.includes(v) ? v : null)
const urlLang = () => valid(new URLSearchParams(window.location.search).get('lang'))

function readSaved() {
  try {
    return valid(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

function save(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // 저장이 막힌 브라우저: 이번 방문 동안만 유지
  }
}

function detect() {
  const fromUrl = urlLang()
  if (fromUrl) {
    save(fromUrl) // 사이트 안에서 이동하면 ?lang 이 빠지므로, 새로고침해도 유지되게 저장
    return fromUrl
  }
  const browser = navigator.languages?.[0] || navigator.language || 'ko'
  return readSaved() || (browser.toLowerCase().startsWith('ko') ? 'ko' : 'en')
}

let current = detect()
const listeners = new Set()

export const getLang = () => current

export function setLang(next) {
  if (!valid(next)) return
  save(next)
  // 주소에 ?lang 이 있으면 같이 바꿈 (안 바꾸면 새로고침 때 되돌아감)
  if (urlLang()) {
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(window.history.state, '', url)
  }
  current = next
  listeners.forEach((fn) => fn())
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const useLang = () => useSyncExternalStore(subscribe, getLang)
export const useT = () => DICT[useLang()]
export const usePortfolio = () => getPortfolio(useLang())
export const useApps = () => getApps(useLang())
// 컴포넌트 밖(이벤트 처리 등)에서 쓰는 사전
export const getT = () => DICT[current]

// <html lang>, 제목, 설명, og·twitter 태그. 공유 미리보기 봇은 JS 를 안 돌려서 functions/_middleware.js 가 같은 값을 서버에서 넣음
// contentLang: 실제 본문 언어 (미니앱 화면은 한국어뿐이라 'ko')
export function applyHead(contentLang) {
  const { title, description, ogLocale } = DICT[current].meta
  const set = (selector, value) => document.head.querySelector(selector)?.setAttribute('content', value)
  document.documentElement.lang = contentLang
  document.title = title
  set('meta[name="description"]', description)
  set('meta[property="og:title"]', title)
  set('meta[property="og:description"]', description)
  set('meta[property="og:locale"]', ogLocale)
  set('meta[property="og:url"]', current === 'en' ? `${SITE}${window.location.pathname}?lang=en` : `${SITE}/`)
  set('meta[name="twitter:title"]', title)
  set('meta[name="twitter:description"]', description)
}
