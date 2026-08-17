import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from "react-icons/fi";
import profileImage from "../assets/profile.png";
import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <p className="hero-kicker">Hi, I'm</p>
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-intro">{profile.heroIntro}</p>

            <div className="hero-actions">
              <a
                href="#projects"
                className="btn btn-primary-custom d-inline-flex align-items-center gap-2"
              >
                View Projects <FiArrowRight />
              </a>
              <a href="#contact" className="btn btn-outline-custom">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="social-icon-link"
              >
                <FiGithub />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="social-icon-link"
              >
                <FiLinkedin />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="social-icon-link"
              >
                <FiMail />
              </a>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-photo-wrap">
              <div className="hero-photo-frame">
                <div className="hero-photo-backdrop d-none d-lg-block"></div>
                <img
                  src={profileImage}
                  alt={profile.name}
                  className="hero-photo"
                />
                <div className="hero-photo-tag">
                  <span className="status-dot"></span>
                  Open to opportunities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
