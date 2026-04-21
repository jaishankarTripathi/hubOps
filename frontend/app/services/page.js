import { fetchServices } from "../../lib/api";
import Navbar from "../../components/Navbar";
import ServiceGrid from "../../components/ServiceGrid";
import styles from "./page.module.css";

// ── SEO Metadata (Next.js 14 App Router) ─────────────────────────────────────
export const metadata = {
  title: "Our Services",
  description:
    "Explore HubOps' full suite of B2B digital and branding services — from brand strategy and web development to content, analytics, and UX consulting.",
  openGraph: {
    title: "Our Services | HubOps",
    description:
      "Explore HubOps' full suite of B2B digital and branding services.",
    url: "/services",
  },
  alternates: {
    canonical: "/services",
  },
};

// SSR — data is fetched on every request so the page is always up to date.
// Switch cache: "force-cache" + next: { revalidate: 60 } in lib/api.js
// to switch to ISR if the service list is relatively static.
export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let services = [];
  let error = null;

  try {
    services = await fetchServices();
  } catch (err) {
    error = err.message || "Something went wrong";
  }

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>What we do</span>
            <h1 className={styles.heading}>
              Services built for <br />
              <em className={styles.highlight}>B2B growth</em>
            </h1>
            <p className={styles.subheading}>
              From positioning to production — we handle the full stack of
              digital and branding work so your team can focus on closing.
            </p>
          </div>

          {/* Decorative orbs */}
          <div className={styles.orb1} aria-hidden="true" />
          <div className={styles.orb2} aria-hidden="true" />
        </section>

        {/* ── Content ── */}
        <section className={styles.content}>
          <div className={styles.container}>
            {error ? (
              <div className={styles.error} role="alert">
                <span className={styles.errorIcon}>⚠️</span>
                <p className={styles.errorTitle}>Failed to load services</p>
                <p className={styles.errorMessage}>{error}</p>
                <p className={styles.errorHint}>
                  Make sure the backend is running on{" "}
                  <code>{process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}</code>
                </p>
              </div>
            ) : services.length === 0 ? (
              <p className={styles.empty}>No services found.</p>
            ) : (
              <ServiceGrid services={services} />
            )}
          </div>
        </section>

        {/* ── Footer CTA ── */}
        <section className={styles.footerCta}>
          <div className={styles.container}>
            <div className={styles.ctaBox}>
              <h2 className={styles.ctaHeading}>Ready to grow?</h2>
              <p className={styles.ctaText}>
                Tell us about your goals and we'll map the right services to your
                roadmap.
              </p>
              <a href="#" className={styles.ctaButton}>
                Book a free discovery call
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
