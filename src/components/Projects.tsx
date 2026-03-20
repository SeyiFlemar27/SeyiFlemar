const projects = [
  {
    title: 'LuxeStay Vacation Rentals',
    category: 'Vacation Rental Platform',
    description: 'A premium booking platform for luxury vacation homes with integrated payment processing and calendar sync.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    tags: ['WordPress', 'Booking System', 'Payment Integration'],
    gradient: 'from-amber-500/80 to-orange-600/80',
  },
  {
    title: 'PropManage Pro',
    category: 'Property Management',
    description: 'Comprehensive property management dashboard with tenant portals, maintenance requests, and financial reporting.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    tags: ['Web App', 'Dashboard', 'Analytics'],
    gradient: 'from-emerald-500/80 to-teal-600/80',
  },
  {
    title: 'WaveSound Music',
    category: 'Music Streaming',
    description: 'Modern music streaming platform with playlist creation, artist profiles, and seamless audio playback.',
    image: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=800&q=80',
    tags: ['React', 'Audio API', 'UI/UX'],
    gradient: 'from-purple-500/80 to-pink-600/80',
  },
  {
    title: 'StreamLive Hub',
    category: 'Live Streaming',
    description: 'Real-time broadcasting platform with chat integration, donations, and multi-platform streaming capabilities.',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&q=80',
    tags: ['WebRTC', 'Real-time', 'Chat'],
    gradient: 'from-cyan-500/80 to-blue-600/80',
  },
  {
    title: 'CoastalHomes Realty',
    category: 'Hotel Website',
    description: 'Elegant hotel website with room booking, virtual tours, and amenity showcases for a beachfront resort.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    tags: ['WordPress', 'SEO', 'Booking'],
    gradient: 'from-blue-500/80 to-indigo-600/80',
  },
  {
    title: 'QuickRent STR',
    category: 'Short-Term Rental',
    description: 'Airbnb-style booking system with instant reservations, guest reviews, and dynamic pricing integration.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    tags: ['React', 'API Integration', 'Calendar Sync'],
    gradient: 'from-rose-500/80 to-red-600/80',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-spacing relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 gradient-text">
            Selected Projects
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 mt-4">
            A showcase of recent work spanning hospitality, music, and streaming platforms
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative rounded-3xl overflow-hidden glass-card glass-card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-300`} />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="glass-card px-3 py-1.5 rounded-full text-xs font-medium text-white">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <div className="mt-6 flex items-center gap-2 text-indigo-400 text-sm font-medium group-hover:text-indigo-300 transition-colors">
                  <span>View Project</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="btn-secondary px-8 py-4 rounded-full text-base font-semibold text-white inline-flex items-center gap-2"
          >
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
