function IntroductionSection() {
  return (
    <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
      {/* Dots pattern – top right, fading toward center */}
      <div
        className="absolute top-0 right-0 w-full max-w-2xl h-96 lg:max-w-3xl lg:h-[28rem]"
        aria-hidden
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
          opacity: 0.5,
          maskImage: 'linear-gradient(to left, black 0%, transparent 65%)',
          WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
          {/* Left column: orange arc + images + video overlay */}
          <div className="lg:col-span-5 lg:pr-8 relative">
            <div
              className="absolute -left-8 top-1/2 -translate-y-1/2 w-48 h-48 lg:w-64 lg:h-64 border-[12px] border-[#f97316] rounded-full"
              style={{ clipPath: 'inset(0 50% 0 0)' }}
              aria-hidden
            />
            <div className="relative pl-8 lg:pl-12">
              <div className="relative aspect-[4/3] overflow-hidden shadow-lg">
                <img
                  src={`${import.meta.env.BASE_URL}intro.avif`}
                  alt="Plumbing service"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1e3a5f]/80 pointer-events-none" aria-hidden />
              </div>
            </div>
          </div>

          {/* Orange vertical line separator – half height of right content */}
          <div className="hidden lg:flex justify-center col-span-1 pt-8" aria-hidden>
            <div className="w-px bg-[#f97316] min-h-[240px]" />
          </div>

          {/* Right column: text + features + CTA */}
          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[#f97316] text-sm font-semibold tracking-[0.2em] uppercase mb-2">
              Our Introduction
            </p>
            <div className="w-12 h-0.5 bg-[#f97316] mb-6" aria-hidden />

            <h2 className="text-[#1e3a5f] font-bold text-3xl sm:text-4xl lg:text-[2.5rem] leading-tight mb-6">
              Quality{' '}
              <span className="text-[#f97316]">Plumbing Repair Service</span>
              {' '}With Reliable Solutions
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              From leak repairs and drain cleaning to water heater installation, our licensed plumbers deliver fast, reliable service. We’re here for emergencies and scheduled maintenance.
            </p>

            {/* Feature blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#f97316]/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1e3a5f] font-semibold text-lg">Licensed Plumbers</h3>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#f97316]/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1e3a5f] font-semibold text-lg">Residential & Commercial</h3>
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              We handle everything from burst pipes and blocked drains to boiler servicing and new installations. Same-day emergency call-outs available when you need us most.
            </p>

            {/* CTA: Discover More + Call */}
            <div className="flex flex-wrap items-center gap-6">
              <a href="#get-a-quote" className="btn-angled px-8 py-4">
                Get a Quote
              </a>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Call Us Anytime</p>
                  <a href="tel:+448001234567" className="text-[#1e3a5f] font-bold text-lg hover:text-[#f97316] transition-colors">
                    0800 123 4567
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IntroductionSection
