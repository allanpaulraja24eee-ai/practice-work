import "./App.css";

function App() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Allan</h1>
          <h2>cyber hacker & Darkweb designer</h2>

          <p>
            I build modern, responsive, and user-friendly web applications
            using React, JavaScript, and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View Projects
            </a>
            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm a passionate web developer who enjoys turning ideas into
          interactive digital experiences. I focus on clean code, responsive
          design, and creating applications that users love.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="skill-card">HTML5</div>
          <div className="skill-card">CSS3</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Git & GitHub</div>
          <div className="skill-card">Tailwind CSS</div>
          <div className="skill-card">Responsive Design</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-grid">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>
              A modern personal portfolio built with React showcasing projects
              and skills.
            </p>
            <div className="project-links">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <h3>E-Commerce App</h3>
            <p>
              Full-featured shopping application with cart, product filtering,
              and responsive UI.
            </p>
            <div className="project-links">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Task Manager</h3>
            <p>
              Productivity application for managing tasks with CRUD operations.
            </p>
            <div className="project-links">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section">
        <h2>Experience</h2>

        <div className="timeline">
          <div className="timeline-item">
            <h3>Frontend Developer</h3>
            <span>2024 - Present</span>
            <p>
              Building responsive web applications using React and modern
              frontend technologies.
            </p>
          </div>

          <div className="timeline-item">
            <h3>Freelance Web Developer</h3>
            <span>2023 - 2024</span>
            <p>
              Developed websites and web applications for clients across
              different industries.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <p>
          Interested in working together? Feel free to reach out through any of
          the platforms below.
        </p>

        <div className="contact-links">
          <a href="mailto:yourmail@example.com">Email</a>
          <a href="https://github.com/yourusername">GitHub</a>
          <a href="https://linkedin.com/in/yourusername">LinkedIn</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Your Name. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;