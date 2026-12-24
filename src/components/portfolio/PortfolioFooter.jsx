import { usePortfolio, useT } from '../../i18n'
import { CopyToast } from './copyEmail'

// 포트폴리오 화면 푸터: 한 줄(좁으면 두 줄). 이 사이트 저장소 링크는 왼쪽에 붙임(오른쪽 아래는 구석 치즈냥 자리). 연락처 묶음은 홈의 Contact 띠(ContactBand)에 있음
export default function PortfolioFooter() {
  const t = useT()
  const { profile } = usePortfolio()
  return (
    <footer className="mt-auto">
      <div className="max-w-[1080px] mx-auto px-6 py-8 border-t border-pf-line text-sm text-pf-muted flex flex-wrap items-center gap-x-6">
        <span>
          © {profile.name}
          {profile.updated && <>{t.common.sep}{t.footer.updated} {profile.updated}</>}
        </span>
        {profile.siteRepo && (
          <a
            href={profile.siteRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-pf-accent transition-colors"
          >
            {t.footer.source}
            <span className="sr-only"> {t.common.newTab}</span>
          </a>
        )}
      </div>
      <CopyToast />
    </footer>
  )
}
