import React, { useState } from 'react';
import './App.css';

type CategoryType = 'all' | 'functional' | 'concept';

interface Project {
  id: number;
  numeral: string;
  title: string;
  category: 'functional' | 'concept';
  status: string;
  desc: string;
  tech: string[];
}

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryType>('all');

  const projects: Project[] = [
    {
      id: 1,
      numeral: '፩',
      title: 'Undertone & Jewelry Finder',
      category: 'functional',
      status: 'Functional Prototype',
      desc: 'An AI engine leveraging RGB optical physics to analyze sub-surface skin undertones (Warm/Cool) regardless of surface melanin levels, recommending optimal jewelry metals and styling color palettes.',
      tech: ['Python', 'OpenCV', 'Pandas', 'Computer Vision', 'React']
    },
    {
      id: 2,
      numeral: '፪',
      title: 'Digital Wardrobe',
      category: 'functional',
      status: 'Under Development',
      desc: 'A luxury digital closet organizing garments, jewelry, footwear, and scents using Ge\'ez numerals (፩, ፪, ፫, ፬) and explicit multi-category image upload flows for seamless styling curation.',
      tech: ['React.js', 'Custom CSS', 'Python FastAPI', 'REST API']
    },
    {
      id: 3,
      numeral: '፫',
      title: 'Smart Digital Mirror & Quantum Vision',
      category: 'concept',
      status: 'Future R&D Concept',
      desc: 'A futuristic smart mirror concept applying quantum data principles for instant multi-millisecond virtual try-ons, encrypted biometric security, and integration with smart textiles.',
      tech: ['Deep Tech R&D', 'Smart Textiles', 'Biometric Security', 'IoT']
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter((p) => p.category === activeTab);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you shortly.');
  };

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">REDIET <span>FASHION-TECH</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact" className="contact-btn">Connect</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">FASHION & TECHNOLOGY INTERSECTION</span>
          <h1>Bridging Cultural Aesthetics <br />with <span className="gold-text">Algorithmic Precision</span></h1>
          <p>
            I am a Fashion Stylist & Software Engineer building intelligent fashion-tech solutions. I combine optical physics, undertone analysis, AI, and rich cultural heritage into seamless digital experiences.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">Explore Work</a>
            <a href="#contact" className="btn-secondary">Get in Touch</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-title">
          <span>01. PHILOSOPHY</span>
          <h2>Styling Intuition + Engineering</h2>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <h3>Fashion Styling Expertise</h3>
            <p>Deep domain knowledge in color theory, human anatomy, undertone science, body types, and cultural jewelry pairing.</p>
          </div>
          <div className="about-card highlight">
            <h3>Software Engineering</h3>
            <p>Architecting robust applications using Python (FastAPI, OpenCV) and modern React.js to transform complex styling logic into functional AI algorithms.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-title">
          <span>02. FEATURED WORK</span>
          <h2>Innovations & Concepts</h2>
        </div>

        {/* Filter Tabs */}
        <div className="tabs">
          <button className={activeTab === 'all' ? 'active' : ''} onClick={() => setActiveTab('all')}>All Projects</button>
          <button className={activeTab === 'functional' ? 'active' : ''} onClick={() => setActiveTab('functional')}>Functional Apps</button>
          <button className={activeTab === 'concept' ? 'active' : ''} onClick={() => setActiveTab('concept')}>Future Concepts</button>
        </div>

        {/* Project Cards */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="geez-numeral">{project.numeral}</div>
              <div className="status-tag">{project.status}</div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="tech-stack">
                {project.tech.map((t, index) => (
                  <span key={index}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-title">
          <span>03. CAPABILITIES</span>
          <h2>Tech Stack & Domain Expertise</h2>
        </div>
        <div className="skills-container">
          <div className="skill-box">
            <h4>Backend & Computer Vision</h4>
            <p>Python, FastAPI, OpenCV, REST APIs, Data Analysis, Color Optics Physics</p>
          </div>
          <div className="skill-box">
            <h4>Frontend & UI/UX</h4>
            <p>React, TypeScript, Custom Modern CSS, Responsive Layouts, Glassmorphism</p>
          </div>
          <div className="skill-box">
            <h4>Fashion & Cultural Styling</h4>
            <p>Undertone Analysis, Ge'ez Aesthetics, Wardrobe Curation, High-Fashion Pairing</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2>Let's Build the Future of Fashion-Tech</h2>
        <p>Interested in collaborating, investing, or learning more about these projects? Feel free to reach out.</p>
        <form className="contact-form" onSubmit={handleFormSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message..." rows={4} required></textarea>
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <p>©</p>
          
          <div className="social-links">
            {/* GitHub */}
            <a 
              href="https://github.com/redinaET" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/rediet-me-29012920a/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Portfolio;