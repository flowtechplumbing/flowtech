/** Reusable content for top bar - used in desktop TopHeader and in mobile burger menu */
export function TopHeaderContent({ variant = 'bar' }) {
  const isMobile = variant === 'mobile'
  const wrap = isMobile ? 'flex flex-col gap-4 py-4' : 'flex flex-wrap items-center justify-between gap-4 py-3'
  const leftClass = isMobile ? 'flex flex-col gap-2' : 'flex flex-wrap items-center gap-4'
  const linkClass = isMobile ? 'text-gray-700 hover:text-[#1e3a5f]' : 'top-header-link'

  return (
    <div className={isMobile ? 'bg-gray-50 border-b border-gray-200' : ''}>
      <div className={isMobile ? 'px-4' : ''}>
        <div className={wrap}>
          <div className={leftClass}>
            <a
              href="mailto:needhelp@company.com"
              className={`flex items-center gap-2 transition-colors ${isMobile ? 'text-gray-700 hover:text-[#1e3a5f]' : 'text-gray-300 hover:text-white'}`}
            >
              <svg className="w-4 h-4 text-[#f97316] shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              needhelp@company.com
            </a>
            {!isMobile && <span className="text-gray-500 hidden sm:inline">|</span>}
            <span className={`flex items-center gap-2 ${isMobile ? 'text-gray-700' : 'text-gray-300'}`}>
              <svg className="w-4 h-4 text-[#f97316] shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              88 Broklyn Golden Street. New York
            </span>
          </div>

          <div className={isMobile ? 'flex flex-wrap gap-2' : 'flex items-center gap-2'}>
            <a href="#call" className={linkClass}>Call</a>
            <span className={isMobile ? 'text-gray-400' : 'text-gray-500'}>|</span>
            <a href="#support" className={linkClass}>Support</a>
            <span className={isMobile ? 'text-gray-400' : 'text-gray-500'}>|</span>
            <a href="#contact" className={linkClass}>Contact</a>
          </div>

          <div className={`flex items-center gap-4 ${isMobile ? 'gap-4' : 'bg-[#162d47] pl-6 pr-6 -mr-4 sm:-mr-6 lg:-mr-8 py-3 sm:pr-8 lg:pr-12'}`}>
            <a href="#twitter" className={isMobile ? 'text-[#1e3a5f] hover:text-[#f97316]' : 'text-white hover:text-[#f97316]'} aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="#facebook" className={isMobile ? 'text-[#1e3a5f] hover:text-[#f97316]' : 'text-white hover:text-[#f97316]'} aria-label="Facebook">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="#pinterest" className={isMobile ? 'text-[#1e3a5f] hover:text-[#f97316]' : 'text-white hover:text-[#f97316]'} aria-label="Pinterest">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.013 11.985.013L12.017 0z" /></svg>
            </a>
            <a href="#instagram" className={isMobile ? 'text-[#1e3a5f] hover:text-[#f97316]' : 'text-white hover:text-[#f97316]'} aria-label="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function TopHeader() {
  return (
    <header className="hidden lg:block bg-[#1e3a5f] text-gray-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TopHeaderContent variant="bar" />
      </div>
    </header>
  )
}

export default TopHeader
