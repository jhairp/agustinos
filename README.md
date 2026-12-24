# Agustinos Bolivia — sitio web del Vicariato de Bolivia (O.S.A.)

Sitio estático en HTML, CSS y JavaScript, sin frameworks ni compilación. Para verlo, abre `index.html` con doble clic o usa un servidor local (por ejemplo, Live Server de Visual Studio Code).

## Estructura

```
index.html                 Portada
pages/
  quienes-somos.html       Carisma, historia, organización, santos y Fray Antonio de la Calancha
  san-agustin.html         Vida y obras de San Agustín
  biblioteca.html          Estante con las 105 obras de San Agustín
  presencia.html           Estructura del Vicariato, mapa y comunidades por departamento
  que-hacemos.html         Colegios, Santa Rita, Teologado, parroquias y misiones
  ser-agustino.html        Vocaciones: itinerario, preguntas frecuentes y formulario
  noticias.html            Noticias con filtros y búsqueda
  contacto.html            Formulario, sede central y cómo colaborar
css/
  variables.css            Colores, fuentes, tamaños y espacios
  layout.css               Base, header, menú móvil, encabezado de página y footer
  components.css           Botones, fotos, formularios, preguntas, modales y buscador
  pages.css                Composiciones propias de cada página
  biblioteca.css           Estante, libro en 3D y lector de la Biblioteca
js/
  obras.js                 Catálogo de la Biblioteca: títulos, fechas, presentaciones y enlaces
  biblioteca.js            Animación del libro, búsqueda y lector
  data.js                  Comunidades, noticias, santos, citas y preguntas frecuentes
  components.js            Íconos, header, footer, modales y mapa
  main.js                  Comportamiento común y de cada página
assets/img/                Logo y fotos
assets/video/              Video de portada (dos tamaños, sin sonido)
docs/                      Plan del rediseño, lista de imágenes y pendientes
tools/                     check.mjs (enlaces y reglas) y shot.mjs (capturas con Edge)
```

## Tareas frecuentes

- **Cambiar o añadir una noticia, comunidad o santo:** edita `js/data.js`. La primera noticia de la lista es la destacada.
- **Añadir una foto:** guárdala en `assets/img/` con el nombre exacto de `docs/imagenes.md`. Aparece sola y sustituye al recuadro.
- **Cambiar colores o fuentes:** edita `css/variables.css`.
- **Comprobar enlaces y reglas de estilo:** `node tools/check.mjs`.

Antes de publicar, revisa `docs/pendientes.md`.
