function WhyChooseUsSection() {
  return (
    <section>
      {/* Orange CTA banner */}
      <div className="bg-[#f97316] px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-white font-bold text-xl sm:text-2xl lg:text-3xl">
              Need A Plumber?
            </h2>
            <a
              href="tel:+448001234567"
              className="flex-shrink-0 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Call"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-white/90 text-sm">Get professional help</p>
            <a href="tel:+448001234567" className="text-white font-bold text-lg sm:text-xl hover:underline">
              0800 123 4567
            </a>
          </div>
        </div>
      </div>

      {/* Main: dark left panel + image right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-0">
        {/* Left: Why Choose Us */}
        <div className="relative bg-[#2d3748] px-6 py-12 lg:py-16 lg:px-12 overflow-hidden">
          {/* Dots pattern – bottom left, grey, fading toward top-right */}
          <div
            className="absolute bottom-0 left-0 w-full max-w-2xl h-96 lg:max-w-3xl lg:h-[28rem]"
            aria-hidden
            style={{
              backgroundImage: 'radial-gradient(circle, #718096 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
              opacity: 0.5,
              maskImage: 'linear-gradient(to top right, black 0%, transparent 65%)',
              WebkitMaskImage: 'linear-gradient(to top right, black 0%, transparent 65%)',
            }}
          />
          <div className="relative z-10">
          <p className="text-white text-xs font-semibold tracking-widest uppercase mb-2">
            Why Choose Us
          </p>
          <div className="w-10 h-0.5 bg-[#f97316] mb-6" />
          <h3 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-6">
            Solutions for Every Plumbing Problem
          </h3>
          <p className="text-gray-400 leading-relaxed mb-8">
            From emergency leaks to planned upgrades, our licensed plumbers deliver reliable, upfront service. We fix it right the first time.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#f97316] flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Affordable Service Prices</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Clear, upfront quotes with no surprise charges. We’ll agree the price before we start the job.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#f97316] flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">24/7 Emergency Call-Out</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Burst pipe or no hot water? We offer round-the-clock emergency plumbing when you need us most.
                </p>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80"
            alt="Professional plumber at work"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#1e3a5f]/40 pointer-events-none" aria-hidden />
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
