function NewsSection() {
  const articles = [
    {
      title: 'How to Fix a Leaking Tap and When to Call a Plumber',
      date: '17 APR',
      author: 'Admin',
      comments: 2,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      imageAlt: 'Leaking tap and plumbing',
    },
    {
      title: 'When to Replace Your Water Heater',
      date: '12 APR',
      author: 'Admin',
      comments: 2,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
      imageAlt: 'Water heater and heating',
    },
    {
      title: '5 Signs You Need Drain Cleaning',
      date: '05 APR',
      author: 'Admin',
      comments: 2,
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80',
      imageAlt: 'Drain cleaning',
    },
  ]

  return (
    <section id="news" className="py-16 lg:py-24" style={{ backgroundColor: '#f5f7fa' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">
              From the Blog
            </p>
            <span className="w-8 h-0.5 bg-[#f97316]" aria-hidden />
          </div>
          <h2 className="text-[#1e3a5f] font-bold text-2xl sm:text-3xl lg:text-4xl">
            News & Articles
          </h2>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article key={article.title} className="bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm">
              <a href="#" className="block group">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#1e3a5f]/40 pointer-events-none" aria-hidden />
                  <span className="absolute top-3 right-3 bg-[#f97316] text-white text-xs font-bold px-3 py-1.5">
                    {article.date}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[#b45309] text-sm mb-2 flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      By {article.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {article.comments} Comments
                    </span>
                  </p>
                  <h3 className="text-[#1e3a5f] font-bold text-lg group-hover:text-[#f97316] transition-colors">
                    {article.title}
                  </h3>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewsSection
