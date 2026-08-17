import { useState } from "react";
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { contact, profile } from "../data/portfolioData";

const initialForm = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) next.message = "Please enter a message.";
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-heading">{contact.heading}</h2>
            <p className="section-sub">{contact.text}</p>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <FiMail />
              </span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-icon">
                <FiMapPin />
              </span>
              <span>{profile.location}</span>
            </div>

            <div className="hero-actions mt-4">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-custom d-inline-flex align-items-center gap-2"
              >
                <FiLinkedin /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-custom d-inline-flex align-items-center gap-2"
              >
                <FiGithub /> GitHub
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="contact-form-card">
              {submitted && (
                <div className="form-success-msg">
                  Thanks for reaching out — your message looks good. (This form is
                  currently front-end only; no message was sent.)
                </div>
              )}

              <form noValidate onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label-custom">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-control form-control-custom ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label-custom">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-control form-control-custom ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label-custom">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control form-control-custom ${
                      errors.message ? "is-invalid" : ""
                    }`}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a bit about the opportunity..."
                  ></textarea>
                  {errors.message && (
                    <div className="invalid-feedback">{errors.message}</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary-custom d-inline-flex align-items-center gap-2"
                >
                  Send Message <FiSend />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
