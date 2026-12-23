# Pendientes

Decisión del 21-12-2026: en esta fase solo se rediseña y **la información del sitio no cambia**. Esta lista recoge los datos que conviene verificar antes de publicar, pero el sitio todavía no los marca.

## Antes de publicar

- **Los formularios todavía no envían nada.** Contacto y Vocaciones muestran «tu mensaje ha sido enviado», pero el sitio es estático y los datos se pierden. Ya era así antes del rediseño. Hay que conectarlos a un servicio de formularios o a un correo.
- **Fotos:** faltan las 5 fotos reales de las comunidades (ver «Fotos reales necesarias»). Hasta que se guarden en `assets/img/`, los visitantes ven un recuadro con el nombre del archivo en Presencia. Las otras 20 imágenes ya están: son de ambiente, generadas con IA.
- **Vista previa al compartir (Open Graph):** `og:image` necesita la dirección completa (`https://dominio/assets/img/hero-comunidad.jpg`). Cambiarla en las 7 páginas cuando se conozca el dominio.

## Datos por confirmar

| Dato | Dónde aparece | Motivo |
|---|---|---|
| Cuenta bancaria «BNB · Vicariato Agustino de Bolivia · N° 150-128945-01» | Contacto → Colabora | Es una cuenta para donaciones: hay que confirmarla con la administración antes de publicar |
| Teléfono de cada comunidad | `js/data.js`, `js/components.js` (menú y footer), Contacto | Desde el 23-12-2026 todo el sitio usa +591 63432620, por indicación de Jhair. Si alguna comunidad tiene número propio, cambiarlo en `js/data.js` |
| Correos `@agustinosbolivia.org` (vicariato, teologado, vocaciones, misiones, santacruz) | `js/data.js`, header/footer, Contacto | Confirmar que el dominio y los buzones existen |
| Horario de secretaría «L-V 08:30-12:30 / 14:30-18:00» | Contacto | Sin verificar |
| Misas de Tupuraya «Domingos 9:00 y 19:30» | Qué hacemos | Solo figura ahí, no en `data.js`; el teologado indica otro horario |
| Horarios de misas y encuentros de cada comunidad | `js/data.js` | Sin verificar |
| Redes sociales | Footer | Apuntan a `facebook.com`, `instagram.com` y `youtube.com` genéricos; faltan las URL reales |
| Fecha de llegada a los Yungas («década de 1930», «más de 90 años») | Quiénes somos, portada | Confirmar el año exacto si se quiere citar |
| Cita atribuida a Fray Antonio de la Calancha y otras citas de santos en `data.js` | Quiénes somos | Confirmar la fuente |
| Páginas de Privacidad, Términos y Brand Portal | Antes en el footer | No existían (enlaces `#`); se quitaron del footer |

## Fotos reales necesarias

Ver `docs/imagenes.md`, columna «Nota». Las que dicen **reemplazar por foto real** son:

- Comunidad y Colegio San Agustín (Cochabamba)
- Teologado Fray Antonio de la Calancha (Tupuraya)
- Convento San Nicolás de Tolentino (La Paz)
- Casa de Formación P. Tomás Van der Vloodt (La Paz)
- Misión de Chirca (Sud Yungas)
- Aula de innovación y ciencias (noticia 2)
- Aula del Colegio y biblioteca del Teologado (de momento, de ambiente)
