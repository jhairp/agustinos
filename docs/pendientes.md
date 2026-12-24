# Pendientes

Decisión del 21-12-2026: en esta fase solo se rediseña y **la información del sitio no cambia**. Esta lista recoge los datos que conviene verificar antes de publicar, pero el sitio todavía no los marca.

## Antes de publicar

- **Los formularios todavía no envían nada.** Contacto y Vocaciones muestran «tu mensaje ha sido enviado», pero el sitio es estático y los datos se pierden. Ya era así antes del rediseño. Hay que conectarlos a un servicio de formularios o a un correo.
- **Fotos:** faltan las 5 fotos reales de las comunidades (ver «Fotos reales necesarias»). Hasta que se guarden en `assets/img/`, los visitantes ven un recuadro con el nombre del archivo en Presencia. El resto de las imágenes ya está: son de ambiente, generadas con IA.
- **Vista previa al compartir (Open Graph):** usa `https://agustinos.vercel.app`. Si el sitio cambia de dominio, actualizar `og:url` y `og:image` en las 9 páginas.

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
| San Nicolás de Tolentino: ¿Cochabamba o La Paz? | Presencia, Contacto y footer lo sitúan en La Paz (Mercado y Ayacucho) | Qué hacemos ya lo sitúa en Cochabamba (Tupuraya), por indicación de Jhair. Confirmar qué casa es la sede de La Paz |
| Dirección del Colegio San Agustín | `js/data.js` | El sitio dice Av. Ramón Rivero y Pantaleón Dalence; la información pública del colegio, Av. América Este 1359 |
| Permiso para enlazar cada obra en augustinus.it | Biblioteca | Sus normas solo permiten enlazar la página de inicio; los enlaces directos se activaron a pedido de Jhair. Conviene escribir a agustinos@augustinus.it. Para volver a la página de inicio: `DIRECT_LINKS = false` en `js/obras.js` |
| Permiso de uso del video de portada | Portada | Es de augustinian.org; conviene avisarles o pedir su autorización |
| Kínder Santa Rita | Qué hacemos | No hay información pública: faltan dirección, horarios, edades y teléfono |
| Dirección y datos de los cinco templos de la parroquia Santísima Trinidad | Qué hacemos | Los nombres vienen de la página de la OALA; confirmar con la parroquia |
| Apellido del constructor de Curahuara de Carangas | Quiénes somos, historia | Aparece como «Vitazol» y como «Vitasol» según la fuente |
| Año de la «Corónica moralizada» | Quiénes somos, Calancha | Las fuentes dan 1631 o 1638; el sitio dice «década de 1630» |
| Páginas de Privacidad, Términos y Brand Portal | Antes en el footer | No existían (enlaces `#`); se quitaron del footer |

## Fotos reales necesarias

Ver `docs/imagenes.md`, columna «Nota». Las que dicen **reemplazar por foto real** son:

- Comunidad y Colegio San Agustín (Cochabamba)
- Teologado Fray Antonio de la Calancha (Tupuraya)
- Convento San Nicolás de Tolentino (La Paz)
- Casa de Formación P. Tomás Van der Vloodt (La Paz)
- Misión de Chirca (Sud Yungas)
- Los cinco templos de la parroquia Santísima Trinidad (La Paz)
- Colegio Suizo Alemán, Kínder Santa Rita y CEA Santa Rita
- Aula de innovación y ciencias (noticia 2)
- Aula del Colegio y biblioteca del Teologado (de momento, de ambiente)
