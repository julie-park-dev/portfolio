// ?lang=en 으로 연 페이지의 <html lang>, 제목, 설명, og·twitter 태그를 영어로 바꿔 보낸다.
// 링크 미리보기 봇(링크드인, 슬랙 등)은 JS 를 돌리지 않아서 화면 쪽 applyHead(src/i18n/index.js)만으로는 안 바뀜
// 실행 경로는 public/_routes.json 에 적힌 화면 주소와 /api/* 만 (이미지·JS 는 함수를 거치지 않음)
import en from '../src/i18n/en.js'

const SITE = 'https://julie-park.pages.dev'
const content = (value) => ({ element: (el) => el.setAttribute('content', value) })

export async function onRequest({ request, next }) {
  const res = await next()
  const url = new URL(request.url)
  if (url.searchParams.get('lang') !== 'en') return res
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res

  const { title, description, ogLocale } = en.meta
  const headers = new Headers(res.headers)
  headers.delete('etag') // 원본 index.html 기준 값이라 바꾼 내용과 맞지 않음
  return new HTMLRewriter()
    .on('html', { element: (el) => el.setAttribute('lang', 'en') })
    .on('title', { element: (el) => el.setInnerContent(title) })
    .on('meta[name="description"]', content(description))
    .on('meta[property="og:title"]', content(title))
    .on('meta[property="og:description"]', content(description))
    .on('meta[property="og:locale"]', content(ogLocale))
    .on('meta[property="og:url"]', content(`${SITE}${url.pathname}?lang=en`))
    .on('meta[name="twitter:title"]', content(title))
    .on('meta[name="twitter:description"]', content(description))
    .transform(new Response(res.body, { status: res.status, headers }))
}
