import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-eyebrow">Featured Projects</span>
        <h2 className="section-heading">A few things I've built</h2>
        <p className="section-sub">
          Selected full-stack and web projects covering both MERN and PHP/MySQL stacks.
        </p>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.title}>
              <div className="project-card">
                <h3 className="project-title">{project.title}</h3>

                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span className="tech-badge" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="project-desc">{project.description}</p>

                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn primary"
                  >
                    <FiGithub /> GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
