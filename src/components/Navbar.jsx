function Navbar() {
  return (
    <header className="navbar">
      {/* LEFT LOGO */}
      <div className="nav-logo">PSR</div>

      {/* CENTER LINKS */}
      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* RIGHT ACTIONS */}
      <div className="nav-actions">
        <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="resume-btn"
>
  Resume
</a>

      </div>
    </header>
  );
}

export default Navbar;
