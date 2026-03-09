function LogosSection() {
  const logos = [
    { name: 'Brandname', tagline: 'Your slogan here', icon: 'circuit' },
    { name: 'Brandname', tagline: 'Your slogan here', icon: 'shape' },
    { name: 'Company', tagline: 'Your slogan here', icon: 'gear' },
    { name: 'Ecoh', tagline: 'Your tagline', icon: 'flame' },
    { name: 'Company', tagline: 'Your slogan here', icon: 'shield' },
  ]

  const iconMap = {
    circuit: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="12" r="2" />
        <circle cx="28" cy="20" r="2" />
        <circle cx="20" cy="28" r="2" />
        <circle cx="12" cy="20" r="2" />
        <path d="M20 14v4M26 20h-4M20 26v-4M14 20h4" />
      </svg>
    ),
    shape: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M20 8l8 8-8 8-8-8 8-8z" />
        <path d="M8 20l8 8 8-8-8-8-8 8z" />
      </svg>
    ),
    gear: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <circle cx="20" cy="20" r="6" />
        <path d="M20 6v4M20 30v4M6 20h4M30 20h4M10.34 10.34l2.83 2.83M26.83 26.83l2.83 2.83M10.34 29.66l2.83-2.83M26.83 13.17l2.83-2.83" />
        <circle cx="20" cy="20" r="10" />
      </svg>
    ),
    flame: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M20 8c-4 4-8 10-8 16a8 8 0 1016 0c0-6-4-12-8-16z" />
        <path d="M20 20v12" />
      </svg>
    ),
    shield: (
      <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M20 6l-12 4v8c0 8 8 14 12 16 4-2 12-8 12-16v-8l-12-4z" />
      </svg>
    ),
  }

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {logos.map((logo) => (
            <div
              key={`${logo.name}-${logo.icon}`}
              className="flex items-center gap-3 text-gray-400 hover:text-gray-500 transition-colors"
            >
              <span className="shrink-0 flex items-center justify-center">
                {iconMap[logo.icon]}
              </span>
              <div>
                <p className="font-semibold text-gray-500 text-sm sm:text-base">{logo.name}</p>
                <p className="text-xs text-gray-400">{logo.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogosSection
