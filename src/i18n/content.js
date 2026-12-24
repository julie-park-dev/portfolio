import * as portfolio from '../data/portfolio.js'
import { apps } from '../data/apps.js'

// 데이터 파일(src/data)의 언어별 필드 { ko, en } 를 한 언어로 풀어 준다. 화면과 server/ask-julie.js 가 같이 씀
// 값이 { ko, en } 둘만 가진 객체면 그 언어 값으로, 나머지 배열·객체는 안쪽까지 그대로 따라감
export const LANGS = ['ko', 'en']

export function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang))
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length === 2 && 'ko' in value && 'en' in value) return value[lang]
    return Object.fromEntries(keys.map((k) => [k, localize(value[k], lang)]))
  }
  return value
}

// 언어마다 한 번만 풀어서 재사용
function perLang(source) {
  const cache = {}
  return (lang) => (cache[lang] ??= localize(source, lang))
}

export const getPortfolio = perLang(portfolio)
export const getApps = perLang(apps)
