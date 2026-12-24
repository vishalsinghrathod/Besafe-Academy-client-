'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { COURSES } from '../../data/courses';

function InquiryFormContent() {
  const searchParams = useSearchParams();
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [courseOpen, setCourseOpen] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [branch, setBranch] = useState('Ballia');
  const [qualification, setQualification] = useState('12th Pass');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const c = searchParams.get('course');
    const b = searchParams.get('branch');
    if (c) setCourse(c);
    if (b) setBranch(b);
  }, [searchParams]);

  const waText = `Hello Besafe Academy Pvt. Ltd.,%0A*New Course Inquiry*%0AName: ${encodeURIComponent(
    studentName
  )}%0APhone: ${encodeURIComponent(phone)}${
    email ? '%0AEmail: ' + encodeURIComponent(email) : ''
  }%0ACourse: ${encodeURIComponent(
    course
  )}%0ABranch: ${encodeURIComponent(branch)}%0AQualification: ${encodeURIComponent(
    qualification
  )}${message ? '%0AMessage: ' + encodeURIComponent(message) : ''}`;

  const waUrl = `https://wa.me/916203423697?text=${waText}`;
  const mailSubject = encodeURIComponent(`New Course Inquiry - ${course} (${studentName})`);
  const mailBody = encodeURIComponent(
    `Hello Besafe Academy Pvt. Ltd.,\n\nNew Course Inquiry Details:\nName: ${studentName}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nCourse: ${course}\nBranch: ${branch}\nQualification: ${qualification}\nMessage: ${message || 'N/A'}`
  );
  const mailtoUrl = `mailto:besafeacademypvtltd@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="inquiry-form-card">
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Full Name *</label>
            <input
              type="text"
              id="studentName"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Mobile / WhatsApp Number *</label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                pattern="[0-9]{10}"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="optional@email.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="course">Select Course *</label>
            <div className="custom-select-wrap">
              <button
                type="button"
                id="course"
                className={`custom-select-trigger ${!course ? 'placeholder' : ''}`}
                onClick={() => setCourseOpen(!courseOpen)}
              >
                <span className="custom-select-text">
                  {course || '-- Choose a Course --'}
                </span>
                <i className={`fas fa-chevron-${courseOpen ? 'up' : 'down'}`}></i>
              </button>
              <input
                type="text"
                value={course}
                onChange={() => {}}
                required
                className="sr-only-input"
                tabIndex={-1}
                aria-hidden="true"
              />
              {courseOpen && (
                <div className="custom-select-menu">
                  <input
                    type="text"
                    className="custom-select-search"
                    placeholder="Search course..."
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    autoFocus
                  />
                  <div className="custom-select-list">
                    {COURSES.filter((c) =>
                      c.name.toLowerCase().includes(courseSearch.trim().toLowerCase())
                    ).map((c) => (
                      <button
                        type="button"
                        key={c.name}
                        className={`custom-select-option ${
                          course === c.name ? 'selected' : ''
                        }`}
                        onClick={() => {
                          setCourse(c.name);
                          setCourseOpen(false);
                          setCourseSearch('');
                        }}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="branch">Preferred Branch *</label>
              <select
                id="branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                required
              >
                <option value="Ballia">Ballia (Head Office)</option>
                <option value="Chapra">Chapra Branch</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="qualification">Highest Qualification</label>
              <select
                id="qualification"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
              >
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Graduate">Graduate</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="ITI / Polytechnic">ITI / Polytechnic</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message / Questions (Optional)</label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about fees, batch timings, hostel, or placement..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-block glow-btn">
            <i className="fas fa-paper-plane"></i> Submit Inquiry
          </button>
        </form>
      ) : (
        <div className="inquiry-success">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h3>Inquiry Submitted Successfully!</h3>
          <p>
            Thank you, <strong>{studentName}</strong>! Your inquiry for{' '}
            <strong>{course}</strong> ({branch} Branch) has been received. Our team will contact
            you at <strong>{phone}</strong> shortly.
          </p>
          <div className="success-actions">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <i className="fab fa-whatsapp"></i> Send on WhatsApp
            </a>
            <a href={mailtoUrl} className="btn btn-primary btn-lg">
              <i className="fas fa-envelope"></i> Send via Email
            </a>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSubmitted(false);
                setStudentName('');
                setPhone('');
                setEmail('');
                setMessage('');
              }}
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function InquiryPage() {
  return (
    <>
      <header className="navbar">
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

          <nav className="nav-links">
            <Link href="/#home">Home</Link>
            <Link href="/#courses">Courses</Link>
            <Link href="/#about">About Us</Link>
            <Link href="/#branches">Branches</Link>
          </nav>
          <Link href="/" className="btn btn-outline">
            <i className="fas fa-arrow-left"></i> Home
          </Link>
        </div>
      </header>

      <main className="inquiry-main">
        <div className="container inquiry-grid">
          <div className="inquiry-info">
            <span className="section-tag">Admission Open 2026</span>
            <h1>
              Course <span className="gradient-text">Inquiry Form</span>
            </h1>
            <p>
              Fill out your details to get complete information about fees, duration, syllabus,
              and 100% placement support at <strong>Besafe Academy Pvt. Ltd.</strong>
            </p>

            <div className="info-cards">
              <div className="info-card">
                <i className="fas fa-phone-volume"></i>
                <div>
                  <h4>Helpline Numbers</h4>
                  <p>
                    <a href="tel:6203423697">+91 6203423697</a> |{' '}
                    <a href="tel:9288624653">+91 9288624653</a>
                  </p>
                </div>
              </div>
              <div className="info-card">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Head Office (Ballia)</h4>
                  <p>संकट मोचन कॉलोनी, सिविल लाईन, बलिया</p>
                </div>
              </div>
              <div className="info-card">
                <i className="fas fa-building"></i>
                <div>
                  <h4>Branches</h4>
                  <p>Ballia (UP) &amp; Chapra (Bihar)</p>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<div className="inquiry-form-card">Loading form...</div>}>
            <InquiryFormContent />
          </Suspense>
        </div>
      </main>
    </>
  );
}
