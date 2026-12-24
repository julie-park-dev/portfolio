import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getApps } from '../i18n/content'

const apps = getApps('ko') // 미니앱 화면은 한국어만

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isHome = location.pathname === '/'
  const isApps = location.pathname === '/apps'
  const currentApp = apps.find((a) => a.path === location.pathname)

  // 실전/연습 섹션으로 스크롤 — 앱 목록은 /apps 로 옮겨짐
  function goSection(id) {
    setMobileOpen(false)
    if (isApps) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/apps')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 350)
    }
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-pink-100">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* 좌측: 로고 or 뒤로가기 */}
        <div className="flex items-center gap-3">
          {!isHome && (
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#FF6B8A] transition-colors mr-1"
              aria-label="홈으로"
            >
              <span>←</span>
              <span>홈으로</span>
            </button>
          )}
          <Link
            to="/"
            className="flex items-center gap-1.5 font-bold text-xl text-[#FF6B8A] hover:opacity-80 transition-opacity"
          >
            <span>Julie Park</span>
          </Link>
        </div>

        {/* 우측 */}
        <div className="flex items-center gap-3">
          {/* 실전/연습 탭 — 데스크톱 */}
          <div className="hidden sm:flex items-center bg-gray-100 rounded-full p-0.5">
            <button
              onClick={() => goSection('showcase')}
              className="text-xs font-semibold text-gray-500 hover:text-white hover:bg-[#FF6B8A] px-3 py-1 rounded-full transition-colors"
            >
              🚀 실전
            </button>
            <button
              onClick={() => goSection('miniapps')}
              className="text-xs font-semibold text-gray-500 hover:text-white hover:bg-[#FF6B8A] px-3 py-1 rounded-full transition-colors"
            >
              🧩 연습
            </button>
          </div>

          {/* 대시보드 링크 — 데스크톱 */}
          <Link
            to="/dashboard"
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-[#FF6B8A] transition-colors border border-gray-200 hover:border-[#FF6B8A] px-2.5 py-1 rounded-full"
          >
            📊 대시보드
          </Link>

          <Link
            to="/devlog"
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-[#FF6B8A] transition-colors border border-gray-200 hover:border-[#FF6B8A] px-2.5 py-1 rounded-full"
          >
            📝 개발 일지
          </Link>

          {/* 햄버거 — 모바일 */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="sm:hidden flex flex-col gap-1 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="메뉴"
          >
            <span className={`block w-5 h-0.5 bg-gray-500 transition-transform origin-center ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-500 transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-gray-500 transition-transform origin-center ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-pink-100 bg-white/95 px-4 py-3 flex flex-col gap-2">
          <button
            onClick={() => goSection('showcase')}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#FF6B8A] transition-colors py-1.5 text-left"
          >
            🚀 실전 프로젝트
          </button>
          <button
            onClick={() => goSection('miniapps')}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#FF6B8A] transition-colors py-1.5 text-left"
          >
            🧩 연습 미니앱
          </button>
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#FF6B8A] transition-colors py-1.5"
          >
            📊 대시보드
          </Link>
          <Link
            to="/devlog"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#FF6B8A] transition-colors py-1.5"
          >
            📝 개발 일지
          </Link>
        </div>
      )}
    </header>
  )
}
