# Antracita Capital — sitio institucional

Sitio estático (HTML + CSS + JS, sin build). Despliega la carpeta tal cual en Netlify, Vercel, Cloudflare Pages, GitHub Pages o cualquier hosting estático.

Vista local: `python3 -m http.server` y abre http://localhost:8000

## Antes de publicar
- **Ticket y horizonte**: `MXN [X–Y] millones` y `[3–7] años` (sección Criterios; textos en `index.html` y en el diccionario `EN` de `script.js`).
- **Enlaces de Anzu**: `anzurentas.com` y `anzulabs.com` son supuestos; confirma las URLs en el footer.
- **Dominio**: canonical, hreflang y Open Graph apuntan a `https://antracitacapital.com/`.
- **Formulario**: sin backend, abre el correo del usuario (mailto). Para envío real, agrega `data-endpoint="https://formspree.io/f/XXXX"` a `<form id="form">`.
- **Aviso de privacidad**: texto de referencia; debe revisarlo un abogado.
- **Fotografía**: las tarjetas y el hero usan ilustraciones lineales como placeholder; reemplázalas por fotos B/N de arquitectura (`.card__img`).
- **Idiomas**: el español está en el HTML; el inglés en `script.js`. Se elige con `?lang=en`, preferencia guardada o idioma del navegador.
