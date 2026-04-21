import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service }) {
  const { title, description, icon, tag } = service;

  return (
    <article className={styles.card} aria-label={`Service: ${title}`}>
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">{icon}</span>
        <span className={styles.tag}>{tag}</span>
      </div>

      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>

      <a
        href="#"
        className={styles.cta}
        aria-label={`Learn more about ${title}`}
      >
        Learn More
        <svg
          className={styles.arrow}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      {/* Decorative glow on hover — pure CSS */}
      <div className={styles.glow} aria-hidden="true" />
    </article>
  );
}
