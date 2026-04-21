import ServiceCard from "./ServiceCard";
import styles from "./ServiceGrid.module.css";

export default function ServiceGrid({ services }) {
  return (
    <section className={styles.grid} aria-label="Services list">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </section>
  );
}
