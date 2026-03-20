const skillCategories = [
  {
    title: 'Development',
    skills: [
      { name: 'WordPress', level: 95 },
      { name: 'HTML/CSS', level: 98 },
      { name: 'JavaScript', level: 90 },
      { name: 'React', level: 85 },
      { name: 'PHP', level: 88 },
    ],
  },
  {
    title: 'Design',
    skills: [
      { name: 'UI/UX Design', level: 92 },
      { name: 'Figma', level: 90 },
      { name: 'Web Design', level: 95 },
      { name: 'Responsive Design', level: 96 },
      { name: 'Brand Identity', level: 85 },
    ],
  },
];

const tools = [
  { name: 'WordPress', icon: '🌐' },
  { name: 'React', icon: '⚛️' },
  { name: 'Figma', icon: '🎨' },
  { name: 'JavaScript', icon: '💛' },
  { name: 'PHP', icon: '🐘' },
  { name: 'MySQL', icon: '🗄️' },
  { name: 'Tailwind', icon: '💨' },
  { name: 'Git', icon: '📦' },
  { name: 'Node.js', icon: '💚' },
  { name: 'Photoshop', icon: '📸' },
  { name: 'REST APIs', icon: '🔌' },
  { name: 'Stripe', icon: '💳' },
];

export default function Skills() {
  return (
    <section id="skills" className="section-spacing relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium tracking-wider uppercase">Expertise</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 gradient-text">
            Skills & Tools
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 mt-4">
            Technologies and tools I use to bring your digital vision to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category) => (
            <div key={category.title} className="glass-card rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6">{category.title}</h3>
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/80 font-medium">{skill.name}</span>
                      <span className="text-indigo-400 font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="glass-card rounded-3xl p-8 lg:p-12">
          <h3 className="text-xl font-semibold text-white mb-8 text-center">Tools & Technologies</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="group glass-card glass-card-hover rounded-2xl p-4 flex flex-col items-center gap-3 cursor-pointer"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                  {tool.icon}
                </span>
                <span className="text-white/70 text-sm font-medium text-center group-hover:text-white transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Capabilities */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="glass-card glass-card-hover rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Fast Performance</h4>
            <p className="text-white/60 text-sm">Optimized code for lightning-fast load times and smooth UX</p>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Responsive Design</h4>
            <p className="text-white/60 text-sm">Pixel-perfect on all devices from mobile to desktop</p>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">SEO Optimized</h4>
            <p className="text-white/60 text-sm">Built for visibility and higher search rankings</p>
          </div>
        </div>
      </div>
    </section>
  );
}
