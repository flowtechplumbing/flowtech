import { useRef, useEffect, useState } from 'react'

const AUTO_ADVANCE_MS = 4000
const CAROUSEL_BREAKPOINT = 1024

function ExpertTeamSection() {
  const scrollRef = useRef(null)
  const [isCarousel, setIsCarousel] = useState(false)

  const members = [
    { name: 'Kirk Mathison', role: 'Chief Engineer', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', imageAlt: 'Kirk Mathison' },
    { name: 'Kevin Martin', role: 'Manager', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', imageAlt: 'Kevin Martin' },
    { name: 'Richard Foster', role: 'Manager', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', imageAlt: 'Richard Foster' },
  ]

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${CAROUSEL_BREAKPOINT - 1}px)`)
    const update = () => setIsCarousel(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!isCarousel || !scrollRef.current) return
    const el = scrollRef.current
    const gap = 24
    const advance = () => {
      const card = el.querySelector('article')
      if (!card) return
      const step = card.offsetWidth + gap
      const maxScroll = el.scrollWidth - el.clientWidth
      if (maxScroll <= 0) return
      const next = el.scrollLeft + step
      if (next >= maxScroll - 2) {
        el.scrollTo({ left: 0, behavior: 'auto' })
      } else {
        el.scrollTo({ left: next, behavior: 'smooth' })
      }
    }
    const id = setInterval(advance, AUTO_ADVANCE_MS)
    return () => clearInterval(id)
  }, [isCarousel])

  return (
    <section className="bg-[#f0f4f8] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: text intro */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <p className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">
                Our Expert Members
              </p>
              <span className="w-10 h-0.5 bg-[#f97316]" aria-hidden />
            </div>
            <h2 className="text-[#1e3a5f] font-bold text-3xl sm:text-4xl leading-tight mb-4">
              Professional
              <br />
              <span className="text-[#f97316]">Expert Team</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our team of licensed, experienced plumbers is ready for repairs, installations and emergencies. Trust us with your home or business.
            </p>
          </div>

          {/* Right: team cards – carousel on mobile, grid on desktop */}
          <div className="lg:col-span-7">
            <div
              ref={scrollRef}
              className="team-carousel flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {members.map((member, i) => (
                <article
                  key={member.name}
                  className="snap-center flex-shrink-0 w-[85vw] max-w-[320px] lg:w-full lg:max-w-none bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm relative border-l-4 border-l-[#f97316]"
                  style={{
                    clipPath: 'polygon(0 24px, 24px 0, 100% 0, 100% 100%, 0 100%)',
                  }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <img
                      src={member.image}
                      alt={member.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#1e3a5f]/40 pointer-events-none" aria-hidden />
                  </div>
                  <div className="p-4 border-t-2 border-t-[#f97316]/30">
                    <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-1">
                      {member.role}
                    </p>
                    <p className="text-[#1e3a5f] font-bold">{member.name}</p>
                  </div>
                  {i === 2 && (
                    <a
                      href="#"
                      className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center hover:bg-[#162d47] transition-colors"
                      aria-label="View profile"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExpertTeamSection
