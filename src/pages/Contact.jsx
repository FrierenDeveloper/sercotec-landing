import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { services } from "../data/content";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    nombre: "", email: "", telefono: "", servicio: "", mensaje: ""
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const servicio = searchParams.get("servicio") || "";
    setForm((f) => ({ ...f, servicio }));
  }, [searchParams]);

  function validate() {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es obligatorio";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Email inválido";
    if (!form.servicio) e.servicio = "Selecciona un servicio";
    if (!form.mensaje.trim()) e.mensaje = "El mensaje es obligatorio";
    return e;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={styles.successBox} role="alert">
        <h2>✅ ¡Mensaje enviado!</h2>
        <p>Gracias <strong>{form.nombre}</strong>, nos comunicaremos contigo pronto.</p>
      </div>
    );
  }

  return (
    <main style={styles.main}>
      <h1 style={styles.heading}>Contáctanos</h1>
      <p style={styles.sub}>Completa el formulario y te responderemos a la brevedad.</p>

      <form onSubmit={handleSubmit} style={styles.form} noValidate>

        <label style={styles.label} htmlFor="nombre">Nombre completo *</label>
        <input
          id="nombre" name="nombre" type="text"
          value={form.nombre} onChange={handleChange}
          style={{ ...styles.input, borderColor: errors.nombre ? "red" : "#ccc" }}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
          aria-invalid={!!errors.nombre}
          autoComplete="name"
        />
        {errors.nombre && <span id="nombre-error" style={styles.error}>{errors.nombre}</span>}

        <label style={styles.label} htmlFor="email">Correo electrónico *</label>
        <input
          id="email" name="email" type="email"
          value={form.email} onChange={handleChange}
          style={{ ...styles.input, borderColor: errors.email ? "red" : "#ccc" }}
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={!!errors.email}
          autoComplete="email"
        />
        {errors.email && <span id="email-error" style={styles.error}>{errors.email}</span>}

        <label style={styles.label} htmlFor="telefono">Teléfono</label>
        <input
          id="telefono" name="telefono" type="tel"
          value={form.telefono} onChange={handleChange}
          style={styles.input}
          autoComplete="tel"
        />

        <label style={styles.label} htmlFor="servicio">Servicio de interés *</label>
        <select
          id="servicio" name="servicio"
          value={form.servicio} onChange={handleChange}
          style={{ ...styles.input, borderColor: errors.servicio ? "red" : "#ccc" }}
          aria-invalid={!!errors.servicio}
        >
          <option value="">-- Selecciona un servicio --</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
        </select>
        {errors.servicio && <span style={styles.error}>{errors.servicio}</span>}

        <label style={styles.label} htmlFor="mensaje">Mensaje *</label>
        <textarea
          id="mensaje" name="mensaje" rows={5}
          value={form.mensaje} onChange={handleChange}
          style={{ ...styles.input, resize: "vertical", borderColor: errors.mensaje ? "red" : "#ccc" }}
          aria-invalid={!!errors.mensaje}
        />
        {errors.mensaje && <span style={styles.error}>{errors.mensaje}</span>}

        <button type="submit" style={styles.button}>Enviar mensaje</button>
      </form>
    </main>
  );
}

const styles = {
  main: { maxWidth: "600px", margin: "0 auto", padding: "3rem 1.5rem" },
  heading: { color: "#1a3a5c", fontSize: "2rem" },
  sub: { color: "#666", marginBottom: "2rem" },
  form: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  label: { fontWeight: "bold", color: "#333", marginTop: "0.8rem", fontSize: "0.9rem" },
  input: {
    padding: "0.7rem", borderRadius: "6px", border: "1px solid #ccc",
    fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box"
  },
  error: { color: "red", fontSize: "0.8rem" },
  button: {
    backgroundColor: "#e8700a", color: "#fff", border: "none",
    padding: "0.9rem", borderRadius: "8px", fontSize: "1rem",
    fontWeight: "bold", cursor: "pointer", marginTop: "1.5rem"
  },
  successBox: { textAlign: "center", padding: "4rem 2rem", color: "#1a3a5c" }
};