import { useNavigate } from "react-router-dom";

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  function handleContact() {
    navigate(`/contacto?servicio=${encodeURIComponent(service.title)}`);
  }

  return (
    <article style={styles.card} role="article" aria-label={`Servicio: ${service.title}`}>
      <img
        src={service.image}
        alt={`Imagen de ${service.title}`}
        style={styles.image}
        loading="lazy"
      />
      <div style={styles.body}>
        <h3 style={styles.title}>{service.title}</h3>
        <p style={styles.description}>{service.description}</p>
        <button
          style={styles.button}
          onClick={handleContact}
          aria-label={`Contactar sobre ${service.title}`}
        >
          Contáctanos
        </button>
      </div>
    </article>
  );
}

const styles = {
  card: {
    backgroundColor: "#fff", borderRadius: "10px", overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "280px",
    display: "flex", flexDirection: "column", transition: "transform 0.2s"
  },
  image: { width: "100%", height: "160px", objectFit: "cover" },
  body: { padding: "1.2rem", display: "flex", flexDirection: "column", gap: "0.8rem" },
  title: { margin: 0, fontSize: "1.1rem", color: "#1a3a5c", fontWeight: "bold" },
  description: { margin: 0, fontSize: "0.9rem", color: "#555", lineHeight: 1.5 },
  button: {
    backgroundColor: "#e8700a", color: "#fff", border: "none",
    padding: "0.6rem 1rem", borderRadius: "6px", cursor: "pointer",
    fontWeight: "bold", fontSize: "0.9rem", marginTop: "auto"
  }
};