import { Link, Navigate, useParams } from 'react-router-dom'
import { usePortfolio, useT } from '../i18n'
import { CARD } from '../components/portfolio/ui'
import {
  Block,
  CaseVideo,
  CaseLinks,
  RolesBlock,
  TimelineBlock,
  MetricsBlock,
  ListBlock,
} from '../components/portfolio/CaseStudyExtras'

// 사이드 프로젝트 상세 (/projects/:id). 내용은 portfolio.js 의 caseStudies. 빈 값은 블록째 숨김
const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v))

export default function CaseStudy() {
  const { id } = useParams()
  const text = useT()
  const t = text.caseStudy
  const { caseStudies } = usePortfolio()
  const cs = caseStudies[id]
  if (!cs) return <Navigate to="/projects" replace />

  const overview = (cs.overview || []).filter((o) => has(o.value))
  const split = cs.aiSplit || {}
  const splitRows = [
    { key: 'me', label: t.splitMe, value: split.me },
    { key: 'ai', label: t.splitAi, value: split.ai },
    { key: 'how', label: t.splitHow, value: split.how },
  ].filter((r) => has(r.value))

  return (
    <article className="max-w-[800px] mx-auto px-6 pt-8 pb-20 flex flex-col gap-10 text-pf-ink">
      <div className="flex flex-col gap-5">
        <Link to="/#side" className="self-start py-2 text-sm font-semibold text-pf-accent hover:text-pf-accent-hover">
          {t.back}
        </Link>
        {!cs.video && cs.image && (
          <div className={`${CARD} overflow-hidden aspect-video bg-pf-shot`}>
            <img src={cs.image} alt={text.projects.screen(cs.title)} className="w-full h-full object-cover object-top" />
          </div>
        )}
        <div className={cs.video ? 'flex flex-col md:flex-row md:items-center gap-6 md:gap-10' : ''}>
          {cs.video && <CaseVideo video={cs.video} />}
          <div className="flex flex-col gap-3">
            <h1 className="m-0 text-[32px] leading-[1.3] font-bold break-keep">{cs.title}</h1>
            {cs.subtitle && <p className="m-0 -mt-1 text-[16px] font-semibold text-pf-accent break-keep">{cs.subtitle}</p>}
            {cs.summary && <p className="m-0 text-[17px] leading-[1.7] text-pf-muted break-keep">{cs.summary}</p>}
            {has(cs.links) && <CaseLinks links={cs.links} />}
            {!has(cs.links) && cs.demo && (
              <a
                href={cs.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start mt-1 px-4 py-2.5 rounded-lg bg-pf-accent hover:bg-pf-accent-hover text-white text-sm font-semibold"
              >
                {t.visit}
              </a>
            )}
          </div>
        </div>
      </div>

      {overview.length > 0 && (
        <Block title={t.overview}>
          <dl className={`${CARD} m-0 px-6 py-5 flex flex-col gap-3 text-[15px] leading-[1.6]`}>
            {overview.map((o) => (
              <div key={o.label} className="flex flex-col sm:flex-row gap-1 sm:gap-4">
                <dt className="shrink-0 w-12 font-semibold text-pf-muted">{o.label}</dt>
                <dd className="m-0">{o.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {has(cs.why) && (
        <Block title={t.why}>
          <p className="m-0 text-[15px] leading-[1.8]">{cs.why}</p>
        </Block>
      )}

      {has(cs.roles) && <RolesBlock roles={cs.roles} />}

      {has(cs.decisions) && (
        <Block title={t.decisions}>
          <ol className="m-0 p-0 list-none flex flex-col gap-3">
            {cs.decisions.map((d, i) => (
              <li key={d.title} className={`${CARD} px-6 py-4 flex gap-3`}>
                <span className="shrink-0 text-[15px] font-bold text-pf-accent">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-[16px] font-bold">{d.title}</h3>
                  {d.body && <p className="m-0 text-[15px] leading-[1.7] text-pf-muted">{d.body}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {splitRows.length > 0 && (
        <Block title={t.split}>
          <dl className={`${CARD} m-0 px-6 py-5 flex flex-col gap-3 text-[15px] leading-[1.7]`}>
            {splitRows.map((r) => (
              <div key={r.key} className="flex items-baseline gap-3">
                <dt
                  className={`shrink-0 min-w-[40px] text-center text-xs font-semibold rounded-md px-1.5 py-0.5 ${
                    r.key === 'me' ? 'text-white bg-pf-accent' : 'text-pf-muted bg-pf-bg border border-pf-line'
                  }`}
                >
                  {r.label}
                </dt>
                <dd className="m-0">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      {has(cs.features) && (
        <Block title={t.features}>
          <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
            {cs.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Block>
      )}

      {has(cs.timeline) && <TimelineBlock timeline={cs.timeline} />}

      {has(cs.troubles) && (
        <Block title={cs.video ? t.solved : t.troubles}>
          <div className="flex flex-col gap-3">
            {cs.troubles.map((tr) => (
              <div key={tr.problem} className={`${CARD} px-6 py-5 flex flex-col gap-2 text-[15px] leading-[1.7]`}>
                {[
                  [t.problem, tr.problem],
                  [t.cause, tr.cause],
                  [t.solution, tr.solution],
                ]
                  .filter(([, v]) => has(v))
                  .map(([label, v]) => (
                    <p key={label} className="m-0">
                      <span className="font-semibold text-pf-accent mr-2">{label}</span>{' '}
                      {v}
                    </p>
                  ))}
              </div>
            ))}
          </div>
        </Block>
      )}

      {has(cs.metrics) && <MetricsBlock metrics={cs.metrics} />}

      {has(cs.results) && (
        <Block title={t.results}>
          <ul className="m-0 pl-5 flex flex-col gap-1.5 text-[15px] leading-[1.7] list-disc marker:text-pf-accent">
            {cs.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Block>
      )}
      {has(cs.next) && <ListBlock title={t.next} items={cs.next} />}

      {cs.note && <p className="m-0 text-sm leading-[1.7] text-pf-muted">{cs.note}</p>}
    </article>
  )
}
