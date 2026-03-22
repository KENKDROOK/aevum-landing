import FadeIn from "./FadeIn";
import { STATS } from "../data/siteData";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <FadeIn>
        <p className="section-label" style={{ color: "var(--color-accent)" }}>About Us</p>
      </FadeIn>

      <div className={styles.grid}>
        <FadeIn delay={0.1}>
          <h2 className={styles.heading}>
            A studio for<br /><em>ambitious</em> brands.
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className={styles.body}>
            Aevum is a strategic consultancy founded on the belief that great businesses
            are built with patience, precision, and purpose. We partner with founders and
            executives to solve complex challenges across strategy, design, and technology.
          </p>
          <p className={styles.body}>
            Our multidisciplinary team brings together expertise from Fortune 500 boardrooms,
            venture-backed startups, and globally recognized design studios — giving every
            engagement the depth it deserves.
          </p>
        </FadeIn>
      </div>

      {/* Stats row */}
      <div className={styles.statsGrid}>
        {STATS.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 0.1}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
