import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { profile, navLinks } from "../data/portfolioData";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setExpanded(false);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top site-navbar ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <div className="container">
        <a className="navbar-brand brand-mark" href="#home">
          Tanuj Boralkar<span className="brand-dot">.</span>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className="nav-link nav-link-custom"
                  href={link.href}
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={profile.resumeUrl}
            download
            className="btn btn-resume d-inline-flex align-items-center gap-2 mt-3 mt-lg-0"
          >
            <FiDownload />
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
