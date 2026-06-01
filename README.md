# Centro de Negocios Santiago — SERCOTEC

Landing page desarrollada con React + Vite para el Centro de Negocios Santiago de SERCOTEC.

## Integrantes del equipo
- Cristóbal Moreno

## Tecnologías
- React 18
- Vite
- React Router DOM

## Instalación

```bash
npm install
npm run dev
```

## Estructura del proyecto
src/
├── components/   # Componentes reutilizables
├── pages/        # Vistas principales
├── data/         # Datos estáticos
└── App.jsx       # Rutas principales
## Componentes principales

### ServiceCard
Tarjeta reutilizable con imagen, título, descripción y botón de contacto.
Al hacer clic en "Contáctanos" redirige al formulario con el servicio preseleccionado.

```jsx
<ServiceCard service={{ id, title, description, image }} />
```

### TestimonialsCarousel
Carrusel accesible con navegación por botones y puntos indicadores.

### FAQ
Acordeón de preguntas frecuentes con aria-expanded para accesibilidad.

## Formulario de contacto
Validación del lado del cliente: campos requeridos, formato de email y selección de servicio.

## Repositorio
https://github.com/FrierenDeveloper/sercotec-landing