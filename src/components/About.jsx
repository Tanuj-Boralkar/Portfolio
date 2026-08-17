import profileImage from "../assets/profile.png";
import { about, profile } from "../data/portfolioData";

function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-4 text-center text-lg-start">
            <img
              src={profileImage}
              alt={`${profile.name} - developer portrait`}
              className="about-photo mx-auto mx-lg-0"
            />
          </div>

          <div className="col-lg-8">
            <span className="section-eyebrow">{about.heading}</span>
            <h2 className="section-heading">
              Building reliable products end to end
            </h2>
            <p className="section-sub mb-0" style={{ marginBottom: 0 }}>
              {about.paragraph}
            </p>

            <div className="about-tag-list">
              {about.highlights.map((item) => (
                <span className="about-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
