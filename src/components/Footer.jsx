export default function Footer() {
  return (
    <footer className="border-t border-pink-100 bg-white mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-400">
        <p>
          Julie Park — 기획부터 배포까지, AI와 함께 만든 미니앱
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
          <p>
            Made with{' '}
            <span className="text-[#FF6B8A]">♥</span>
            {' '}by Julie Park
          </p>
        </div>
      </div>
    </footer>
  )
}
