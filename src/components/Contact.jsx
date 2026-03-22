import { useState } from "react";
import FadeIn from "./FadeIn";
import { CONTACT_INFO } from "../data/siteData";
import styles from "./Contact.module.css";


export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacts" className={styles.contact}>
      <FadeIn>
        <p className="section-label">Contact</p>
      </FadeIn>

      <div className={styles.grid}>
        {/* Left column – info */}
        <FadeIn delay={0.1}>
          <h2 className={styles.heading}>
            Let's create<br /><em>something great.</em>
          </h2>
          <p className={styles.subtext}>
            Whether you're launching a new venture or evolving an established brand,
            we'd love to hear your vision.
          </p>

          <div className={styles.infoList}>
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className={styles.infoRow}>
                <span className={styles.infoLabel}>{item.label}</span>
                <span className={styles.infoValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Right column – form */}
        <FadeIn delay={0.2}>
          {submitted ? (
            <div className={styles.successState}>
              <span className={styles.checkmark}>✓</span>
              <h3 className={styles.successTitle}>Message sent.</h3>
              <p className={styles.successBody}>We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <input
                  className={styles.input}
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <input
                  className={styles.input}
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <textarea
                  className={styles.input}
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  style={{ resize: "none" }}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
