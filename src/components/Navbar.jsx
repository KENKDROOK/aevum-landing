import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/siteData";
import styles from "./Navbar.module.css";
import Happy from "./Happy";

export default function Navbar({ onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>
        Aevum<span className={styles.logoAccent}>.</span>
      </div>

      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <span
            key={link}
            className={styles.navLink}
            onClick={() => onScrollTo(link.toLowerCase())}
          >
            {link}
          </span>
        ))}
        <button
          className="btn-primary"
          style={{ padding: "10px 24px" }}
          onClick={() => onScrollTo("contacts")}
        >
          Get Started
        </button>
        <Happy name="John"></Happy>
      </div>
    </nav>
  );
}
