import { Link } from 'react-router-dom'
import AppCard from '../components/AppCard'
import { useApps, useT } from '../i18n'
import { SectionHead } from '../components/portfolio/ui'

// 예전 홈에 있던 앱 카드 목록과 개발 일지를 옮겨 온 페이지 (/apps)
export default function Apps() {
  const t = useT().apps
  const apps = useApps()
  const showcaseApps = apps.filter((app) => app.external || app.showcase)
  const miniApps = apps.filter((app) => !app.external && !app.showcase)

  return (
    <div className="max-w-[1080px] mx-auto px-6 pt-10 pb-20 flex flex-col gap-[72px] text-pf-ink">
      <section id="showcase" className="flex flex-col gap-7 scroll-mt-24">
        <SectionHead label={t.label} title={t.showcase(showcaseApps.length)}>
          <p className="m-0 text-base leading-[1.7] text-pf-muted">
            {t.showcaseText}
          </p>
        </SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {showcaseApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section id="miniapps" className="flex flex-col gap-7 scroll-mt-24">
        <SectionHead label={t.label} title={t.practice(miniApps.length)}>
          <p className="m-0 text-base leading-[1.7] text-pf-muted">
            {t.practiceText}
          </p>
        </SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {miniApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section id="devlog" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-7 py-6 bg-pf-band rounded-xl">
        <div className="text-[15px] leading-[1.6] text-pf-muted">
          <b className="text-pf-ink">{t.devlog}</b> {t.devlogText}
        </div>
        <div className="flex gap-6">
          <Link to="/devlog" className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover">
            {t.devlog}
          </Link>
          <Link to="/dashboard" className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-pf-accent hover:text-pf-accent-hover">
            {t.dashboard}
          </Link>
        </div>
      </section>
    </div>
  )
}
