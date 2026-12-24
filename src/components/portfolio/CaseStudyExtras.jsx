import { useEffect, useRef, useState } from 'react'
import { useT } from '../../i18n'
import { CARD, Squiggle } from './ui'

// 상세 페이지(/projects/:id) 블록들. caseStudies 항목에 값이 있을 때만 CaseStudy.jsx 가 그린다
// video, links, roles, timeline, metrics, next, note 는 지금은 아삭 토스트만 씀

export function Block({ title, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="m-0 text-[20px] font-bold text-pf-ink">{title}</h2>
      <Squiggle className="-mt-1.5" />
      {children}
    </section>
  )
}

// 플레이 영상: 자동재생·무음·반복. 화면에 들어올 때만 내려받아 재생하고, 벗어나면 멈춤.
// 동작 줄이기 설정이면 자동재생하지 않고 컨트롤을 보여 줌
export function CaseVideo({ video }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduce] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true)
        setVisible(entry.isIntersecting)
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // 재생은 <source> 가 붙은 뒤에 (처음 보일 때 바로 play() 하면 소스가 아직 없어 멈춰 있음)
  useEffect(() => {
    const el = ref.current
    if (!el || !near || reduce) return
    if (visible) el.play?.().catch(() => {})
    else el.pause?.()
  }, [near, visible, reduce])

  return (
    <div className="mx-auto w-full max-w-[220px] md:max-w-[280px] shrink-0 rounded-[28px] p-2 bg-pf-ink/90 shadow-lg">
      <video
        ref={ref}
        className="block w-full aspect-[390/844] rounded-[20px] bg-pf-shot object-cover"
        poster={video.poster}
        muted
        loop
        playsInline
        preload="none"
        controls={reduce}
        aria-label={video.label}
      >
        {near && video.webm && <source src={video.webm} type="video/webm" />}
        {near && video.mp4 && <source src={video.mp4} type="video/mp4" />}
      </video>
    </div>
  )
}

const BTN = 'inline-flex items-center min-h-[44px] px-5 rounded-lg text-sm font-semibold'

export function CaseLinks({ links }) {
  const { common } = useT()
  return (
    <div className="flex flex-wrap gap-2.5 mt-1">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            l.primary
              ? `${BTN} bg-pf-accent hover:bg-pf-accent-hover text-white`
              : `${BTN} border border-pf-line bg-white text-pf-ink hover:border-pf-accent hover:text-pf-accent`
          }
        >
          {l.label}
          <span className="sr-only"> {common.newTab}</span>
        </a>
      ))}
    </div>
  )
}

// 내 역할 / AI 역할 두 칸 (모바일은 위아래)
export function RolesBlock({ roles }) {
  const t = useT().caseStudy
  const cols = [
    { key: 'me', title: t.roleMe, items: roles.me, tag: 'text-white bg-pf-accent' },
    { key: 'ai', title: t.roleAi, items: roles.ai, tag: 'text-pf-muted bg-pf-bg border border-pf-line' },
  ].filter((c) => c.items?.length)
  return (
    <Block title={t.roles}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {cols.map((c) => (
          <div key={c.key} className={`${CARD} px-6 py-5 flex flex-col gap-3`}>
            <span className={`self-start text-xs font-semibold rounded-md px-2 py-0.5 ${c.tag}`}>{c.title}</span>
            <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
              {c.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Block>
  )
}

export function TimelineBlock({ timeline }) {
  const { common, caseStudy: text } = useT()
  return (
    <Block title={text.timeline}>
      <ol className="m-0 p-0 list-none flex flex-col">
        {timeline.map((t, i) => (
          <li key={t.step} className="relative flex gap-4 pb-5 last:pb-0">
            {/* 세로 선과 점 */}
            <div className="relative flex flex-col items-center">
              <span className="mt-1.5 w-3 h-3 rounded-full bg-pf-accent ring-4 ring-pf-band" aria-hidden="true" />
              {i < timeline.length - 1 && <span className="flex-1 w-0.5 mt-1 bg-pf-line" aria-hidden="true" />}
            </div>
            <div className={`${CARD} flex-1 px-5 py-4 flex flex-col gap-1`}>
              <span className="text-xs font-semibold text-pf-accent">{t.step}</span>
              <h3 className="m-0 text-[16px] font-bold">{t.title}</h3>
              {t.body && <p className="m-0 text-[15px] leading-[1.7] text-pf-muted">{t.body}</p>}
              {/* href 하나면 "PR 보기", prs: [{ label, href }] 면 PR마다 링크 */}
              {(t.prs ?? (t.href ? [{ label: text.pr, href: t.href }] : [])).length > 0 && (
                <div className="flex flex-wrap gap-x-4">
                  {(t.prs ?? [{ label: text.pr, href: t.href }]).map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] text-sm font-semibold text-pf-accent hover:text-pf-accent-hover"
                    >
                      {p.label} <span className="sr-only">{common.newTab}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Block>
  )
}

export function MetricsBlock({ metrics }) {
  const t = useT().caseStudy
  return (
    <Block title={t.metrics}>
      <dl className="m-0 grid grid-cols-2 md:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className={`${CARD} px-4 py-4 flex flex-col gap-1`}>
            <dt className="text-xs font-semibold text-pf-muted order-2">{m.label}</dt>
            <dd className="m-0 text-[22px] leading-tight font-bold text-pf-accent order-1 break-keep">{m.value}</dd>
            {m.note && <dd className="m-0 text-xs leading-[1.5] text-pf-muted order-3 break-keep">{m.note}</dd>}
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function ListBlock({ title, items }) {
  return (
    <Block title={title}>
      <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
        {items.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </Block>
  )
}
