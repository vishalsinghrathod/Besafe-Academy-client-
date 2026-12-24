'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { COURSES } from '../data/courses';

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const coursesGridRef = useRef(null);

  const handleCourseSearch = (e) => {
    e.preventDefault();
    coursesGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const promoBanners = [
    {
      src: '/images/promo-banner.jpg',
      alt: 'Besafe Academy Pvt. Ltd. - Learn, Practice, Get Placed',
    },
    {
      src: '/images/promo-banner-2.jpg',
      alt: 'Besafe Academy Pvt. Ltd. - India Trusted Institute for Fire & Safety Training',
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % 2);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const filteredCourses = COURSES.filter((c) => {
    const matchesCategory = filter === 'all' || c.category === filter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q) ||
      c.catLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const visibleCourses =
    showAll || searchQuery.trim() !== '' ? filteredCourses : filteredCourses.slice(0, 6);

  return (
    <>
      {/* Scrolling Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-track">
          <span>
            🔥 <strong>Admission Open for 2026</strong> &bull; 100% Placement Support &nbsp;|&nbsp;
            🎓 <strong>Our Courses:</strong> Fire &amp; Safety, NEBOSH, IOSH, OSHA, OTHM, Diploma, Adv. Diploma, PG. Diploma, B.Sc, MBA, ANM, GNM &amp; Lead Auditor &nbsp;|&nbsp;
            📍 <strong>Our Centers:</strong> Ballia (Head Office) &amp; Chapra &nbsp;|&nbsp;
            📞 <strong>Helpline:</strong> +91 6203423697 / +91 9288624653
          </span>
          <span aria-hidden="true">
            🔥 <strong>Admission Open for 2026</strong> &bull; 100% Placement Support &nbsp;|&nbsp;
            🎓 <strong>Our Courses:</strong> Fire &amp; Safety, NEBOSH, IOSH, OSHA, OTHM, Diploma, Adv. Diploma, PG. Diploma, B.Sc, MBA, ANM, GNM &amp; Lead Auditor &nbsp;|&nbsp;
            📍 <strong>Our Centers:</strong> Ballia (Head Office) &amp; Chapra &nbsp;|&nbsp;
            📞 <strong>Helpline:</strong> +91 6203423697 / +91 9288624653
          </span>
        </div>
      </div>

      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link href="/" className="brand">
            <div className="brand-logo">
              <span className="logo-b">B</span>
              <span className="logo-e">E</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">Besafe Academy</span>
              <span className="brand-sub">Pvt. Ltd. &bull; Skill India &amp; MSME</span>
            </div>
          </Link>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home" className="active" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#courses" onClick={() => setMenuOpen(false)}>
              Courses
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About Us
            </a>
            <a href="#branches" onClick={() => setMenuOpen(false)}>
              Branches
            </a>
            <a href="#placement" onClick={() => setMenuOpen(false)}>
              Placement
            </a>
            <Link href="/inquiry" className="btn btn-primary nav-cta" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-paper-plane"></i> Inquiry Now
            </Link>
          </nav>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-pill">
              <i className="fas fa-shield-alt"></i> Registered Under: Ministry of Corporate Affairs,
              Skill India &amp; MSME
            </div>
            <h1>
              Build Your Career as a Certified{' '}
              <span className="gradient-text">Safety Officer</span>
            </h1>
            <p className="hero-desc">
              <strong>Besafe Academy Pvt. Ltd.</strong> offers industry-leading Fire &amp; Industrial
              Safety, International HSE (NEBOSH, IOSH, OSHA), and Healthcare (ANM, GNM) programs
              with <strong>100% Placement Assistance</strong>.
            </p>

            <div className="hero-actions">
              <Link href="/inquiry" className="btn btn-primary btn-lg glow-btn">
                <i className="fas fa-graduation-cap"></i> Apply / Inquiry Now
              </Link>
              <a href="#courses" className="btn btn-outline btn-lg">
                <i className="fas fa-book-open"></i> Explore Courses
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <h3>100%</h3>
                <p>Placement Support</p>
              </div>
              <div className="stat-item">
                <h3>30+</h3>
                <p>Recognized Courses</p>
              </div>
              <div className="stat-item">
                <h3>2500+</h3>
                <p>Students Placed</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-banner-frame float-anim">
              <img
                src="/images/hero-banner.jpg"
                alt="Besafe Academy Pvt. Ltd. - Safety Officer Admission Open"
                className="hero-banner-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation Strip */}
      <section className="accreditation-strip">
        <div className="container strip-inner">
          <div className="strip-item">
            <i className="fas fa-landmark"></i> Ministry of Corporate Affairs
          </div>
          <div className="strip-item">
            <i className="fas fa-certificate"></i> Skill India
          </div>
          <div className="strip-item">
            <i className="fas fa-industry"></i> MSME Registered
          </div>
          <div className="strip-item">
            <i className="fas fa-globe"></i> International HSE Standards
          </div>
          <div className="strip-item">
            <i className="fas fa-briefcase"></i> 100% Placement Cell
          </div>
        </div>
      </section>

      {/* Promo Banner Showcase */}
      <section className="promo-banner-section">
        <div className="container">
          <Link href="/inquiry" className="promo-banner-card" aria-label="Enroll Now at Besafe Academy">
            <img
              src={promoBanners[bannerIndex].src}
              alt={promoBanners[bannerIndex].alt}
              className="promo-banner-img"
            />
          </Link>
          <div className="promo-dots">
            {promoBanners.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`promo-dot ${bannerIndex === idx ? 'active' : ''}`}
                onClick={() => setBannerIndex(idx)}
                aria-label={`Show banner ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Programs</span>
            <h2>
              Industry-Recognized <span className="gradient-text">Courses</span>
            </h2>
            <p>Click on any course to open the Inquiry Page with that course pre-selected.</p>
          </div>

          <form className="course-search-wrap" onSubmit={handleCourseSearch}>
            <i className="fas fa-search"></i>
            <input
              type="text"
              className="course-search-input"
              placeholder="Search course by name or code (e.g. NEBOSH, FSS001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="course-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
            <button type="submit" className="course-search-btn">
              Search
            </button>
          </form>

          <div className="course-filters">
            {[
              { key: 'all', label: 'All Courses' },
              { key: 'international', label: 'International (NEBOSH / IOSH / OSHA)' },
              { key: 'diploma', label: 'Diploma & Degree' },
              { key: 'hse-sector', label: 'HSE & Fire Sector (FSS)' },
              { key: 'medical', label: 'Healthcare & Audit' },
            ].map((tab) => (
              <button
                key={tab.key}
                className={`filter-btn ${filter === tab.key ? 'active' : ''}`}
                onClick={() => {
                  setFilter(tab.key);
                  setShowAll(false);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="courses-grid" ref={coursesGridRef}>
            {visibleCourses.map((course) => (
              <div className="course-card" key={course.name}>
                <div className={`course-icon ${course.color}`}>
                  <i className={`fas ${course.icon}`}></i>
                </div>
                <span className="course-cat">{course.catLabel}</span>
                <h3>{course.name}</h3>
                <p>{course.desc}</p>
                <ul className="course-meta">
                  {course.meta.map((m) => (
                    <li key={m}>
                      <i className="fas fa-check-circle"></i> {m}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/inquiry?course=${encodeURIComponent(course.name)}`}
                  className="course-btn"
                >
                  Enquire Now <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>

          {filteredCourses.length > 6 && searchQuery.trim() === '' && (
            <div className="courses-more-wrap">
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? (
                  <>
                    <i className="fas fa-chevron-up"></i> Show Less Courses
                  </>
                ) : (
                  <>
                    <i className="fas fa-chevron-down"></i> View All {filteredCourses.length} Courses
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About & Founder Section */}
      <section className="about-section" id="about">
        <div className="container about-grid">
          <div className="about-content">
            <span className="section-tag">About Besafe Academy</span>
            <h2>
              Empowering Youth with <span className="gradient-text">Skill &amp; Safety</span>
            </h2>
            <p>
              <strong>Besafe Academy Pvt. Ltd.</strong> is a premier Fire &amp; Industrial Safety
              training institute registered under the{' '}
              <strong>Ministry of Corporate Affairs, Skill India &amp; MSME</strong>.
            </p>
            <p>
              Under the leadership of Founder &amp; CEO <strong>Shubham Singh</strong>, we focus on
              100% practical training, live fire drills, and dedicated placement support so every
              student becomes job-ready for India and Gulf countries.
            </p>
            <div className="about-features">
              <div className="af-item">
                <i className="fas fa-check-double"></i> Practical Fire &amp; Rescue Ground
              </div>
              <div className="af-item">
                <i className="fas fa-check-double"></i> Experienced Safety Trainers
              </div>
              <div className="af-item">
                <i className="fas fa-check-double"></i> Affordable Fee Structure
              </div>
              <div className="af-item">
                <i className="fas fa-check-double"></i> 100% Placement Assistance
              </div>
            </div>
            <Link href="/inquiry" className="btn btn-primary">
              <i className="fas fa-user-plus"></i> Join Besafe Academy
            </Link>
          </div>

          <div className="founder-card">
            <div className="founder-badge">Founder &amp; CEO</div>
            <div className="founder-avatar">
              <img
                src="/images/founder.jpg"
                alt="Shubham Singh - Founder & CEO"
                className="founder-photo"
              />
            </div>
            <h3>Shubham Singh</h3>
            <p className="founder-role">Founder &amp; CEO, Besafe Academy Pvt. Ltd.</p>
            <p className="founder-quote">
              &ldquo;Our mission is to provide world-class fire &amp; safety education with 100%
              practical exposure and guaranteed career guidance to every student.&rdquo;
            </p>
            <div className="founder-contact">
              <a href="tel:6203423697">
                <i className="fas fa-phone"></i> 6203423697
              </a>
              <a href="tel:9288624653">
                <i className="fas fa-phone"></i> 9288624653
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories / Placed Students Section */}
      <section className="stories-section" id="success-stories">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Success Stories</span>
            <h2>
              Our <span className="gradient-text">Placed Students</span>
            </h2>
            <p>
              Watch our students share their journey from Besafe Academy training to 100%
              placement.
            </p>
          </div>

          <div className="stories-grid">
            {[
              { id: 1, src: '/videos/story-1.mp4', title: 'Success Story 1', role: 'Safety Officer Placement' },
              { id: 2, src: '/videos/story-2.mp4', title: 'Success Story 2', role: 'Fire & Safety Placement' },
              { id: 3, src: '/videos/story-3.mp4', title: 'Success Story 3', role: 'Industrial HSE Placement' },
              { id: 4, src: '/videos/story-4.mp4', title: 'Success Story 4', role: 'International Placement' },
            ].map((story) => (
              <div className="story-card" key={story.id}>
                {story.src ? (
                  <video
                    src={story.src}
                    controls
                    controlsList="nodownload nofullscreen"
                    disablePictureInPicture
                    playsInline
                    preload="metadata"
                    className="story-video"
                    onPlay={(e) => {
                      document.querySelectorAll('.story-video').forEach((v) => {
                        if (v !== e.currentTarget) {
                          v.pause();
                          v.currentTime = 0;
                        }
                      });
                    }}
                  />
                ) : (
                  <div className="story-video-placeholder">
                    <i className="fas fa-play-circle"></i>
                    <span>Video Coming Soon</span>
                  </div>
                )}
                <div className="story-info">
                  <h3>{story.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="branches-section" id="branches">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Centers</span>
            <h2>
              Visit Our <span className="gradient-text">Branches</span>
            </h2>
            <p>Quality safety education now accessible near you in Uttar Pradesh &amp; Bihar.</p>
          </div>

          <div className="branches-grid">
            <div className="branch-card">
              <div className="branch-icon">
                <i className="fas fa-map-marked-alt"></i>
              </div>
              <h3>Ballia Branch (Head Office)</h3>
              <p>संकट मोचन कॉलोनी, सिविल लाईन, बलिया (Sankat Mochan Colony, Civil Line, Ballia, UP)</p>
              <Link href="/inquiry?branch=Ballia" className="branch-link">
                Enquire for Ballia <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            <div className="branch-card">
              <div className="branch-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Chapra Branch</h3>
              <p>
                Chapra, Saran, Bihar &mdash; Full-fledged classroom &amp; practical safety training
                center.
              </p>
              <Link href="/inquiry?branch=Chapra" className="branch-link">
                Enquire for Chapra <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Placement CTA Banner */}
      <section className="cta-banner" id="placement">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Start Your Safety Officer Career?</h2>
            <p>Admissions Open! Fill out the inquiry form and our counselor will call you back.</p>
          </div>
          <Link href="/inquiry" className="btn btn-white btn-lg">
            <i className="fas fa-paper-plane"></i> Open Inquiry Page
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>Besafe Academy Pvt. Ltd.</h3>
            <p>Registered Under: Ministry of Corporate Affairs, Skill India &amp; MSME.</p>
            <p className="footer-address">
              <i className="fas fa-map-marker-alt"></i> संकट मोचन कॉलोनी, सिविल लाईन, बलिया |
              Branches: Ballia &amp; Chapra
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#courses">All Courses</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <Link href="/inquiry">Inquiry Page</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href="tel:6203423697">
                  <i className="fas fa-phone-alt"></i> +91 6203423697
                </a>
              </li>
              <li>
                <a href="tel:9288624653">
                  <i className="fas fa-phone-alt"></i> +91 9288624653
                </a>
              </li>
              <li>
                <a href="https://wa.me/916203423697" target="_blank" rel="noreferrer">
                  <i className="fab fa-whatsapp"></i> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Besafe Academy Pvt. Ltd. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Floating Call & WhatsApp Buttons */}
      <a
        href="tel:6203423697"
        className="floating-call"
        aria-label="Call Besafe Academy"
      >
        <i className="fas fa-phone-alt"></i>
      </a>
      <a
        href="https://wa.me/916203423697?text=Hello%20Besafe%20Academy%2C%20I%20want%20to%20enquire%20about%20courses."
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        aria-label="WhatsApp Inquiry"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}
