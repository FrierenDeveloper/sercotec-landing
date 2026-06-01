import { useState } from "react";
import { testimonials } from "../data/content";

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  function prev() {
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  }

  function next() {
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  }

  const t = testimonials[current];

  return (
    <section id="testimonios" style={styles.section} aria-label="Testimonios de clientes">
      <h2 style={styles.heading}>Lo que dicen nuestros clientes</h2>
      <div style={styles.carousel}>
        <button onClick={prev} style={styles.arrow} aria-label="Testimonio anterior">‹</button>
        <div style={styles.card} role="region" aria-live="polite">
          <p style={styles.text}>"{t.text}"</p>
          <p style={styles.name}><strong>{t.name}</strong></p>
          <p style={styles.company}>{t.company}</p>
        </div>
        <button onClick={next} style={styles.arrow} aria-label="Siguiente testimonio">›</button>
      </div>
      <div style={styles.dots} role="tablist" aria-label="Indicadores de testimonio">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{ ...styles.dot, backgroundColor: i === current ? "#1a3a5c" : "#ccc" }}
            aria-label={`Ir al testimonio ${i + 1}`}
            role="tab"
            aria-selected={i === current}
          />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "4rem 2rem", backgroundColor: "#f4f8ff", textAlign: "center" },
  heading: { color: "#1a3a5c", fontSize: "1.8rem", marginBottom: "2rem" },
  carousel: { display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem" },
  arrow: {
    background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "50%",
    width: "40px", height: "40px", fontSize: "1.4rem", cursor: "pointer"
  },
  card: {
    backgroundColor: "#fff", borderRadius: "12px", padding: "2rem",
    maxWidth: "500px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  },
  text: { fontSize: "1rem", color: "#444", fontStyle: "italic", lineHeight: 1.6 },
  name: { color: "#1a3a5c", marginTop: "1rem" },
  company: { color: "#888", fontSize: "0.85rem" },
  dots: { display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem" },
  dot: { width: "10px", height: "10px", borderRadius: "50%", border: "none", cursor: "pointer" }
};