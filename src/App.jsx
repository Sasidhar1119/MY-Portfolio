import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useEffect, useState } from "react";

import ContactForm from "./components/ContactForm.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  const [showName, setShowName] = useState(false);
  const [showRole, setShowRole] = useState(false);

  useEffect(() => {
    // TEXT SEQUENCE
    const nameTimer = setTimeout(() => setShowName(true), 100);
    const roleTimer = setTimeout(() => setShowRole(true), 200);

    // CURSOR EFFECT
    const cursor = document.querySelector(".neon-cursor");

    const handleMouseMove = (e) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearTimeout(nameTimer);
      clearTimeout(roleTimer);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* BACKGROUND */}
      <canvas id="particles"></canvas>
      <div className="neon-cursor"></div>

      {/* MAIN CONTENT */}
      <main className="content" id="home">
        {/* HERO */}
        <section className="hero">
          {/* PROFILE IMAGE (FROM public/) */}
          <img
          src="/hero.jpg"
          alt="Palapala Sasidhar Reddy"
          className="profile-img"
          />


          <h1 className={`fade-text ${showName ? "show" : ""}`}>
            {showName ? "Palapala Sasidhar Reddy" : "Hi Every One"}
          </h1>

          <p className={`fade-text sub ${showRole ? "show" : ""}`}>
            Web Developer | Blockchain Enthusiast
          </p>

          {/* SOCIAL ICONS */}
          <div className="social-icons">
            <a
              href="https://github.com/Sasidhar1119"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/sasidhareddy1219"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sasidharreddy1219@gmail.com&su=Portfolio%20Contact&body=Hello%20Sasidhar,"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEnvelope />
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section className="reveal" id="about">
          <h2>About Me</h2>
          <p>
            I am a Computer Science student at IIIT-V with a strong interest in
            Web Development, Blockchain, and Cyber Security. I enjoy building
            modern, user-friendly applications and working on real-world
            projects that solve practical problems. I am always eager to learn
            new technologies and explore innovative solutions.
          </p>
        </section>

        {/* EDUCATION */}
        <section className="reveal">
          <h2>Education</h2>
          <p>B.Tech in Computer Science & Engineering</p>
          <p>Indian Institute of Information Technology (IIIT), Vadodara</p>
          <p>Expected Graduation: 2026</p>
        </section>

        {/* CERTIFICATIONS */}
        <section className="reveal">
          <h2>Certifications</h2>
          <p>
            NVIDIA Deep Learning Institute – Fundamentals of Deep Learning
            (March 2024)
          </p>
          <p>
            Ethereum Blockchain Developer Bootcamp with Solidity (2025)
          </p>
        </section>

        {/* SKILLS */}
       <section className="skills-section left-section" id="skills">
  <h2>Technical Skills</h2>

  <div className="skills-grid">

    {/* Frontend */}
    <div className="skill-card">
      <h3>Frontend</h3>
      <div className="skill-tags">
        <span>React</span>
        <span>JavaScript</span>
        <span>Next.js</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>HTML</span>
        <span>CSS</span>
        <span>Bootstrap</span>
        <span>Flask</span>
      </div>
    </div>
   
    {/* Databases */}
    <div className="skill-card">
      <h3>Databases & Storage</h3>
      <div className="skill-tags">
        <span>MongoDB</span>
        <span>MySQL</span>
        <span>PostgreSQL</span>
        <span>AWS S3</span>
      </div>
    </div>

    {/* DevOps */}
    <div className="skill-card">
      <h3>Tools & Technologies</h3>
      <div className="skill-tags">
        <span>Docker</span>
        <span>GitHub</span>
        <span>AWS</span>
        <span>Vercel</span>
        <span>Linux</span>
        <span>Google Colab</span>
        <span>Jupyter Notebook</span>
        <span>LaTeX</span>
      </div>
    </div>
  </div>
</section>

<section className="reveal" id="projects">
  <h2>Projects</h2>

  <div className="projects">
    {/* Project 1 */}
    <a
      href="https://github.com/Sasidhar1119/Society-Management-System"
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
    >
      <div className="project-card">
        <h3>Society Management System</h3>
        <p>Full-stack web application for society operations.</p>
      </div>
    </a>

    {/* Project 2 */}
    <a
      href="https://github.com/Sasidhar1119/Expenses-Tracker"
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
    >
      <div className="project-card">
        <h3>Expense Tracker</h3>
        <p>Track expenses with charts and analytics.</p>
      </div>
    </a>

    {/* Project 3 */}
    <a
      href="https://github.com/Sasidhar1119/EMR"
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
    >
      <div className="project-card">
        <h3>EMR Blockchain</h3>
        <p>Secure medical records using blockchain.</p>
      </div>
    </a>
  </div>
</section>


        {/* CONTACT */}
        <ContactForm />
      </main>
    </>
  );
}

export default App;
