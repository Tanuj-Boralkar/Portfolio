import { education } from "../data/portfolioData";

function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <span className="section-eyebrow">Education</span>
        <h2 className="section-heading">Academic background</h2>

        <div className="row g-4 mt-1">
          {education.map((edu) => (
            <div className="col-md-6" key={edu.degree}>
              <div className="education-card">
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-institution">{edu.institution}</p>
                <p className="education-university">{edu.university}</p>
                <div className="education-footer">
                  <span className="education-duration">{edu.duration}</span>
                  <span className="education-grade">{edu.grade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
