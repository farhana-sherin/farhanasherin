import { useEffect, useState } from 'react';
import './App.css';

const Arrow = () => <span className="arrow">→</span>;

const skills = [
  { icon: '⌘', label: 'Web Development', detail: 'React, HTML, CSS & Responsive UI' },
  { icon: '🐍', label: 'Python', detail: 'Backend Logic & Automation' },
  { icon: '✦', label: 'Graphic & Poster Design', detail: 'Brand Creatives, Flyers & Canva' },
  { icon: '◈', label: 'Visual Branding', detail: 'Typography, Color & Layout Systems' },
  { icon: 'ϟ', label: 'Problem Solving', detail: 'Debugging & Structured Thinking' },
  { icon: '•••', label: 'Communication', detail: 'Collaboration & Project Clarity' },
];

const creativeServices = [
  {
    icon: '✦',
    tag: '01 · Graphic Design',
    title: 'Posters, Flyers & Brand Creatives',
    text: 'Crafting scroll-stopping promotional posters, social creatives, and cohesive visual identities tailored to each brand.',
  },
  {
    icon: '◈',
    tag: '02 · Visual Systems',
    title: 'Social Graphics & UI Layouts',
    text: 'Designing clean typography, balanced color palettes, and structured visual layouts that look sharp across every screen.',
  },
  {
    icon: '⌘',
    tag: '03 · Web & UI',
    title: 'Modern Responsive Websites',
    text: 'Turning visual concepts into fast, accessible, and interactive websites built with clean code and thoughtful UX.',
  },
];

const toolkit = [
  'Canva',
  'Poster & Flyer Design',
  'Brand Identity',
  'UI Design',
  'React',
  'TypeScript',
  'Python',
  'Responsive CSS',
];

const projects = [
  {
    title: 'Prakash Nextgen',
    text: 'A modern, responsive web experience built for Prakash Nextgen.',
    tone: 'clinic',
    icon: '✚',
    url: 'https://www.prakashnextgen.com/',
  },
  {
    title: 'Apex Arc',
    text: 'A polished digital experience crafted for Apex Arc.',
    tone: 'food',
    icon: '🌍',
    url: 'https://apex-arc-pink.vercel.app/',
  },
  {
    title: 'Doquad',
    text: 'A clean, modern website designed and built for Doquad.',
    tone: 'ai',
    icon: '✦',
    url: 'https://www.doquad.in/',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span>FS</span>
          <b>Farhana Sherin</b>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s Connect <Arrow />
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shape shape-one" aria-hidden="true" />
          <div className="hero-shape shape-two" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow script">Hello, I&apos;m</p>
            <h1>
              Farhana <em>Sherin</em>
            </h1>
            <p className="hero-subtitle">
              Web Developer <i>|</i> Graphic Designer <i>|</i> Creative Thinker
            </p>
            <p className="hero-description">
              I blend clean web development with expressive graphic design
              <br className="desktop" /> to craft engaging digital and visual experiences.
            </p>
            <div className="button-row">
              <a className="button primary" href="#projects">
                View My Projects <Arrow />
              </a>
              <a className="button outline" href="#contact">
                Let&apos;s Talk
              </a>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="photo-orb" aria-hidden="true" />
            <img
              src="/images/hero_new.jpeg"
              alt="Farhana Sherin in a black professional outfit"
            />
            <p className="hero-doodle" aria-hidden="true">
              Dream
              <br />
              Design
              <br />
              Develop<span>〰</span>
            </p>
          </div>
        </section>

        <section className="about-section section-light" id="about">
          <div className="about-grid">
            <div className="about-copy reveal">
              <SectionLabel text="About Me" />
              <h2>
                Turning Ideas
                <br />
                into <em>Impact</em>
              </h2>
              <p>
                I&apos;m a passionate web developer and graphic designer focused on building
                meaningful digital products and compelling visual stories. From writing clean
                code to designing posters and brand creatives, I love bringing creativity and
                technology together.
              </p>
              <div className="about-highlights">
                <div className="highlight-pill">
                  <strong>Graphic Design</strong>
                  <span>Posters, Branding &amp; UI</span>
                </div>
                <div className="highlight-pill">
                  <strong>Web Development</strong>
                  <span>Modern &amp; Responsive</span>
                </div>
              </div>
              <a className="button primary small" href="#contact">
                Know More About Me <Arrow />
              </a>
            </div>

            <div className="about-image-wrap reveal delay-1">
              <div className="about-image-frame">
                <img src="/images/hero_new.jpeg" alt="Farhana Sherin" />
              </div>
            </div>
          </div>

          <div className="skills-block reveal" id="skills">
            <div className="skills-header">
              <div>
                <SectionLabel text="My Skills" />
                <h3>
                  Design, Code &amp; <em>Creativity</em>
                </h3>
              </div>
              <p>
                A versatile mix of graphic designing and web development skills I use to
                bring ideas to life.
              </p>
            </div>
            <div className="skills-grid">
              {skills.map(({ icon, label, detail }, index) => (
                <div
                  className="skill-card reveal"
                  style={{ transitionDelay: `${index * 60}ms` }}
                  key={label}
                >
                  <div className="skill-icon">{icon}</div>
                  <div className="skill-text">
                    <strong>{label}</strong>
                    <span>{detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="creative-band" aria-label="Creative Focus">
          <div className="creative-glow" aria-hidden="true" />
          <div className="creative-header reveal">
            <div>
              <SectionLabel text="What I Craft" />
              <h2>
                Design Meets <em>Development</em>
              </h2>
            </div>
            <p className="creative-lead">
              Combining graphic design precision with clean front-end development to build
              memorable brand visuals and responsive web experiences.
            </p>
          </div>

          <div className="creative-grid">
            {creativeServices.map((service, index) => (
              <article
                className="creative-card reveal"
                style={{ transitionDelay: `${index * 80}ms` }}
                key={service.title}
              >
                <div className="creative-card-top">
                  <span className="creative-tag">{service.tag}</span>
                  <span className="creative-badge" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>

          <div className="toolkit-bar reveal">
            <span className="toolkit-label">Core Toolkit</span>
            <div className="toolkit-row">
              {toolkit.map((item) => (
                <span className="toolkit-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-lavender" id="projects">
          <div className="section-heading reveal">
            <div>
              <SectionLabel text="My Projects" />
              <h2>
                Real-World <em>Solutions</em>
              </h2>
            </div>
            <a href="#contact" className="view-all">
              Collaborate With Me →
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className="project-card reveal"
                style={{ transitionDelay: `${index * 90}ms` }}
                key={project.title}
              >
                <div className={`project-art ${project.tone}`}>
                  <span>{project.icon}</span>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    View Project ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials section-light" id="education">
          <article className="credential-card reveal">
            <div className="credential-content">
              <SectionLabel text="Education" />
              <h3>B.Sc Computer Science</h3>
              <p className="credential-org">Majlis Arts and Science College</p>
              <p className="credential-desc">
                Undergraduate studies focused on computer science fundamentals, programming,
                and software development.
              </p>
            </div>
            <div className="credential-icon" aria-hidden="true">
              🎓
            </div>
          </article>

          <article className="credential-card reveal delay-1">
            <div className="credential-content">
              <SectionLabel text="Experience" />
              <h3>Graphic Designer &amp; Website Developer</h3>
              <p className="credential-org">NextGen</p>
              <ul>
                <li>Designing promotional posters, flyers, and visual creatives</li>
                <li>Crafting cohesive brand graphics and social media visuals</li>
                <li>Developing, updating, and managing the company website</li>
              </ul>
            </div>
            <div className="credential-icon" aria-hidden="true">
              🎨
            </div>
          </article>
        </section>

        <footer id="contact">
          <div className="footer-main">
            <div className="footer-intro">
              <h2>
                Let&apos;s Work
                <br />
                <em>Together!</em>
              </h2>
              <p>
                Feel free to reach out for collaborations, graphic design projects, or
                web development opportunities.
              </p>
            </div>
            <div className="contact-info">
              <SectionLabel text="Contact Me" />
              <a className="contact-row" href="tel:+918590486713">
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>+91 85904 86713</span>
              </a>
              <a className="contact-row" href="mailto:farhanasherin@gmail.com">
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>farhanasherin@gmail.com</span>
              </a>
              <div className="contact-row">
                <span className="contact-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>Kerala, India</span>
              </div>
            </div>
            <p className="thank-you script">
              Thank you!
              <br />
              <small>♡</small>
            </p>
          </div>
          <div className="footer-bottom">
            <span>© 2025 Farhana Sherin. All rights reserved.</span>
            <span>Build &nbsp;·&nbsp; Innovate &nbsp;·&nbsp; Grow</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="section-label">
      <span />
      {text}
    </p>
  );
}

export default App;
