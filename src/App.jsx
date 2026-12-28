
import { useState } from "react";
import "./App.css";

// ==================== CERTIFICATE IMAGES ====================

// Academic
import academicStar from "./assets/certificates/academic/academic_star_25-26.jpg";
import aboveBeyond from "./assets/certificates/academic/above_and_beyond_25-26.jpg";

// Participation
import biztambola from "./assets/certificates/participation/biztambola.jpg";
import codeAuction from "./assets/certificates/participation/code_auction.jpg";
import escapeRoom from "./assets/certificates/participation/escape_room.jpg";
import esn from "./assets/certificates/participation/ESN.jpg";
import ieee from "./assets/certificates/participation/IEEE.jpg";
import kreativ from "./assets/certificates/participation/kreativ'26.jpg";
import nexora from "./assets/certificates/participation/nexora'25.jpg";
import scienceDay from "./assets/certificates/participation/science_day.jpg";
import scimit from "./assets/certificates/participation/scimit'26.jpg";
import shortFilm from "./assets/certificates/participation/short_film.jpg";
import techbiz from "./assets/certificates/participation/techbiz.jpg";
import viyugam from "./assets/certificates/participation/viyugam'26.jpg";

// Courses
import bms from "./assets/certificates/courses/BMS.jpg";
import bmsEs from "./assets/certificates/courses/BMS-ES.jpg";
import infosysAi from "./assets/certificates/courses/infosys_ai_first_software_engineering.jpg";
import infosysApplied from "./assets/certificates/courses/infosys_applied_generative_AI.jpg";
import infosysIntro from "./assets/certificates/courses/infosys_intro_to_openai_gpt_models.jpg";
import infosysGpt3 from "./assets/certificates/courses/infosys_openai_generative_pre_trained_transformer.jpg";
import infosysPrompt from "./assets/certificates/courses/infosys_prompt_engineering.jpg";
import nptelDesign from "./assets/certificates/courses/nptel_design.jpg";
import nptelIot from "./assets/certificates/courses/nptel_IOT.jpg";
import nptelPython from "./assets/certificates/courses/nptel_python.jpg";
import nxtwave from "./assets/certificates/courses/nxtwave certificate.jpg";

// Internship
import alphagnitoCertificate from "./assets/certificates/internship/alphagnito.png";

// ==================== CERTIFICATE DATA ====================

const certificateData = {
  academic: [
    {
      title: "Academic Star Award",
      issuer: "Sethu Institute of Technology",
      year: "2025–2026",
      image: academicStar,
    },
    {
      title: "Academic Star Award",
      issuer: "Sethu Institute of Technology",
      year: "2024–2025",
      image: "",
    },
    {
      title: "Above & Beyond Award",
      issuer: "Sethu Institute of Technology",
      year: "2025–2026",
      image: aboveBeyond,
    },
    {
      title: "Above & Beyond Award",
      issuer: "Sethu Institute of Technology",
      year: "2024–2025",
      image: "",
    },
  ],

  participation: [
    {
      title: "Volunteer – International Conference and Awards",
      issuer: "ESN Publications & Saneventz",
      year: "2026",
      image: esn,
    },
    {
      title: "KREATIV'26 – Technical Symposium",
      issuer: "Kamaraj College of Engineering",
      year: "2026",
      image: kreativ,
    },
    {
      title: "2nd Place – Short Film Competition",
      issuer: "World Space Week – SDSC SHAR, ISRO",
      year: "2026",
      image: shortFilm,
    },
    {
      title: "Code Auction – SYNKRONIX'26",
      issuer: "Anna University Regional Campus",
      year: "2026",
      image: codeAuction,
    },
    {
      title: "Escape Room – SYNKRONIX'26",
      issuer: "Anna University Regional Campus",
      year: "2026",
      image: escapeRoom,
    },
    {
      title: "Paper Presentation",
      issuer: "IEEE Student Branch, Sethu Institute of Technology",
      year: "2026",
      image: ieee,
    },
    {
      title: "TechBiz'25 – Technical Symposium",
      issuer: "Sethu Institute of Technology",
      year: "2025",
      image: techbiz,
    },
    {
      title: "2nd Prize – BizTambola",
      issuer: "TechBiz, Sethu Institute of Technology",
      year: "2025",
      image: biztambola,
    },
    {
      title: "Best Project – Project Expo",
      issuer: "Department of Science and Humanities, SIT",
      year: "2025",
      image: scienceDay,
    },
    {
      title: "Tech Spark – Nexora'25",
      issuer: "Mangayarkarasi College of Engineering",
      year: "2025",
      image: nexora,
    },
    {
      title: "Market Mania – Viyugam'26",
      issuer: "Solamalai College of Engineering",
      year: "2026",
      image: viyugam,
    },
    {
      title: "Project Expo – SCIMIT'26",
      issuer: "Manakula Vinayagar Institute of Technology",
      year: "2026",
      image: scimit,
    },
  ],

  courses: [
    {
      title: "Joy of Computing using Python",
      issuer: "NPTEL",
      year: "2025",
      image: nptelPython,
    },
    {
      title: "Introduction to Internet of Things",
      issuer: "NPTEL",
      year: "2026",
      image: nptelIot,
    },
    {
      title: "Design and Implementation of Human-Computer Interfaces",
      issuer: "NPTEL",
      year: "2026",
      image: nptelDesign,
    },
    {
      title: "Build Your Own Responsive Website",
      issuer: "NxtWave",
      year: "2024",
      image: nxtwave,
    },
    {
      title: "Bajaj Manufacturing Systems",
      issuer: "Bajaj",
      year: "2026",
      image: bms,
    },
    {
      title: "Bajaj Manufacturing Systems – Employability Skills",
      issuer: "Bajaj",
      year: "2026",
      image: bmsEs,
    },
    {
      title: "Applied Generative AI",
      issuer: "Infosys",
      year: "2026",
      image: infosysApplied,
    },
    {
      title: "OpenAI GPT-3 for Developers",
      issuer: "Infosys",
      year: "2026",
      image: infosysGpt3,
    },
    {
      title: "AI-First Software Engineering",
      issuer: "Infosys",
      year: "2026",
      image: infosysAi,
    },
    {
      title: "Introduction to OpenAI GPT Models",
      issuer: "Infosys",
      year: "2026",
      image: infosysIntro,
    },
    {
      title: "Prompt Engineering",
      issuer: "Infosys",
      year: "2026",
      image: infosysPrompt,
    },
  ],
};

// ==================== INTERNSHIP DATA ====================

const internshipData = [
  {
    company: "Alphagnito Technologies Pvt. Ltd.",
    role: "Product Testing Intern",
    duration: "20 May 2026 – 19 June 2026",
    period: "1 Month",

    contributions: [
      "Performed product testing for web applications.",
      "Conducted E-book Audio Integration Testing.",
      "Performed end-to-end testing of the LMS Portal.",
      "Tracked and verified bugs with the development team.",
    ],

    skills: [
      "Product Testing",
      "Bug Tracking",
      "QA Testing",
      "Frontend Development",
    ],

    certificate: alphagnitoCertificate,
  },
];

// ==================== MAIN APP ====================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeCertificateCategory, setActiveCertificateCategory] =
    useState("academic");

  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const [internshipIndex, setInternshipIndex] = useState(0);

  const [touchStartX, setTouchStartX] = useState(0);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Project scrolling
  const scrollProjects = (direction) => {
    const container = document.getElementById("project-list");

    if (container) {
      container.scrollBy({
        left: direction * 350,
        behavior: "smooth",
      });
    }
  };

  // Certificate scrolling
  const scrollCertificates = (direction) => {
    const container = document.getElementById("certificate-list");

    if (container) {
      container.scrollBy({
        left: direction * 350,
        behavior: "smooth",
      });
    }
  };

  // Open certificate preview
  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  return (
    <div className="portfolio">

      {/* ==================== NAVIGATION BAR ==================== */}

      <nav className="navbar">

        {/* Brand Logo */}
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          B
        </a>

        {/* Navigation Links */}
        <div className={menuOpen ? "nav-links active" : "nav-links"}>

          <a href="#home" onClick={closeMenu}>Home</a>

          <a href="#about" onClick={closeMenu}>About</a>

          <a href="#skills" onClick={closeMenu}>Skills</a>

          <a href="#projects" onClick={closeMenu}>Projects</a>

          <a href="#internship" onClick={closeMenu}>Internship</a>

          <a href="#certificates" onClick={closeMenu}>Certificates</a>

          <a href="#contact" className="mobile-connect" onClick={closeMenu}>
            Let's Connect ↗
          </a>

        </div>

        {/* Desktop Connect Button */}
        <a href="#contact" className="nav-button">
          Let's Connect
        </a>

        {/* Mobile Menu Button */}
        <button
          className={menuOpen ? "menu-toggle active" : "menu-toggle"}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* ==================== HERO SECTION ==================== */}

      <section className="hero" id="home">

        <div className="hero-content">

          <p className="intro">HELLO, I'M</p>

          <h1>Baseera Banu S</h1>

          <h2>Software Engineer Aspirant</h2>

          <div className="hero-label">
            B.Tech · Computer Science and Business Systems
          </div>

          <p className="description">
            I am passionate about building modern web applications
            and solving real-world problems through technology.
            I enjoy exploring new technologies and transforming
            creative ideas into meaningful digital experiences.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore My Work
              <span>↗</span>
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Connect
            </a>

            <button
              className="resume-btn"
              type="button"
              disabled
              title="Resume coming soon"
            >
              View Resume <span>↗</span>
            </button>

          </div>

        </div>

        {/* Profile Photo */}
        <div className="hero-image">

          <div className="photo-frame">
            <div className="photo-placeholder">
              <span>YOUR PHOTO</span>
            </div>
          </div>

          <div className="decoration decoration-one"></div>
          <div className="decoration decoration-two"></div>

        </div>

      </section>

      {/* ==================== ABOUT SECTION ==================== */}

      <section className="about" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="profile-card">

            <h3>Personal Profile</h3>

            <ul className="personal-list">
              <li>Interested in full-stack web development.</li>

              <li>Enjoy building complete applications from scratch.</li>

              <li>Always eager to explore and learn new technologies.</li>

              <li>Focused on continuous learning and improving technical skills.</li>

              <li>Quick learner with problem-solving abilities, consistency and teamwork.</li>

              <li>Enjoy creative activities like music and drawing.</li>
            </ul>

          </div>

          <div className="profile-card academic-card">

            <h3>Academic Profile</h3>

            <div className="education-item">
              <h4>B.Tech – Computer Science and Business Systems</h4>
              <p>Sethu Institute of Technology, Kariapatti</p>
              <strong>CGPA: 9.35 / 10</strong>
            </div>

            <div className="education-item">
              <h4>Higher Secondary (HSC)</h4>
              <p>O.C.P.M. Girls Higher Secondary School</p>
              <strong>Percentage: 77.5%</strong>
            </div>

            <div className="education-item">
              <h4>Secondary School (SSLC)</h4>
              <p>O.C.P.M. Girls Higher Secondary School</p>
              <strong>Percentage: 89.2%</strong>
            </div>

          </div>

        </div>

      </section>

      {/* ==================== SKILLS SECTION ==================== */}

      <section className="skills" id="skills">

        <div className="section-heading">
          <h2>Skills</h2>
        </div>

        <div className="skills-container">

          {/* Programming Languages */}
          <div className="skill-card">

            <h3>Programming Languages</h3>

            <div className="skill-items">

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg"
                  alt="C"
                  loading="lazy"
                />
                <p>C</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                  alt="Python"
                  loading="lazy"
                />
                <p>Python</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                  alt="Java"
                  loading="lazy"
                />
                <p>Java</p>
              </div>

            </div>

          </div>

          {/* Frontend Development */}
          <div className="skill-card">

            <h3>Frontend Development</h3>

            <div className="skill-items">

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
                  alt="HTML"
                  loading="lazy"
                />
                <p>HTML</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
                  alt="CSS"
                  loading="lazy"
                />
                <p>CSS</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
                  alt="Bootstrap"
                  loading="lazy"
                />
                <p>Bootstrap</p>
              </div>

            </div>

          </div>

          {/* Database */}
          <div className="skill-card">

            <h3>Database</h3>

            <div className="skill-items">

              <div className="skill-item">
                <div className="sql-logo">SQL</div>
                <p>SQL</p>
              </div>

            </div>

          </div>

          {/* Tools */}
          <div className="skill-card">

            <h3>Tools & Platforms</h3>

            <div className="skill-items">

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
                  alt="Git"
                  loading="lazy"
                />
                <p>Git</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  alt="GitHub"
                  loading="lazy"
                />
                <p>GitHub</p>
              </div>

              <div className="skill-item">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
                  alt="VS Code"
                  loading="lazy"
                />
                <p>VS Code</p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================== PROJECTS SECTION ==================== */}

      <section className="projects" id="projects">

        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
        </div>

        <div className="projects-wrapper">

          {/* Previous Projects */}
          <button
            type="button"
            className="project-arrow left-arrow"
            onClick={() => scrollProjects(-1)}
            aria-label="Previous projects"
          >
            &#8592;
          </button>

          {/* Project Cards */}
          <div className="projects-container" id="project-list">

            {/* Project 1 */}
            <div className="project-card">

              <div className="project-image cgpa-image">

                <div className="cgpa-preview">

                  <div className="preview-top">
                    <span>CGPA ANALYTICS</span>
                    <span className="preview-dot"></span>
                  </div>

                  <div className="preview-content">

                    <div className="preview-stat">
                      <small>Overall CGPA</small>
                      <strong>9.35</strong>
                    </div>

                    <div className="preview-bars">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                  </div>

                  <div className="preview-bottom">
                    <span>Academic Performance</span>
                    <span>Student Dashboard</span>
                  </div>

                </div>

                <span className="project-number">01</span>

              </div>

              <div className="project-info">

                <h3>CSBS CGPA Analytics System</h3>

                <p>
                  A web-based academic management system that
                  simplifies marksheet uploads, SGPA calculation
                  and student academic performance tracking.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>FastAPI</span>
                  <span>PostgreSQL</span>
                </div>

                <div className="project-links">

                  <a
                    href="https://github.com/Baseera-2007/cgpa_calculator"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://csbs-five.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>

                </div>

              </div>

            </div>

            {/* Project 2 */}
            <div className="project-card">

              <div className="project-image wheel-image">

                <div className="wheel-preview">

                  <div className="wheel-circle">

                    <div className="wheel-label label-c">C</div>
                    <div className="wheel-label label-python">Python</div>
                    <div className="wheel-label label-cpp">C++</div>
                    <div className="wheel-label label-html">HTML</div>

                    <div className="wheel-center">SPIN</div>

                  </div>

                  <div className="wheel-pointer"></div>

                </div>

                <span className="project-number">02</span>

              </div>

              <div className="project-info">

                <h3>Wheel of Whishers</h3>

                <p>
                  An interactive quiz application featuring a
                  spinning wheel, randomized technical questions,
                  timed challenges and score tracking.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>FastAPI</span>
                  <span>SQLite</span>
                </div>

                <div className="project-links">

                  <a
                    href="https://github.com/Baseera-2007/wheel_of_wishers"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://wheel-of-wishers.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>

                </div>

              </div>

            </div>

            {/* Upcoming Project */}
            <div className="project-card upcoming-card">

              <div className="project-image upcoming-image">

                <div className="upcoming-content">
                  <span>+</span>
                  <p>Something New</p>
                  <small>Coming Soon</small>
                </div>

                <span className="project-number">03</span>

              </div>

              <div className="project-info">

                <h3>More Projects Coming Soon</h3>

                <p>
                  Exploring new ideas, building useful
                  applications and creating more projects
                  along the way.
                </p>

                <div className="project-tags">
                  <span>Learning</span>
                  <span>Building</span>
                </div>

              </div>

            </div>

          </div>

          {/* Next Projects */}
          <button
            type="button"
            className="project-arrow right-arrow"
            onClick={() => scrollProjects(1)}
            aria-label="Next projects"
          >
            &#8594;
          </button>

        </div>

        <p className="project-note">
          More ideas. More projects. Always building.
        </p>

      </section>

      {/* ==================== INTERNSHIP SECTION ==================== */}

      <section className="internship" id="internship">

        <div className="internship-container">

          <div className="internship-heading">

            <h2>Internship Experience</h2>

            <p className="internship-intro">
              Practical experience and industry exposure through internship.
            </p>

          </div>

          <div className="internship-carousel">

            {/* Previous Internship */}
            <button
              type="button"
              className="internship-arrow"
              onClick={() =>
                setInternshipIndex((prev) =>
                  prev === 0 ? internshipData.length - 1 : prev - 1
                )
              }
              disabled={internshipData.length <= 1}
              aria-label="Previous internship"
            >
              &#10094;
            </button>

            <div
              className="internship-slider"
              onTouchStart={(e) =>
                setTouchStartX(e.touches[0].clientX)
              }
              onTouchEnd={(e) => {

                const touchEndX = e.changedTouches[0].clientX;
                const difference = touchStartX - touchEndX;

                if (
                  difference > 50 &&
                  internshipIndex < internshipData.length - 1
                ) {
                  setInternshipIndex(internshipIndex + 1);
                } else if (
                  difference < -50 &&
                  internshipIndex > 0
                ) {
                  setInternshipIndex(internshipIndex - 1);
                }

              }}
            >

              <div
                className="internship-track"
                style={{
                  transform: `translateX(-${internshipIndex * 100}%)`,
                }}
              >

                {internshipData.map((internship, index) => (

                  <div className="internship-slide" key={index}>

                    <div className="internship-card">

                      {/* Left Content */}
                      <div className="internship-content">

                        <div className="internship-company">

                          <h3>{internship.company}</h3>

                          <h4>{internship.role}</h4>

                          <p className="internship-duration">
                            {internship.duration}
                          </p>

                          <span className="internship-status">
                            Completed · {internship.period}
                          </span>

                        </div>

                        <div className="internship-details">

                          <h4>Key Contributions</h4>

                          <ul>
                            {internship.contributions.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>

                        </div>

                        <div className="internship-skills">

                          <h4>Skills Gained</h4>

                          <div className="internship-tags">

                            {internship.skills.map((skill, i) => (
                              <span key={i}>{skill}</span>
                            ))}

                          </div>

                        </div>

                      </div>

                      {/* Right Certificate */}
                      <div className="internship-certificate">

                        <button
                          type="button"
                          className="internship-certificate-preview"
                          onClick={() =>
                            openCertificate({
                              title: "Internship Completion Certificate",
                              issuer: internship.company,
                              year: "2026",
                              image: internship.certificate,
                            })
                          }
                          aria-label="View internship completion certificate"
                        >

                          <img
                            src={internship.certificate}
                            alt="Alphagnito Internship Completion Certificate"
                          />

                          <span className="internship-certificate-overlay">
                            View Certificate ↗
                          </span>

                        </button>
                        
                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* Next Internship */}
            <button
              type="button"
              className="internship-arrow"
              onClick={() =>
                setInternshipIndex((prev) =>
                  prev === internshipData.length - 1 ? 0 : prev + 1
                )
              }
              disabled={internshipData.length <= 1}
              aria-label="Next internship"
            >
              &#10095;
            </button>

          </div>

          {internshipData.length > 1 && (

            <div className="internship-pagination">

              {internshipData.map((_, index) => (

                <button
                  type="button"
                  key={index}
                  className={internshipIndex === index ? "active" : ""}
                  onClick={() => setInternshipIndex(index)}
                  aria-label={`Go to internship ${index + 1}`}
                />

              ))}

            </div>

          )}

        </div>

      </section>

      {/* ==================== CERTIFICATES SECTION ==================== */}

      <section className="certificates" id="certificates">

        <div className="section-heading">

          <h2>
            Achievements & <span>Certificates</span>
          </h2>

        </div>

        {/* Category Buttons */}
        <div className="certificate-categories">

          <button
            type="button"
            className={
              activeCertificateCategory === "academic"
                ? "category-button active"
                : "category-button"
            }
            onClick={() => setActiveCertificateCategory("academic")}
          >
            <span>🎓</span>
            Academic
          </button>

          <button
            type="button"
            className={
              activeCertificateCategory === "participation"
                ? "category-button active"
                : "category-button"
            }
            onClick={() => setActiveCertificateCategory("participation")}
          >
            <span>🏆</span>
            Participation
          </button>

          <button
            type="button"
            className={
              activeCertificateCategory === "courses"
                ? "category-button active"
                : "category-button"
            }
            onClick={() => setActiveCertificateCategory("courses")}
          >
            <span>💻</span>
            Course Completion
          </button>

        </div>

        {/* Certificate Cards */}
        <div className="certificate-wrapper">

          <button
            type="button"
            className="certificate-arrow"
            aria-label="Previous certificates"
            onClick={() => scrollCertificates(-1)}
          >
            &#8592;
          </button>

          <div
            className="certificate-container"
            id="certificate-list"
            key={activeCertificateCategory}
          >

            {certificateData[activeCertificateCategory].map(
              (certificate, index) => (

                <button
                  type="button"
                  className="certificate-card"
                  key={`${activeCertificateCategory}-${index}`}
                  onClick={() => openCertificate(certificate)}
                >

                  <div className="certificate-image">

                    {certificate.image ? (

                      <img
                        src={certificate.image}
                        alt={certificate.title}
                      />

                    ) : (

                      <div className="certificate-placeholder">
                        <span>✧</span>
                        <strong>Certificate Preview</strong>
                        <small>Image will be added</small>
                      </div>

                    )}

                  </div>

                  <div className="certificate-info">

                    <h3>{certificate.title}</h3>

                    <p>{certificate.issuer}</p>

                    <div className="certificate-year">
                      <span>▦</span>
                      <small>{certificate.year}</small>
                    </div>

                  </div>

                </button>

              )
            )}

          </div>

          <button
            type="button"
            className="certificate-arrow"
            aria-label="Next certificates"
            onClick={() => scrollCertificates(1)}
          >
            &#8594;
          </button>

        </div>

        <p className="certificate-note">
          Every achievement is a step forward in my learning journey.
        </p>

        {/* Certificate Zoom Modal */}
        {selectedCertificate && (

          <div
            className="certificate-modal"
            onClick={closeCertificate}
          >

            <div
              className="certificate-modal-content"
              onClick={(event) => event.stopPropagation()}
            >

              <button
                type="button"
                className="certificate-close"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
              >
                &times;
              </button>

              {selectedCertificate.image ? (

                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="certificate-large-image"
                />

              ) : (

                <div className="certificate-large-placeholder">
                  <span>✧</span>
                  <h3>Certificate Preview</h3>
                  <p>Actual certificate image will be added here.</p>
                </div>

              )}

              <div className="certificate-modal-info">

                <h3>{selectedCertificate.title}</h3>

                <p>{selectedCertificate.issuer}</p>

                <small>{selectedCertificate.year}</small>

              </div>

            </div>

          </div>

        )}

      </section>

      {/* ==================== CONTACT SECTION ==================== */}

      <section className="contact" id="contact">

        <div className="contact-container">

          <div className="contact-heading">

            <span>GET IN TOUCH</span>

            <h2>Let's Connect</h2>

            <p>
              I'm always open to discussing new opportunities,
              meaningful projects and professional connections.
              Feel free to reach out!
            </p>

          </div>

          <div className="contact-grid">

            {/* Email */}
            <a
              href="mailto:2007baseera@gmail.com"
              className="contact-card email-card"
            >
              <div className="contact-icon">@</div>
              <h3>Email</h3>
              <p>Drop me an email</p>
              <span className="contact-link">Send an Email ↗</span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Baseera-2007"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card github-card"
            >
              <div className="contact-icon">GH</div>
              <h3>GitHub</h3>
              <p>Explore my projects</p>
              <span className="contact-link">Visit GitHub ↗</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/baseerabanu/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card linkedin-card"
            >
              <div className="contact-icon">in</div>
              <h3>LinkedIn</h3>
              <p>Let's connect professionally</p>
              <span className="contact-link">View Profile ↗</span>
            </a>

            {/* Location */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Madurai%2C+Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card location-card"
            >
              <div className="contact-icon">⌖</div>
              <h3>Location</h3>
              <p>Madurai, Tamil Nadu</p>
              <span className="contact-link">View Location ↗</span>
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default App;
