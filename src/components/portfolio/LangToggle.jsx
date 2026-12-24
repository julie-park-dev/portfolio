import { setLang, useLang, useT } from '../../i18n'

const OPTIONS = [
  { lang: 'ko', label: 'KO', name: '한국어' },
  { lang: 'en', label: 'EN', name: 'English' },
]

// 헤더 언어 전환 KO / EN. 누르는 자리는 44px, 지금 언어는 체리색
export default function LangToggle() {
  const lang = useLang()
  const t = useT()
  return (
    <div role="group" aria-label={t.header.language} className="flex items-center -mr-2.5 text-[14px] font-semibold">
      {OPTIONS.map((o, i) => (
        <span key={o.lang} className="flex items-center">
          {i > 0 && (
            <span className="text-pf-line-strong" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            lang={o.lang}
            aria-label={`${o.label}, ${o.name}`}
            aria-pressed={lang === o.lang}
            onClick={() => setLang(o.lang)}
            className={`min-w-[44px] min-h-[44px] p-0 bg-transparent border-0 cursor-pointer transition-colors ${
              lang === o.lang ? 'text-pf-accent' : 'text-pf-muted hover:text-pf-accent'
            }`}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  )
}
