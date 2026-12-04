<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scoremore Comprehensive School</title>
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/home.css">
</head>
<body>

  <!-- NAVIGATION -->
  <nav id="main-nav">
    <div class="nav-brand">
      <img class="brand-logo" src="Logo.png" alt="Scoremore Comprehensive School logo">
      <div class="nav-name">
        Scoremore Comprehensive School
        <span>Excellence in Education</span>
      </div>
    </div>
    <ul class="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#programmes">Programmes</a></li>
      <li><a href="#facilities">Facilities</a></li>
      <li><a href="#testimonials">Alumni</a></li>
      <li><a href="#contact">Contact</a></li>
      <li><a href="#contact" class="nav-cta">Enrol Now</a></li>
    </ul>
    <button class="nav-hamburger" id="navToggle" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" id="mobileMenu">
    <ul>
      <li><a href="#about" onclick="closeMobileMenu()">About</a></li>
      <li><a href="#programmes" onclick="closeMobileMenu()">Programmes</a></li>
      <li><a href="#facilities" onclick="closeMobileMenu()">Facilities</a></li>
      <li><a href="#testimonials" onclick="closeMobileMenu()">Alumni</a></li>
      <li><a href="#contact" onclick="closeMobileMenu()">Contact</a></li>
      <li><a href="#contact" class="nav-cta" onclick="closeMobileMenu()">Enrol Now</a></li>
    </ul>
  </div>

  <!-- ANNOUNCEMENTS TICKER -->
  <div class="ticker-bar">
    <div class="ticker-track">
      <span>Admissions 2025 Open — Apply Before 31 January</span>
      <span>Term 2 Opens 10 February 2025</span>
      <span>KCSE 2024: 94% of candidates scored C+ and Above</span>
      <span>Annual Science Fair — 22 March 2025</span>
      <span>Sports Day — 5 April 2025</span>
      <span>Admissions 2025 Open — Apply Before 31 January</span>
      <span>Term 2 Opens 10 February 2025</span>
      <span>KCSE 2024: 94% of candidates scored C+ and Above</span>
      <span>Annual Science Fair — 22 March 2025</span>
      <span>Sports Day — 5 April 2025</span>
    </div>
  </div>

  <!-- HERO -->
  <section class="hero" id="hero">
    <div class="hero-badge">Est. 2001 · Nairobi, Kenya</div>
    <h1>Where Every Student is Built to <em>Score More</em></h1>
    <p>A premier institution shaping academic excellence, character, and lifelong achievement from primary through secondary level.</p>
    <div class="hero-actions">
      <a href="#contact" class="btn-primary">Apply for Admission</a>
      <a href="#about" class="btn-outline">Learn More</a>
    </div>
    <div class="hero-stats">
      <div class="stat-item">
        <span class="stat-num" data-target="2400">0</span>
        <span class="stat-label">Students Enrolled</span>
      </div>
      <div class="stat-item">
        <span class="stat-num" data-target="180">0</span>
        <span class="stat-label">Qualified Teachers</span>
      </div>
      <div class="stat-item">
        <span class="stat-num" data-suffix="%">94%</span>
        <span class="stat-label">KCSE Pass Rate</span>
      </div>
      <div class="stat-item">
        <span class="stat-num" data-suffix=" Yrs">23</span>
        <span class="stat-label">Years of Excellence</span>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="section-about">
    <div class="container">
      <div class="about-grid">
        <div class="about-image-stack">
          <div class="about-img-main">
            <div class="about-img-inner">
              <div style="font-size:5rem; margin-bottom:1rem;">🏫</div>
              <p>Scoremore Comprehensive School</p>
            </div>
          </div>
          <div class="about-img-accent">
            <span class="big-num">A</span>
            <p>Kenya National<br>Examination Grade</p>
          </div>
        </div>
        <div class="about-content">
          <p class="section-eyebrow">About Our School</p>
          <h2 class="section-title">Nurturing Minds, Building Futures</h2>
          <p class="body-text">Founded in 2001, Scoremore Comprehensive School has grown into one of Kenya's most respected institutions. We combine rigorous academics with character development, sports, arts, and technology.</p>
          <p class="body-text">Our committed faculty, modern facilities, and learner-centred approach ensure every child reaches their potential — academically, socially, and morally.</p>
          <ul class="values-list">
            <li><div class="check-icon"></div><p><strong>Academic Excellence</strong> — Consistent top performance in KCPE and KCSE national exams.</p></li>
            <li><div class="check-icon"></div><p><strong>Holistic Development</strong> — Sports, arts, clubs, and leadership programmes.</p></li>
            <li><div class="check-icon"></div><p><strong>Strong Values</strong> — Discipline, integrity, and respect form our school culture.</p></li>
            <li><div class="check-icon"></div><p><strong>Modern Learning</strong> — Digital classrooms, science labs, and a fully stocked library.</p></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- PROGRAMMES -->
  <section id="programmes" class="section-programmes bg-navy">
    <div class="container">
      <p class="section-eyebrow">Academic Programmes</p>
      <h2 class="section-title">From Foundation to Form Four</h2>
      <p class="section-desc">We offer a complete CBC and KCSE curriculum, supporting learners at every stage of their education journey.</p>
      <div class="programmes-grid">
        <div class="prog-card">
          <div class="prog-icon">🌱</div>
          <h3>Pre-Primary (PP1 & PP2)</h3>
          <p>Play-based learning that sparks curiosity, social skills, and early literacy and numeracy.</p>
          <div class="prog-levels"><span>Ages 4–6</span><span>CBC</span></div>
        </div>
        <div class="prog-card">
          <div class="prog-icon">📚</div>
          <h3>Lower Primary (Grades 1–3)</h3>
          <p>Foundational literacy, numeracy, environmental activities, and creative arts (CBC).</p>
          <div class="prog-levels"><span>Ages 6–9</span><span>CBC</span></div>
        </div>
        <div class="prog-card">
          <div class="prog-icon">🔬</div>
          <h3>Upper Primary (Grades 4–6)</h3>
          <p>Science & Technology, Social Studies, and Agriculture with practical components.</p>
          <div class="prog-levels"><span>Ages 9–12</span><span>CBC</span></div>
        </div>
        <div class="prog-card">
          <div class="prog-icon">🧮</div>
          <h3>Junior Secondary (Grades 7–9)</h3>
          <p>Pre-vocational and academic tracks helping learners discover their passions.</p>
          <div class="prog-levels"><span>Ages 12–15</span><span>CBC</span></div>
        </div>
        <div class="prog-card">
          <div class="prog-icon">🎓</div>
          <h3>Senior Secondary (Forms 1–4)</h3>
          <p>KCSE preparation with Sciences, Arts, and Technical pathways plus university guidance.</p>
          <div class="prog-levels"><span>Ages 15–18</span><span>KCSE</span></div>
        </div>
        <div class="prog-card">
          <div class="prog-icon">🏆</div>
          <h3>Co-Curricular Activities</h3>
          <p>Football, athletics, debate, science club, choir, scouts, drama, coding club, and more.</p>
          <div class="prog-levels"><span>All Levels</span><span>Year-Round</span></div>
        </div>
      </div>
    </div>
  </section>

  < !-- FACILITIES -- >
  <section id="facilities" class="section-facilities">
    <div class="container">
      <p class="section-eyebrow">Our Facilities</p>
      <h2 class="section-title">A Campus Built for Learning</h2>
      <p class="section-desc">State-of-the-art infrastructure that creates the right environment for study, creativity, and physical growth.</p>
      <div class="facilities-grid">
        <div class="facility-card facility-featured">
          <div class="facility-overlay">
            <span class="fac-emoji">💻</span>
            <h3>Digital Learning Centre</h3>
            <p>120-seat computer lab with high-speed internet and coding curriculum</p>
          </div>
        </div>
        <div class="facility-card facility-science">
          <div class="facility-overlay">
            <span class="fac-emoji">⚗️</span>
            <h3>Science Laboratories</h3>
            <p>Physics, Chemistry, and Biology labs with modern equipment</p>
          </div>
        </div>
        <div class="facility-card facility-library">
          <div class="facility-overlay">
            <span class="fac-emoji">📖</span>
            <h3>Library & Resource Centre</h3>
            <p>Over 15,000 titles plus digital databases for research</p>
          </div>
        </div>
        <div class="facility-card facility-sports">
          <div class="facility-overlay">
            <span class="fac-emoji">⚽</span>
            <h3>Sports Complex</h3>
            <p>Full-size football pitch, basketball courts, and athletics track</p>
          </div>
        </div>
        <div class="facility-card facility-dining">
          <div class="facility-overlay">
            <span class="fac-emoji">🍽️</span>
            <h3>Dining Hall</h3>
            <p>Hygienic, spacious cafeteria serving balanced meals daily</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section id="testimonials" class="section-testimonials bg-gold-pale">
    <div class="container">
      <p class="section-eyebrow">What Parents & Alumni Say</p>
      <h2 class="section-title">Stories of Success</h2>
      <p class="section-desc">Hear from families and graduates who have experienced the Scoremore difference firsthand.</p>
      <div class="testimonials-grid">
        <div class="testi-card">
          <div class="testi-quote">"</div>
          <p>My daughter joined Scoremore in Grade 4 and the transformation has been remarkable. The teachers genuinely care about each child's progress.</p>
          <div class="testi-author">
            <div class="testi-avatar">NW</div>
            <div class="testi-info"><strong>Naomi Wambua</strong><span>Parent, Grade 7</span></div>
          </div>
        </div>
        <div class="testi-card">
          <div class="testi-quote">"</div>
          <p>I scored an A plain in KCSE after four years at Scoremore. The discipline and mentors here gave me everything to get into University of Nairobi.</p>
          <div class="testi-author">
            <div class="testi-avatar">BM</div>
            <div class="testi-info"><strong>Brian Mutua</strong><span>KCSE 2023 Alumni · Engineering Student</span></div>
          </div>
        </div>
        <div class="testi-card">
          <div class="testi-quote">"</div>
          <p>The coding club changed my son's life. By Form 3 he had built his first mobile application. Scoremore truly develops the whole child.</p>
          <div class="testi-author">
            <div class="testi-avatar">JP</div>
            <div class="testi-info"><strong>James Patel</strong><span>Parent, Form 4</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA BANNER -->
  <section class="cta-banner">
    <div class="cta-inner">
      <p class="section-eyebrow" style="color:var(--gold-light);">Join Our School</p>
      <h2 class="section-title cta-title">Ready to Give Your Child the Scoremore Advantage?</h2>
      <p class="section-desc cta-desc">Admissions for 2025 are now open. Limited spaces available across all grades.</p>
      <div class="cta-actions">
        <a href="#contact" class="btn-primary">Apply Now</a>
        <a href="tel:+254700000000" class="btn-outline">Call Us: 0700 000 000</a>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="section-contact">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-info">
          <p class="section-eyebrow">Get in Touch</p>
          <h2 class="section-title contact-title">We'd Love to Hear From You</h2>
          <p class="body-text">Whether you have questions about admissions, programmes, or fees — our team is ready to help.</p>
          <div class="contact-items">
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div><strong>Address</strong><p>Mwangi Road, Off Thika Superhighway<br>Nairobi, Kenya</p></div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div><strong>Phone</strong><p>+254 700 000 000<br>+254 733 000 000</p></div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div><strong>Email</strong><p>admissions@scoremoreschool.ac.ke<br>info@scoremoreschool.ac.ke</p></div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">🕐</div>
              <div><strong>Office Hours</strong><p>Mon – Fri: 7:00 AM – 5:00 PM<br>Saturday: 8:00 AM – 1:00 PM</p></div>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <h3>Send Us a Message</h3>
          <div class="form-row">
            <div class="form-group"><label>First Name</label><input type="text" placeholder="e.g. Jane"></div>
            <div class="form-group"><label>Last Name</label><input type="text" placeholder="e.g. Kamau"></div>
          </div>
          <div class="form-group"><label>Email Address</label><input type="email" placeholder="jane.kamau@email.com"></div>
          <div class="form-group"><label>Phone Number</label><input type="tel" placeholder="+254 7XX XXX XXX"></div>
          <div class="form-group">
            <label>Subject of Enquiry</label>
            <select>
              <option value="">Select a topic…</option>
              <option>Admissions Enquiry</option>
              <option>Fee Structure</option>
              <option>Academic Programmes</option>
              <option>School Tour</option>
              <option>Other</option>
            </select>
          </div>
          <div class="form-group"><label>Message</label><textarea rows="4" placeholder="Tell us about your child and what you'd like to know…"></textarea></div>
          <button class="form-submit" id="contactSubmit">Send Message</button>
        </div>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="footer-grid container">
      <div class="footer-brand">
        <div class="footer-logo">
          <img class="brand-logo brand-logo-sm" src="Logo.png" alt="Scoremore Comprehensive School logo">
          <span class="nav-name">Scoremore Comprehensive School</span>
        </div>
        <p>Shaping confident, capable, and compassionate leaders since 2001. Motto: <span class="footer-motto">Strive. Score. Succeed.</span></p>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#about">About Us</a></li>
          <li><a href="#programmes">Programmes</a></li>
          <li><a href="#facilities">Facilities</a></li>
          <li><a href="#contact">Admissions</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Academics</h4>
        <ul>
          <li><a href="#">Pre-Primary</a></li>
          <li><a href="#">Lower Primary</a></li>
          <li><a href="#">Junior Secondary</a></li>
          <li><a href="#">Senior Secondary</a></li>
          <li><a href="#">Co-Curricular</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Information</h4>
        <ul>
          <li><a href="#">Fee Structure</a></li>
          <li><a href="#">School Calendar</a></li>
          <li><a href="#">Uniform Policy</a></li>
          <li><a href="#">Download Forms</a></li>
          <li><a href="#">School News</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom container">
      <p>© 2025 Scoremore Comprehensive School. All rights reserved.</p>
      <p class="footer-motto-bottom">Strive. Score. Succeed.</p>
    </div>
  </footer>

  <script src="assets/js/main.js"></script>
</body>
</html>