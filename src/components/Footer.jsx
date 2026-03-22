import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        Aevum<span className={styles.accent}>.</span>
      </div>
      <p className={styles.copy}>© 2026 Aevum. All rights reserved.</p>
    </footer>
  );
}
