import { useState } from 'react'

const navItems = [
  { label: 'Home', href: '#', active: true, dropdown: false },
  { label: 'Services', href: '#services', active: false, dropdown: false },
  { label: 'News', href: '#news', active: false, dropdown: false },
  { label: 'Contact', href: '#get-a-quote', active: false, dropdown: false },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Thin dark blue strip at very top */}
      <div className="h-1 bg-[#1e3a5f]" />

      <header className="bg-white shadow-sm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Brand: logo + name */}
            <a href="/" className="flex items-center gap-3 shrink-0">
              <div
                className="w-12 h-12 rounded-full border-2 border-[#1e3a5f] flex items-center justify-center bg-white shrink-0 p-1.5"
                aria-hidden
              >
                <svg viewBox="0 0 32 32" className="w-full h-full" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="14" stroke="#1e3a5f" strokeWidth="2" fill="white" />
                  <path d="M20 8l-2 2 4 4 2-2-4-4zM12 24l2-2-4-4-2 2 4 4z" stroke="#1e3a5f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M10 14l4 4 8-8" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
              <span className="font-heading text-xl font-bold text-[#1e3a5f]">Flowtech</span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={item.active ? 'nav-link nav-link-active' : 'nav-link'}
                >
                  {item.label}
                  {item.dropdown && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>
              ))}
            </nav>

            {/* Right: burger on md/sm, CTA on all; no search/cart */}
            <div className="flex items-center gap-4">
              {/* Burger: visible only below lg */}
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="lg:hidden p-2 text-[#1e3a5f] hover:bg-gray-100 rounded-lg transition-colors"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
              <a href="#get-a-quote" className="btn-get-solution whitespace-nowrap">
                Get a Quote
              </a>
            </div>
          </div>
        </div>

        {/* Mobile menu panel (md and smaller): nav links only */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 overflow-y-auto max-h-[calc(100vh-5rem)] ${
            menuOpen ? 'block' : 'hidden'
          }`}
          aria-hidden={!menuOpen}
        >
          {/* Nav links */}
          <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-3 px-2 rounded-lg font-medium ${
                  item.active ? 'text-[#1e3a5f] bg-gray-100' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar
