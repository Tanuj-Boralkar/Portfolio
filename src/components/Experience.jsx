import { experience } from "../data/portfolioData";

function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <span className="section-eyebrow">Professional Experience</span>
        <h2 className="section-heading">Where I've worked</h2>
        <p className="section-sub">
          Hands-on full-stack work, from feature builds to deployment.
        </p>

        <div className="timeline">
          {experience.map((job) => (
            <div className="timeline-item" key={job.role + job.company}>
              <span className="timeline-dot"></span>
              <div className="timeline-card">
                <h3 className="timeline-role">{job.role}</h3>
                <div className="timeline-meta">
                  <span className="company">{job.company}</span>
                  <span>•</span>
                  <span>{job.duration}</span>
                </div>
                <ul className="timeline-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
