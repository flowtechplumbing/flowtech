function WarrantySection() {
  const points = [
    'Parts and labour covered for 5 years on qualifying repairs',
    'Free annual boiler or system check within the warranty period',
    'No hidden fees — transparent pricing on any work outside warranty',
    'Transferable to the next owner if you sell your property',
  ]

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#f97316]/10 text-[#f97316] mb-6">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3a5f] mb-4">
            Warranty on Repair and Service for 5 Years
          </h2>
          <p className="text-gray-600">
            When you choose our plumbing installation or repair service, you get peace of mind with a full 5-year warranty. We stand behind our work and the parts we fit.
          </p>
        </div>

        <ul className="space-y-3 text-left">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f97316]/20 flex items-center justify-center mt-0.5">
                <svg className="w-4 h-4 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-gray-700">{point}</span>
            </li>
          ))}
        </ul>

        <p className="text-center text-gray-500 text-sm mt-10">
          Terms apply. Ask our team for full warranty details when you book.
        </p>
      </div>
    </section>
  )
}

export default WarrantySection
