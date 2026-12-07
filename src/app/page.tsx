import Image from "next/image";

const projects = [
  {
    number: "01",
    name: "FamilyHealth Records",
    category: "Health Technology",
    description:
      "A private family health records platform designed to organise medical profiles, history, treatments and supporting documents.",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    status: "In development",
    details: "A private family health records project designed to keep family profiles, medical history, treatments, investigations and supporting documents organised in one secure place. Access is restricted to authorised users.",
    link: "",
  },
  {
    number: "02",
    name: "FormExtract AI",
    category: "Artificial Intelligence",
    description:
      "An AI-assisted document extraction application that helps turn information in forms, photographs and PDFs into structured, usable data.",
    technologies: ["Next.js", "TypeScript", "OCR"],
    status: "In development",
    details: "An AI-assisted document processing application that extracts information from forms, photographs and PDF files, helping convert documents into structured data for easier review and use.",
    link: "",
  },
  {
    number: "03",
    name: "AI Video Studio",
    category: "Creative Automation",
    description:
      "A local video production tool for combining video clips, transitions and background audio into longer exported videos.",
    technologies: ["Node.js", "Express", "FFmpeg"],
    status: "In development",
    details: "A local video production application built to combine video clips, add transitions and background audio, manage clip duration and export longer videos using FFmpeg.",
    link: "",
  },
  {
    number: "04",
    name: "Image Compressor Pro",
    category: "Productivity Tool",
    description:
      "A browser-based image compression tool designed to reduce image file sizes with target-size controls, quality adjustment, preview and download.",
    technologies: ["React", "TypeScript", "Vite"],
    status: "Built & tested",
    link: "https://github.com/special848/ipimage-compressor-pro",
  },
  {
    number: "05",
    name: "KMFB Banking App",
    category: "Banking Technology",
    description:
      "An internal banking operations application featuring customer management, account opening, teller operations, vault transactions, transaction approvals and audit trails.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    status: "Deployed — restricted access",
    link: "https://kmfb-bank-app.vercel.app/login",
  },
];

const expertise = [
  {
    number: "01",
    title: "Banking & Financial Services",
    description:
      "Retail banking, cash operations, transaction processing, cash management, reconciliation, digital banking and customer relationship management.",
  },
  {
    number: "02",
    title: "Software Development",
    description:
      "Developing practical web applications, integrating databases and building digital solutions using modern technologies.",
  },
  {
    number: "03",
    title: "AI & Business Automation",
    description:
      "Applying AI-assisted document extraction, intelligent workflows and creative automation to improve productivity and solve practical problems.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Sanusi Ahmed Oluwafemi home">
          <span className="brand-mark">SAO</span>
          <span className="brand-name">
            SANUSI AHMED OLUWAFEMI
            <small>PROFESSIONAL PORTFOLIO</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Let&apos;s connect <span>↗</span>
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            BANKING · TECHNOLOGY · INNOVATION
          </div>

          <h1>
            Sanusi Ahmed
            <span>Oluwafemi<span className="gold-period">.</span></span>
          </h1>

          <p className="hero-role">
            Banking Professional <span>·</span> Software Developer
            <span>·</span> AI &amp; Automation Enthusiast
          </p>

          <p className="hero-description">
            I bring together financial services experience and a growing
            passion for technology to build practical solutions, improve
            processes and create meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <a className="button button-gold" href="#projects">
              Explore my work <span>↗</span>
            </a>
            <a className="button button-outline" href="#about">
              Discover my story
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            Building at the intersection of finance and technology.
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <div className="photo-topline">
              <span>PROFILE / 001</span>
              <span>SANUSI AHMED OLUWAFEMI</span>
            </div>
            <div className="profile-photo">
              <Image
                src="/images/profile.jpg"
                alt="Sanusi Ahmed Oluwafemi in professional attire"
                fill
                priority
                sizes="(max-width: 900px) 85vw, 440px"
                className="profile-image"
              />
            </div>
            <div className="photo-caption">
              <span>FINANCE &amp; TECHNOLOGY</span>
              <span>01 — 03</span>
            </div>
          </div>
          <div className="visual-decoration" />
          <div className="floating-label">
            <span className="floating-star">✳</span>
            <span>Curiosity drives<br />continuous growth.</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="section-shell trust-inner">
          <span>PROFESSIONAL FOCUS</span>
          <div>Financial Services</div>
          <i />
          <div>Digital Solutions</div>
          <i />
          <div>Applied Technology</div>
          <i />
          <div>Business Innovation</div>
        </div>
      </section>

      <section className="content-section about-section section-shell" id="about">
        <div className="section-heading">
          <span className="section-kicker">01 / ABOUT ME</span>
          <h2>
            A professional journey shaped by
            <span> finance and technology.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-lead">
            <span className="large-quote">“</span>
            <p>
              I believe in combining financial services knowledge, operational excellence and technology to solve practical problems and create meaningful value.
            </p>
          </div>
          <div className="about-detail">
            <p>
              My professional experience spans retail banking, customer service, digital banking channels and financial operations. I have developed practical knowledge of cash operations, transaction processing, cash management, reconciliation and operational controls. My experience has strengthened my understanding of banking processes and the importance of accuracy, efficiency and excellent customer service.
            </p>
            <p>
              I hold a Bachelor of Science degree in Business Administration from Ekiti State University and I am currently pursuing professional accounting qualifications with ICAN. Beyond banking, I have a strong interest in software development, artificial intelligence and business automation, through which I build practical digital solutions.
            </p>
            <a className="text-link" href="#contact">
              Get to know me <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="expertise-section" id="expertise">
        <div className="section-shell">
          <div className="section-heading light-heading">
            <span className="section-kicker">02 / AREAS OF EXPERTISE</span>
            <h2>
              Different disciplines.
              <span> One forward-thinking approach.</span>
            </h2>
            <p>
              Combining professional experience with continuous learning
              and practical technology development.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((item) => (
              <article className="expertise-card" key={item.number}>
                <span className="card-number">{item.number}</span>
                <div className="expertise-symbol">
                  {item.number === "01" ? "◈" : item.number === "02" ? "⌘" : "✳"}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="card-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section projects-section section-shell" id="projects">
        <div className="projects-heading">
          <div className="section-heading">
            <span className="section-kicker">03 / SELECTED PROJECTS</span>
            <h2>
              Turning ideas into
              <span> practical solutions.</span>
            </h2>
          </div>
          <p>
            A growing collection of projects exploring software,
            automation and useful digital experiences.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
              <div className="project-meta">
                <span className="project-status">
                  <span className="status-dot" />
                  {project.status}
                </span>
                <span className="project-arrow">↗</span>
              </div>
              {project.link ? (
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project <span>↗</span>
                </a>
              ) : project.details ? (
                <details className="project-details">
                  <summary className="text-link">
                    View Details <span>↗</span>
                  </summary>
                  <p className="project-details-text">{project.details}</p>
                </details>
              ) : null}
            </article>
          ))}
        </div>

        <p className="project-footnote">
          Project descriptions reflect their current development stage.
          More projects will be added as the portfolio grows.
        </p>
      </section>

      <section className="education-section">
        <div className="section-shell education-inner">
          <div>
            <span className="section-kicker">04 / EDUCATION &amp; DEVELOPMENT</span>
            <h2>Learning is a continuous investment.</h2>
          </div>
          <div className="education-item">
            <span>2017</span>
            <div>
              <h3>B.Sc. Business Administration</h3>
              <p>Ekiti State University (EKSU)</p>
            </div>
          </div>
          <div className="education-item">
            <span>ONGOING</span>
            <div>
              <h3>Professional Accounting Development</h3>
              <p>ICAN studies</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <span className="section-kicker">05 / LET&apos;S CONNECT</span>
        <h2>
          Good ideas begin
          <span> with a conversation.</span>
        </h2>
        <p>
          Open to meaningful professional connections, technology
          collaborations and opportunities to create value.
        </p>
        <a className="button button-gold" href="https://mail.google.com/mail/?view=cm&fs=1&to=sanusioluwafemi848@gmail.com" target="_blank" rel="noopener noreferrer">
          Get in touch <span>↗</span>
        </a>
        <span className="contact-note">
          Email: sanusioluwafemi848@gmail.com
        </span>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">SAO</span>
            <span className="brand-name">
              SANUSI AHMED OLUWAFEMI
              <small>PROFESSIONAL PORTFOLIO</small>
            </span>
          </a>
          <p>© {2026} Sanusi Ahmed Oluwafemi. All rights reserved.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}











