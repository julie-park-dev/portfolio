import { usePortfolio, useT } from '../../i18n'
import { copyEmail } from './copyEmail'
import { Reveal } from './motion'
import { Squiggle } from './ui'

// 버튼 3개(복사, GitHub, LinkedIn): 768px 미만은 복사가 한 줄 전체 폭, 그 아래 링크 2칸 (메인 버튼과 같은 모양)
const PILL =
  'inline-flex items-center justify-center min-h-[44px] md:min-h-[48px] px-2 md:px-6 rounded-full text-[14px] md:text-[15px] font-semibold transition-colors'

// 링크 아이콘 (24×24, 글자색을 따라감)
const ICONS = {
  github:
    'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
}

function IconLink({ href, icon, label, newTab }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${PILL} gap-2 border border-white/50 text-white hover:border-white hover:bg-white/10`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="shrink-0">
        <path d={ICONS[icon]} />
      </svg>
      {label}
      <span className="sr-only"> {newTab}</span>
    </a>
  )
}

// 07 / Contact: 진한 남색 띠. 폰은 라벨·메일 아래 버튼, PC 는 메일 오른쪽에 버튼
export default function ContactBand() {
  const { common } = useT()
  const { profile, sections } = usePortfolio()
  return (
    <Reveal
      id={sections.contact.id}
      className="scroll-mt-32 md:scroll-mt-20 bg-pf-ink text-white rounded-xl px-7 py-9 md:px-10 md:py-11 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div className="flex flex-col gap-2 min-w-0">
        {/* 남색 위 작은 글씨는 연분홍(pf-band)으로 대비 확보 */}
        <div className="text-[13px] font-semibold tracking-[0.04em] text-pf-band">{sections.contact.label}</div>
        {/* 메일 주소는 한 덩어리로 (중간에서 줄바꿈 안 함) */}
        {profile.email && (
          <>
            <h2 tabIndex={-1} className="pf-focus-target m-0 text-[16px] md:text-[20px] leading-[1.4] font-bold whitespace-nowrap">{profile.email}</h2>
            <Squiggle />
          </>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 md:flex md:shrink-0 md:gap-3">
        {profile.email && (
          <button
            type="button"
            onClick={copyEmail}
            aria-label={common.copyEmail}
            className={`${PILL} bg-white text-pf-ink hover:bg-pf-band cursor-pointer border-0 max-md:col-span-2`}
          >
            {common.copy}
          </button>
        )}
        {profile.github && <IconLink href={profile.github} icon="github" label="GitHub" newTab={common.newTab} />}
        {profile.linkedin && <IconLink href={profile.linkedin} icon="linkedin" label="LinkedIn" newTab={common.newTab} />}
      </div>
      </div>
    </Reveal>
  )
}
