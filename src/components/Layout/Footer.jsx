function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const links = [
    'Drain Cleaning',
    'Leak Repair',
    'Water Heaters',
    'Emergency Plumbing',
    'Bathroom & Kitchen',
  ]

  const latestNews = [
    {
      title: 'How to Fix a Leaking Tap and When to Call a Plumber',
      date: 'April 17, 2024',
    },
    {
      title: '5 Signs You Need Drain Cleaning',
      date: 'April 17, 2024',
    },
  ]

  return (
    <footer className="bg-[#2d3748] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Logo + description + contact + social */}
          <div>
            <a href="/" className="flex items-center gap-3 mb-5">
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
              <span className="font-heading text-xl font-bold text-white">Flowtech</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Licensed plumbers for repairs, installations and emergencies. Residential and commercial.
            </p>
            <div className="space-y-3 mb-6">
              <a
                href="tel:+448001234567"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4 text-[#f97316] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                0800 123 4567
              </a>
              <a
                href="mailto:needhelp@company.com"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4 text-[#f97316] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                needhelp@company.com
              </a>
            </div>
            <div className="flex gap-3">
              {['twitter', 'facebook', 'youtube', 'linkedin'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#f97316] text-white flex items-center justify-center hover:bg-[#ea580c] transition-colors"
                  aria-label={social}
                >
                  {social === 'twitter' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  )}
                  {social === 'facebook' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  )}
                  {social === 'youtube' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  )}
                  {social === 'linkedin' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="font-bold text-base mb-5">Links</h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    <span className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-[6px] border-l-[#f97316] shrink-0" aria-hidden />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Latest News */}
          <div>
            <h3 className="font-bold text-base mb-5">Latest News</h3>
            <div className="space-y-4">
              {latestNews.map((item) => (
                <a
                  key={item.title}
                  href="#"
                  className="flex gap-4 group"
                >
                  <div className="w-16 h-16 rounded-full shrink-0 flex flex-col items-center justify-center gap-0.5 bg-gray-600 border-2 border-dashed border-gray-500 text-gray-400 p-1">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[8px] font-medium leading-tight text-center">Upload</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[#f97316] text-sm mb-1">
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {item.date}
                    </div>
                    <p className="text-gray-300 group-hover:text-white transition-colors text-sm line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Instagram */}
          <div>
            <h3 className="font-bold text-base mb-5">Instagram</h3>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square flex flex-col items-center justify-center gap-0.5 bg-gray-600 border-2 border-dashed border-gray-500 text-gray-400 p-1"
                >
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[8px] font-medium leading-tight text-center">Upload</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: copyright + scroll to top */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 Flowtech. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-[#f97316] text-white flex items-center justify-center hover:bg-[#ea580c] transition-colors shrink-0"
            aria-label="Scroll to top"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
