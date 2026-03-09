import { useState } from 'react'

function ServicesSection() {
  const [learnMoreOpen, setLearnMoreOpen] = useState(false)

  const services = [
    {
      title: 'Drain Cleaning',
      text: 'Clear blocked drains and sewers with professional equipment. Prevent backups and keep your pipes flowing.',
      imageAlt: 'Drain cleaning',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: 'Leak Repair',
      text: 'Fast diagnosis and repair of leaking pipes, taps and fittings. Minimise damage and water waste.',
      imageAlt: 'Leak repair',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: 'Water Heaters',
      text: 'Installation, repair and servicing of boilers and water heaters. Gas and electric systems.',
      imageAlt: 'Water heater service',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 0H5m14 0h2m2 0h-2M9 7h6v10H9V7zM3 7h2v10H3V7zm16 0h2v10h-2V7z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="services" className="bg-[#e8eef3] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header: Some of Our Specialty + Plumbing Services */}
        <div className="py-10 px-4 mb-12 text-center">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <p className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">
              Some of Our Specialty
            </p>
            <span className="w-10 h-0.5 bg-[#f97316]" aria-hidden />
          </div>
          <h2 className="text-[#1a2b4b] font-bold text-3xl sm:text-4xl mt-3">
            Plumbing Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {services.map((item) => (
            <article key={item.title} className="bg-gray-50 overflow-hidden border border-gray-100">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1e3a5f]/40 pointer-events-none" aria-hidden />
              </div>
              <div className="p-5">
                <div className="w-10 h-10 rounded-lg bg-[#f97316]/10 flex items-center justify-center mb-3 text-[#f97316]">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-[#1e3a5f] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{item.text}</p>
                <button
                  type="button"
                  onClick={() => setLearnMoreOpen(true)}
                  className="text-[#f97316] font-medium text-sm hover:underline cursor-pointer bg-transparent border-0 p-0 text-left"
                >
                  Learn more →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#get-a-quote" className="btn-angled px-8 py-4 inline-block">
            Get a Quote
          </a>
        </div>
      </div>

      {/* Learn more modal */}
      {learnMoreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setLearnMoreOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="learn-more-title"
        >
          <div
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLearnMoreOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-500 hover:text-gray-700 rounded"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 id="learn-more-title" className="text-[#1e3a5f] font-bold text-lg mb-3 pr-8">
              Learn more
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              On your real site this will link to a service page and help with SEO.
            </p>
            <button
              type="button"
              onClick={() => setLearnMoreOpen(false)}
              className="mt-6 w-full py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default ServicesSection
