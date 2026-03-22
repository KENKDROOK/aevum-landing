import styles from "./Hero.module.css";

export default function Hero({ onScrollTo }) {
  return (
    <section className={styles.hero}>
      {/* Decorative background elements */}
      <div className={styles.orb} />
      <div className={styles.line} />

      <div className={styles.content}>
        <p className={`section-label ${styles.label}`}>
          Business Consulting &amp; Strategy
        </p>

        <h1 className={styles.title}>
          <span className={styles.heroLine}>
            <span className={styles.heroWord} style={{ animationDelay: "0.2s" }}>We build</span>
          </span>{" "}
          <span className={styles.heroLine}>
            <em className={styles.heroWord} style={{ animationDelay: "0.35s" }}>businesses</em>
          </span>{" "}
          <span className={styles.heroLine}>
            <span className={styles.heroWord} style={{ animationDelay: "0.5s" }}>that endure.</span>
          </span>
        </h1>

        <div className={styles.ctas} style={{ animationDelay: "0.65s" }}>
          <button className="btn-primary" onClick={() => onScrollTo("contacts")}>
            Start a Project
          </button>
          <button className="btn-outline" onClick={() => onScrollTo("about")}>
            Learn More
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} style={{ animationDelay: "0.9s" }}>
        <div className={styles.scrollLine} />
        Scroll to explore
      </div>
    </section>
  );
}
