function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col overflow-hidden">
      {/* Background: Pexels plumber/repair (hotlink-friendly). Unsplash often blocks localhost. */}
      <div className="absolute inset-0 bg-[#1e3a5f]">
        <img
          src="https://images.pexels.com/photos/6474500/pexels-photo-6474500.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[#1e3a5f]/85" aria-hidden />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(135deg, transparent 40%, rgba(30,58,95,0.4) 50%, transparent 60%), linear-gradient(45deg, transparent 30%, rgba(22,45,71,0.3) 50%, transparent 70%)',
          }}
          aria-hidden
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-start lg:items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16 pb-32 lg:pt-24 lg:pb-40">
        {/* Left: orange bar + text – left-aligned on mobile */}
        <div className="flex-1 flex flex-col lg:max-w-xl w-full text-left">
          <div className="flex items-stretch gap-4">
            <div className="w-1 shrink-0 bg-[#f97316] rounded-full" aria-hidden />
            <div>
              <p className="text-white/90 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Trusted & Professional Service
              </p>
              <h1 className="text-white font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Quality
                <br />
                Plumbing
                <br />
                Repair
                <br />
                Service
              </h1>
            </div>
          </div>
          <a href="#get-a-quote" className="mt-8 btn-angled px-8 py-4 self-start">
            Get a Quote
          </a>
        </div>

        {/* Right: your image + subtle orange overlay */}
        <div className="flex-1 flex justify-center lg:justify-end mt-12 lg:mt-0 w-full max-w-md lg:max-w-lg">
          <div className="relative w-full aspect-[4/3] max-h-[320px] overflow-hidden border border-white/20 shadow-xl">
            <img
              src={`${import.meta.env.BASE_URL}hero.avif`}
              alt="Plumbing service"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#1e3a5f]/40" aria-hidden />
          </div>
        </div>
      </div>

      {/* Bottom: two triangles (white left, orange right) meeting at one diagonal */}
      <div className="relative z-10 w-full h-24 sm:h-28 lg:h-32" aria-hidden>
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-white"
          style={{ clipPath: 'polygon(0 100%, 0 0, 50% 100%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-full bg-[#f97316]"
          style={{ clipPath: 'polygon(100% 100%, 50% 100%, 100% 0)' }}
        />
      </div>
    </section>
  )
}

export default Hero
