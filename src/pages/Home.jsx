import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import FAQ from "../components/FAQ";
import { services } from "../data/content";

export default function Home() {
  const [apiServices, setApiServices] = useState(services);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((r) => r.json())
      .then(() => {
        setApiServices(services);
      })
      .catch(() => setApiServices(services));
  }, []);

  return (
    <main>
      {/* HERO */}
      <section style={styles.hero} aria-label="Bienvenida">
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Centro de Negocios Santiago</h1>
          <p style={styles.heroSub}>
            Apoyamos el crecimiento de micro, pequeñas y medianas empresas con
            asesorías, capacitación y acompañamiento especializado.
          </p>
          <a href="#servicios" style={styles.heroCta}>Ver nuestros servicios</a>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" style={styles.section} aria-label="Sobre nosotros">
        <h2 style={styles.sectionTitle}>¿Quiénes somos?</h2>
        <p style={styles.sectionText}>
          El <strong>Centro de Negocios Santiago de SERCOTEC</strong> es una institución
          dedicada a ofrecer servicios integrales de apoyo y acompañamiento a las micro,
          pequeñas y medianas empresas. Nuestro objetivo es garantizar el correcto
          funcionamiento, sostenibilidad y eficiencia de los negocios de nuestros clientes,
          con un enfoque especializado en gestión, innovación y fortalecimiento de capacidades.
        </p>
        <div style={styles.statsRow}>
          {[["+5.000", "Empresas atendidas"], ["15+", "Años de experiencia"], ["98%", "Satisfacción"]].map(([n, l]) => (
            <div key={l} style={styles.stat}>
              <span style={styles.statNum}>{n}</span>
              <span style={styles.statLabel}>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" style={styles.sectionGray} aria-label="Servicios">
        <h2 style={styles.sectionTitle}>Nuestros Servicios</h2>
        <div style={styles.cardsGrid}>
          {apiServices.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <TestimonialsCarousel />

      {/* FAQ */}
      <FAQ />
    </main>
  );
}

const styles = {
  hero: {
    background: "linear-gradient(135deg, #1a3a5c 0%, #2d6a9f 100%)",
    padding: "5rem 2rem", textAlign: "center"
  },
  heroContent: { maxWidth: "700px", margin: "0 auto" },
  heroTitle: { color: "#fff", fontSize: "2.5rem", margin: "0 0 1rem" },
  heroSub: { color: "#d0e8ff", fontSize: "1.1rem", lineHeight: 1.6, marginBottom: "2rem" },
  heroCta: {
    backgroundColor: "#e8700a", color: "#fff", padding: "0.9rem 2rem",
    borderRadius: "8px", textDecoration: "none", fontWeight: "bold", fontSize: "1rem"
  },
  section: { padding: "4rem 2rem", maxWidth: "900px", margin: "0 auto", textAlign: "center" },
  sectionGray: { padding: "4rem 2rem", backgroundColor: "#f5f5f5", textAlign: "center" },
  sectionTitle: { color: "#1a3a5c", fontSize: "1.9rem", marginBottom: "1.5rem" },
  sectionText: { color: "#555", lineHeight: 1.8, fontSize: "1rem", maxWidth: "700px", margin: "0 auto 2rem" },
  statsRow: { display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" },
  stat: { display: "flex", flexDirection: "column", alignItems: "center" },
  statNum: { fontSize: "2rem", fontWeight: "bold", color: "#e8700a" },
  statLabel: { fontSize: "0.85rem", color: "#666" },
  cardsGrid: { display: "flex", flexWrap: "wrap", gap: "1.5rem", justifyContent: "center" }
};