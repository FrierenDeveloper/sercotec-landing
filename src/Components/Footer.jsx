export default function Footer() {
  return (
    <footer style={styles.footer} role="contentinfo">
      <div style={styles.grid}>
        <div>
          <h3 style={styles.title}>Centro de Negocios Santiago</h3>
          <p style={styles.text}>SERCOTEC</p>
        </div>
        <div>
          <h4 style={styles.subtitle}>Contacto</h4>
          <p style={styles.text}>📍 Manuel Rodríguez Sur 749, Santiago</p>
          <p style={styles.text}>Metro Toesca</p>
          <p style={styles.text}>
            ✉️ <a href="mailto:centro.santiago@centrossercotec.cl" style={styles.link}>
              centro.santiago@centrossercotec.cl
            </a>
          </p>
        </div>
        <div>
          <h4 style={styles.subtitle}>Horario</h4>
          <p style={styles.text}>Lunes a Viernes</p>
          <p style={styles.text}>9:00 - 18:00 hrs</p>
        </div>
      </div>
      <p style={styles.copy}>© 2025 SERCOTEC — Centro de Negocios Santiago</p>
    </footer>
  );
}

const styles = {
  footer: { backgroundColor: "#1a3a5c", color: "#fff", padding: "3rem 2rem 1rem" },
  grid: { display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "space-between", marginBottom: "2rem" },
  title: { margin: "0 0 0.5rem", fontSize: "1.1rem" },
  subtitle: { margin: "0 0 0.5rem", color: "#f0c040" },
  text: { margin: "0.3rem 0", fontSize: "0.85rem", color: "#ccc" },
  link: { color: "#f0c040" },
  copy: { textAlign: "center", fontSize: "0.8rem", color: "#aaa", borderTop: "1px solid #2d5a8a", paddingTop: "1rem" }
};