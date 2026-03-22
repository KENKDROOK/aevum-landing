import FadeIn from "./FadeIn";
import { SERVICES } from "../data/siteData";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <FadeIn>
        <p className="section-label">Our Services</p>
        <h2 className={styles.heading}>
          What we<br /><em>do best.</em>
        </h2>
      </FadeIn>

      <div className={styles.list}>
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.08}>
            <div className={styles.card}>
              <span className={styles.number}>{service.number}</span>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
              </div>
              <span className={styles.arrow}>→</span>
            </div>
          </FadeIn>
        ))}
        <div className={styles.bottomBorder} />
      </div>
    </section>
  );
}
