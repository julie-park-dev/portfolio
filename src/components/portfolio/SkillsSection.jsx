import { useLang, usePortfolio, useT } from '../../i18n'
import { CARD, SectionHead } from './ui'
import { PopGroup, Reveal } from './motion'

// 카드 안 두 줄: 왼쪽 작은 라벨(실무 / 개인 프로젝트), 오른쪽 칩. 768px 미만은 라벨이 칩 위
// 칩: 실무는 연분홍 배경 + 진한 체리 글씨, 개인 프로젝트는 흰 배경 + 체리 테두리 + 체리 글씨 (회색 안 씀, 빈칸처럼 안 보이게)
const ROWS = [
  { kind: 'work', chip: 'bg-pf-band border-pf-band text-pf-accent' },
  { kind: 'side', chip: 'bg-white border-pf-accent/50 text-pf-accent' },
]

function SkillChip({ name, chip, index, delay }) {
  return (
    <li
      style={{ '--i': index, '--d': `${delay}ms` }}
      className={`pf-pop pf-pop-chip inline-flex items-center px-2.5 py-0.5 md:px-3 md:py-1 rounded-full border text-[13px] md:text-[14px] leading-[1.5] font-medium ${chip}`}>
      {name}
    </li>
  )
}

function SkillRows({ items, delay }) {
  const t = useT().skills
  let n = 0 // 칩 등장 순서는 카드 안에서 이어서
  return (
    <dl className="m-0 flex flex-col gap-2.5 md:gap-3">
      {ROWS.map(({ kind, chip }) => {
        const list = items.filter((it) => it.kind === kind)
        if (list.length === 0) return null
        return (
          <div key={kind} className="flex flex-col gap-1.5 md:flex-row md:items-start md:gap-3">
            <dt className="shrink-0 md:w-[84px] md:pt-[5px] text-[12px] md:text-[13px] font-semibold text-pf-muted">{t[kind]}</dt>
            <dd className="m-0 flex-1 min-w-0">
              <ul className="m-0 p-0 list-none flex flex-wrap gap-1.5 md:gap-2">
                {list.map((it) => (
                  <SkillChip key={it.name} name={it.name} chip={chip} index={n++} delay={delay} />
                ))}
              </ul>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

function CheckIcon() {
  return (
    <svg className="shrink-0 mt-[5px] w-4 h-4 text-pf-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// 05 / Skills: 기술 4칸(PC 2×2, 카드마다 실무 / 개인 프로젝트 줄) + 자격·수료 2칸
export default function SkillsSection() {
  const { skills: t, common } = useT()
  // 영어는 자격 이름이 길어 PC 에서도 기관·날짜를 이름 아래 줄에 (폰과 같은 모양)
  const stacked = useLang() === 'en'
  const { sections, skillsTitle, skillGroups, licenses, certificates } = usePortfolio()
  const anthropicCerts = certificates.filter((c) => c.issuer === 'Anthropic')
  const otherCerts = certificates.filter((c) => c.issuer !== 'Anthropic')

  return (
    <Reveal className="flex flex-col gap-5 md:gap-7">
      <SectionHead id={sections.skills.id} label={sections.skills.label} title={skillsTitle} />

      <PopGroup className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        {skillGroups.map(({ label, items }, gi) => (
          <div key={label} style={{ '--i': gi }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3`}>
            <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">{label}</h3>
            {/* 칩은 카드가 자리 잡은 뒤(카드 순서 × 70ms + 0.2초)부터 순서대로 */}
            <SkillRows items={items} delay={gi * 70 + 200} />
          </div>
        ))}
      </PopGroup>

      <PopGroup className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        <div style={{ '--i': 0 }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3`}>
          <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">{t.licenses}</h3>
          {/* 체크 + 이름(굵게) + note(작은 회색) / 오른쪽 발급 기관·날짜. 768px 미만은 이름 줄 아래 "기관 · 날짜" */}
          <ul className="m-0 p-0 list-none flex flex-col gap-2 md:gap-2.5 text-[14px] md:text-[15px] leading-[1.6] text-pf-ink">
            {licenses.map((l) => (
              <li key={l.name} className="flex gap-2">
                <CheckIcon />
                <div className={`flex-1 min-w-0 flex flex-col ${stacked ? '' : 'md:flex-row md:items-baseline md:justify-between md:gap-4'}`}>
                  <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                    <b className="font-bold">{l.name}</b>
                    {l.note && <span className="text-[13px] text-pf-muted">{l.note}</span>}
                  </p>
                  <p className={`m-0 text-[13px] text-pf-muted ${stacked ? '' : 'md:shrink-0 md:text-right'}`}>
                    {l.issuer}
                    {l.date && (
                      <>
                        <span className={stacked ? '' : 'md:hidden'}>{common.sep}</span>
                        {!stacked && <span className="max-md:hidden"> </span>}
                        <span className={`tabular-nums ${stacked ? '' : 'md:ml-1'}`}>{l.date}</span>
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div id="certs" style={{ '--i': 1 }} className={`pf-pop ${CARD} p-4 md:p-6 flex flex-col gap-2.5 md:gap-3 scroll-mt-32 md:scroll-mt-20`}>
          <h3 className="m-0 text-[16px] md:text-[17px] font-bold text-pf-ink">{t.certs}</h3>
          <div className="flex flex-col gap-1 md:gap-2 text-[14px] md:text-[15px] leading-[1.6] text-pf-ink">
            {/* Anthropic 과정은 접지 않고 항상 펼침(폰 포함). 이름마다 수료증 링크(새 탭) */}
            {anthropicCerts.length > 0 && (
              <div className="flex flex-col gap-1">
                <p className="m-0">{t.anthropic(anthropicCerts.length)}</p>
                <ul className="m-0 mb-1 p-0 list-none flex flex-wrap gap-x-4 gap-y-1 text-[13px] leading-[1.5]">
                  {anthropicCerts.map((c) => (
                    <li key={c.name}>
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pf-accent hover:text-pf-accent-hover underline underline-offset-2"
                        >
                          {c.name}
                          <span className="sr-only"> {t.certLink}</span>
                        </a>
                      ) : (
                        c.name
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {otherCerts.map((c) => (
              <div key={c.name}>
                {c.name}, {c.date}
              </div>
            ))}
          </div>
        </div>
      </PopGroup>
    </Reveal>
  )
}
