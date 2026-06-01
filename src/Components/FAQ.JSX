import { useState } from "react";
import { faqs } from "../data/content";

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="faq" style={styles.section}>
      <h2 style={styles.heading}>Preguntas Frecuentes</h2>
      <div style={styles.list}>
        {faqs.map((faq) => (
          <div key={faq.id} style={styles.item}>
            <button
              style={styles.question}
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              aria-expanded={openId === faq.id}
            >
              {faq.question}
              <span>{openId === faq.id ? "▲" : "▼"}</span>
            </button>
            {openId === faq.id && (
              <p style={styles.answer}>{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "4rem 2rem", maxWidth: "800px", margin: "0 auto" },
  heading: { color: "#1a3a5c", fontSize: "1.8rem", marginBottom: "2rem", textAlign: "center" },
  list: { display: "flex", flexDirection: "column", gap: "1rem" },
  item: { border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" },
  question: {
    width: "100%", padding: "1rem", background: "#f9f9f9", border: "none",
    textAlign: "left", cursor: "pointer", fontWeight: "bold", color: "#1a3a5c",
    display: "flex", justifyContent: "space-between", fontSize: "0.95rem"
  },
  answer: { padding: "1rem", margin: 0, color: "#555", lineHeight: 1.6, backgroundColor: "#fff" }
};