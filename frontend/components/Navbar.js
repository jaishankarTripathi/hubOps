import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          Hub<span className={styles.accent}>Ops</span>
        </a>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href="/services" className={styles.link}>Services</a>
          <a href="#" className={styles.link}>Work</a>
          <a href="#" className={styles.link}>About</a>
          <a href="#" className={styles.cta}>Let's Talk</a>
        </nav>
      </div>
    </header>
  );
}
