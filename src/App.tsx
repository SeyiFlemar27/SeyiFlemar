import { useState, useEffect } from 'react';

// Icons as simple SVG components
const Icons = {
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  ),
  X: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  ),
  WordPress: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.5 15.5l-4-10.5h2.25l2.25 6 2.25-6h2.25l-4 10.5h-1zm7.5-5.5c0 2.5-1.5 4.5-3.5 5.5l3-8c.3.8.5 1.6.5 2.5z"/>
    </svg>
  ),
  Hotel: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M3 7v14M21 7v14M6 7V4a1 1 0 011-1h10a1 1 0 011 1v3M9 21v-5a1 1 0 011-1h4a1 1 0 011 1v5M9 7h6M9 11h6"/>
    </svg>
  ),
  Building: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"></path>
    </svg>
  ),
  Calendar: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  Music: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  ),
  Video: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"></polygon>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
    </svg>
  ),
  Folder: () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"></path>
    </svg>
  ),
  WhatsApp: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  ),
  ExternalLink: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  ),
};

// Navbar Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Services', 'Projects', 'Skills', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-inner">
          <a href="#" className="navbar-logo">
            <span className="text-gradient">SA</span>
          </a>
          
          <div className={`navbar-nav ${menuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="navbar-link"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
              Get in Touch
            </a>
          </div>
          
          <button className="navbar-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Liquid Glass Background */}
      <div className="hero-bg">
        {/* Grid overlay */}
        <div className="hero-grid"></div>
        
        {/* Animated blobs */}
        <div className="liquid-blob liquid-blob-1"></div>
        <div className="liquid-blob liquid-blob-2"></div>
        <div className="liquid-blob liquid-blob-3"></div>
        
        {/* Glass droplets */}
        <div className="glass-droplet droplet-1"></div>
        <div className="glass-droplet droplet-2"></div>
        <div className="glass-droplet droplet-3"></div>
        <div className="glass-droplet droplet-4"></div>
        <div className="glass-droplet droplet-5"></div>
        
        {/* Morphing shapes */}
        <div className="morph-shape morph-1"></div>
        <div className="morph-shape morph-2"></div>
        <div className="morph-shape morph-3"></div>
        
        {/* Floating glass orbs */}
        <div className="glass-orb orb-1"></div>
        <div className="glass-orb orb-2"></div>
        <div className="glass-orb orb-3"></div>
      </div>

      <div className="container">
        <div className="grid-12">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Available for Projects
            </div>
            
            <h1 className="hero-title">
              Building Premium<br />
              <span className="text-gradient">Digital Experiences</span>
            </h1>
            
            <p className="hero-subtitle">
              Website Developer & Designer specializing in high-converting platforms 
              for hospitality, property management, and creative industries.
            </p>
            
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary btn-lg">
                View Projects
                <Icons.ArrowRight />
              </a>
              <a href="#contact" className="btn btn-secondary btn-lg">
                Contact Me
              </a>
            </div>
            
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">50+</div>
                <div className="hero-stat-label">Projects Completed</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">4+</div>
                <div className="hero-stat-label">Years Experience</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">100%</div>
                <div className="hero-stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// About Section
function About() {
  const infoItems = [
    { label: 'Location', value: 'Nigeria' },
    { label: 'Education', value: 'Biomedical Engineering, FUTA' },
    { label: 'Experience', value: '4+ Years' },
    { label: 'Focus', value: 'Web Development & Design' },
  ];

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image-card">
              <img
                src="https://res.cloudinary.com/drefcs4o2/image/upload/v1774037209/photo_2026-03-18_17-43-21-removebg-preview_opdqpw.png"
                alt="Seyi Akinsanya"
                className="about-image"
              />
            </div>
          </div>
          
          <div className="about-content">
            <div className="section-header" style={{ marginBottom: 'var(--space-6)' }}>
              <span className="section-label">About Me</span>
              <h2 className="section-title">
                Crafting Digital Solutions<br />
                <span className="text-gradient">With Purpose</span>
              </h2>
            </div>
            
            <p className="about-text">
              I'm a passionate website developer and designer based in Nigeria, 
              currently in my 4th year studying Biomedical Engineering at the 
              Federal University of Technology, Akure (FUTA).
            </p>
            
            <p className="about-text">
              I specialize in creating premium digital experiences for the hospitality 
              industry, property management platforms, and creative businesses. My approach 
              combines clean design principles with high-performance development to deliver 
              websites that convert visitors into customers.
            </p>
            
            <div className="about-info-grid">
              {infoItems.map((item) => (
                <div key={item.label} className="about-info-item">
                  <div className="about-info-label">{item.label}</div>
                  <div className="about-info-value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  const services = [
    {
      icon: <Icons.WordPress />,
      title: 'WordPress Development',
      description: 'Custom WordPress websites with modern designs, optimized performance, and easy content management systems.',
    },
    {
      icon: <Icons.Hotel />,
      title: 'Vacation Rental & Hotel Sites',
      description: 'Stunning websites for hospitality businesses with booking integrations, galleries, and seamless user experiences.',
    },
    {
      icon: <Icons.Building />,
      title: 'Property Management Systems',
      description: 'Comprehensive platforms for property managers with tenant portals, payment processing, and maintenance tracking.',
    },
    {
      icon: <Icons.Calendar />,
      title: 'Short-Term Rental Platforms',
      description: 'Booking systems for Airbnb-style rentals with availability calendars, payment processing, and guest management.',
    },
    {
      icon: <Icons.Music />,
      title: 'Music App Websites',
      description: 'Dynamic websites for artists and music platforms with audio players, discographies, and event calendars.',
    },
    {
      icon: <Icons.Video />,
      title: 'Live Streaming Platforms',
      description: 'Interactive streaming websites with real-time features, chat integrations, and content monetization.',
    },
  ];

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-label">Services</span>
          <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--space-4)' }}>
            What I <span className="text-gradient">Specialize In</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            End-to-end web development services tailored to your business needs
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Project Preview Modal Component
function ProjectPreviewModal({ 
  isOpen, 
  onClose, 
  project 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  project: { title: string; category: string; url: string } | null;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsLoading(true);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-category">{project.category}</span>
            <h3 className="modal-title">{project.title}</h3>
            <span className="modal-url">{project.url}</span>
          </div>
          <div className="modal-actions">
            <a 
              href={project.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="modal-external-link"
            >
              <span>Visit Site</span> <Icons.ExternalLink />
            </a>
            <button className="modal-close" onClick={onClose} title="Close (Esc)">
              <Icons.X />
            </button>
          </div>
        </div>
        <div className="modal-content">
          {isLoading && (
            <div className="modal-loading">
              <div className="modal-spinner"></div>
              <p>Loading website preview...</p>
            </div>
          )}
          <iframe
            src={project.url}
            title={project.title}
            className="modal-iframe"
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </div>
    </div>
  );
}

// Projects Section
function Projects() {
  const [selectedProject, setSelectedProject] = useState<{
    title: string;
    category: string;
    url: string;
    image: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    { 
      title: 'Drossel Design', 
      category: 'Interior Design / Architecture Portfolio',
      url: 'https://drosseldesign.com',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop'
    },
    { 
      title: 'Luxury Villa Rentals', 
      category: 'Vacation Rental',
      url: 'https://luxury-villa-rentals.com',
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&h=400&fit=crop'
    },
    { 
      title: 'Urban Property Hub', 
      category: 'Property Management',
      url: 'https://urban-property-hub.com',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop'
    },
    { 
      title: 'Boutique Hotel Site', 
      category: 'Hospitality',
      url: 'https://boutique-hotel-site.com',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop'
    },
    { 
      title: 'Artist Portfolio', 
      category: 'Music Platform',
      url: 'https://artist-portfolio.com',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    },
    { 
      title: 'StreamLive Pro', 
      category: 'Live Streaming',
      url: 'https://streamlive-pro.com',
      image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&h=400&fit=crop'
    },
  ];

  const handleProjectClick = (e: React.MouseEvent, project: typeof projects[0]) => {
    e.preventDefault();
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <section className="section projects" id="projects">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="section-label">Portfolio</span>
            <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--space-4)' }}>
              Selected <span className="text-gradient">Projects</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              A showcase of recent work across various industries
            </p>
          </div>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <a 
                key={index} 
                href={project.url}
                onClick={(e) => handleProjectClick(e, project)}
                className="project-card"
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-link">
                    View Project <Icons.ExternalLink />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      
      <ProjectPreviewModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        project={selectedProject}
      />
    </>
  );
}

// Skills Section
function Skills() {
  const skills = [
    { name: 'WordPress Development', percent: 95 },
    { name: 'UI/UX Design', percent: 90 },
    { name: 'React & Frontend', percent: 85 },
    { name: 'Backend Development', percent: 80 },
  ];

  const tools = [
    'WordPress', 'Elementor', 'React', 'Next.js', 'TypeScript',
    'Tailwind CSS', 'Figma', 'PHP', 'MySQL', 'REST APIs',
    'Git', 'Responsive Design', 'SEO', 'Performance Optimization'
  ];

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-label">Expertise</span>
          <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--space-4)' }}>
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            The tools and technologies I use to bring ideas to life
          </p>
        </div>
        
        <div className="skills-grid">
          <div className="skills-column">
            <h3>Core Skills</h3>
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.percent}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="skills-column">
            <h3>Tools & Technologies</h3>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <span key={index} className="tool-tag">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:seyiakinsaya7@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}%0A%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  const socialLinks = [
    {
      icon: <Icons.WhatsApp />,
      label: 'WhatsApp',
      href: 'https://wa.me/2349134781242',
      color: '#25D366',
    },
    {
      icon: <Icons.Instagram />,
      label: 'Instagram',
      href: 'https://instagram.com/flemarscouts',
      color: '#E4405F',
    },
    {
      icon: <Icons.Mail />,
      label: 'Email',
      href: 'mailto:seyiakinsaya7@gmail.com',
      color: '#6366f1',
    },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto var(--space-4)' }}>
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind? I'd love to hear about it.
          </p>
        </div>
        
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-text">
              Whether you need a complete website, a redesign, or help with a specific 
              feature, I'm here to help bring your vision to life. Let's create something 
              amazing together.
            </p>
            
            <div className="contact-social">
              <p className="contact-social-label">Connect with me</p>
              <div className="contact-social-icons">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-icon"
                    aria-label={link.label}
                    style={{ '--hover-color': link.color } as React.CSSProperties}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Your Message</label>
              <textarea
                className="form-textarea"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Send Message
              <Icons.ArrowRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-logo">
              <span className="text-gradient">Seyi Akinsanya</span>
            </div>
            <p className="footer-text">Building premium digital experiences.</p>
          </div>
          
          <div className="footer-social">
            <a
              href="https://wa.me/2349134781242"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="WhatsApp"
            >
              <Icons.WhatsApp />
            </a>
            <a
              href="https://instagram.com/flemarscouts"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Instagram"
            >
              <Icons.Instagram />
            </a>
            <a
              href="mailto:seyiakinsaya7@gmail.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <Icons.Mail />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
