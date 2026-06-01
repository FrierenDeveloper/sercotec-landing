import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <span style={styles.brandText}>Centro de Negocios</span>
        <span style={styles.brandSub}>SERCOTEC Santiago</span>
      </div>

      <button
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menú"
      >
        ☰
      </button>

      <ul style={{ ...styles.menu, display: menuOpen ? "flex" : undefined }}
          className="nav-menu">
        <li><a href="#nosotros" style={styles.link} onClick={() => setMenuOpen(false)}>Nosotros</a></li>
        <li><a href="#servicios" style={styles.link} onClick={() => setMenuOpen(false)}>Servicios</a></li>
        <li><a href="#testimonios" style={styles.link} onClick={() => setMenuOpen(false)}>Testimonios</a></li>
        <li><a href="#faq" style={styles.link} onClick={() => setMenuOpen(false)}>FAQ</a></li>
        <li>
          <Link to="/contacto" style={styles.ctaLink} onClick={() => setMenuOpen(false)}>
            Contáctanos
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "1rem 2rem", backgroundColor: "#1a3a5c", position: "sticky",
    top: 0, zIndex: 100, flexWrap: "wrap"
  },
  brand: { display: "flex", flexDirection: "column" },
  brandText: { color: "#fff", fontWeight: "bold", fontSize: "1.1rem" },
  brandSub: { color: "#f0c040", fontSize: "0.75rem" },
  menu: {
    listStyle: "none", display: "flex", gap: "1.5rem",
    margin: 0, padding: 0, alignItems: "center", flexWrap: "wrap"
  },
  link: { color: "#fff", textDecoration: "none", fontSize: "0.95rem" },
  ctaLink: {
    color: "#fff", backgroundColor: "#e8700a", padding: "0.5rem 1.2rem",
    borderRadius: "6px", textDecoration: "none", fontWeight: "bold"
  },
  hamburger: {
    display: "none", background: "none", border: "none",
    color: "#fff", fontSize: "1.5rem", cursor: "pointer"
  }
};