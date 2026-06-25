import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your email service (EmailJS, Formspree, etc.)
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact-container">
        <div className="contact-info">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's Work<br />Together</h2>
          <p className="section-subtitle">
            Open to internships, collaborations, and exciting projects. Feel free to reach out!
          </p>

          <div className="contact-items">
            <div className="contact-item">
              <div className="ci-icon">📧</div>
              <div>
                <p className="ci-label">Email</p>
                {/* Replace with your actual email */}
                <a href="mailto:jeniltailor@email.com" className="ci-value">jeniltailor@email.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci-icon">🎓</div>
              <div>
                <p className="ci-label">University</p>
                <p className="ci-value">Uka Tarsadia University</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="ci-icon">📍</div>
              <div>
                <p className="ci-label">Location</p>
                <p className="ci-value">Gujarat, India</p>
              </div>
            </div>
          </div>

          <div className="social-links">
            {/* Replace href with your actual profiles */}
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-btn">
              <span>🐙</span> GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="social-btn">
              <span>💼</span> LinkedIn
            </a>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="sent-msg">
              <span className="sent-icon">🎉</span>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out, Jenil will get back to you soon.</p>
              <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Send a Message</h3>

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hi Jenil, I'd love to collaborate on..."
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className="btn-primary submit-btn">
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
