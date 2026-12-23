# Imágenes del sitio

Todas van en `assets/img/`. Mientras un archivo no exista, el sitio muestra un marcador en `--rojo-tinte` con la proporción correcta y el nombre del archivo, así que el diseño no se rompe. Para que una imagen aparezca, basta con guardarla con el nombre exacto.

## Estado (23-12-2026)

20 de las 25 imágenes ya están en `assets/img/`. Se generaron con el generador de imágenes de Bing (modelo MAI-Image-2.6-Flash), en su versión gratuita, y se recortaron a su proporción. Los originales miden 1248×832 u 832×1248, por eso la portada y las cabeceras se exportaron a 1920 px de ancho y las verticales a 1000×1250.

Faltan las 5 fotos reales de comunidades: `comunidad-colegio-cochabamba.jpg`, `comunidad-teologado-tupuraya.jpg`, `comunidad-san-nicolas-la-paz.jpg`, `comunidad-casa-formacion-la-paz.jpg` y `comunidad-chirca-yungas.jpg`.

## Estilo común (añadir a cada prompt)

- **ES:** fotografía documental, luz natural cálida, colores sobrios con algún toque de rojo, ligero grano de película, sin texto, sin logos, sin rostros en primer plano muy definidos, sin manos deformes, contexto boliviano.
- **EN:** documentary photography, warm natural light, muted colours with a subtle touch of red, light film grain, no text, no logos, no clearly defined faces in the foreground, no deformed hands, Bolivian context.

**Regla:** las imágenes generadas son de ambiente. Ninguna debe presentarse como la foto real de un edificio concreto. Las marcadas como **reemplazar por foto real** necesitan una fotografía de la propia obra; mientras tanto, el prompt genera solo una escena genérica.

## Formatos

| Uso | Proporción | Tamaño de exportación |
|---|---|---|
| Hero de portada | 16:9 | 2400×1350 |
| Cabecera de página interna | 21:9 | 2400×1030 |
| Foto vertical editorial | 4:5 | 1200×1500 |
| Tarjeta / ficha / noticia | 3:2 | 1200×800 |

JPG calidad 75–80, sRGB, menos de 350 KB (hero menos de 600 KB).

## Lista

| Archivo | Dónde se usa | Proporción y tamaño | Texto `alt` | Prompt ES | Prompt EN | Nota |
|---|---|---|---|---|---|---|
| `hero-comunidad.jpg` | Portada, hero; imagen Open Graph | 16:9 · 2400×1350 | Frailes agustinos caminando por un claustro colonial al atardecer | Dos frailes con hábito agustiniano negro caminan de espaldas por un claustro colonial de arcos de piedra en La Paz, luz dorada del atardecer, una buganvilla roja en una columna | Two friars in black Augustinian habits walking away from camera through a colonial stone-arched cloister in La Paz, golden evening light, a red bougainvillea on a column | Ambiente |
| `quienes-somos-claustro.jpg` | Portada, «Quiénes somos» | 4:5 · 1200×1500 | Patio de un convento colonial con un fraile leyendo a media distancia | Patio interior de un convento colonial andino con fuente de piedra, un fraile con hábito negro leyendo sentado a media distancia, mañana tranquila | Inner courtyard of an Andean colonial convent with a stone fountain, a friar in a black habit reading, seated at mid distance, calm morning | Ambiente |
| `educacion-aula.jpg` | Portada (Educación); Qué hacemos (Colegio) | 4:5 · 1200×1500 | Aula escolar con luz de ventana y estudiantes de espaldas | Aula escolar boliviana con ventanales altos, estudiantes con uniforme vistos de espaldas, pizarra borrosa, mochila roja en un pupitre | Bolivian school classroom with tall windows, uniformed students seen from behind, blurred blackboard, a red backpack on a desk | Ambiente. Para el Colegio San Agustín, **reemplazar por foto real** |
| `formacion-biblioteca.jpg` | Portada (Formación); Qué hacemos (Teologado) | 3:2 · 1200×800 | Biblioteca antigua con libros y una mesa de estudio | Biblioteca de estudios teológicos con estanterías de madera, libros antiguos, mesa con un libro abierto y una lámpara, luz lateral de ventana | Theological study library with wooden shelves, old books, a table with an open book and a lamp, side window light | Ambiente. Para el Teologado, **reemplazar por foto real** |
| `parroquia-celebracion.jpg` | Portada (Parroquias); Qué hacemos (Pastoral, recortada a 21:9) | 3:2 · 1200×800 | Fieles reunidos en una celebración dentro de un templo colonial | Interior de un templo colonial boliviano durante una misa, fieles de espaldas en los bancos, retablo dorado tenue al fondo, velas | Interior of a Bolivian colonial church during Mass, faithful seen from behind in the pews, softly lit gilded altarpiece in the background, candles | Ambiente |
| `yungas-paisaje.jpg` | Portada (Misiones); Qué hacemos (Misiones) | 3:2 · 1200×800 | Laderas verdes de los Yungas con un camino de tierra y un pequeño poblado | Laderas tropicales de los Yungas de La Paz con cultivos en terrazas, neblina baja, camino de tierra hacia un pequeño poblado con iglesia blanca | Tropical slopes of the La Paz Yungas with terraced crops, low mist, a dirt road leading to a small village with a white church | Ambiente |
| `cabecera-quienes-somos.jpg` | Quiénes somos, cabecera | 21:9 · 2400×1030 | Arcos de un claustro colonial en sombra y luz | Galería de arcos de un claustro colonial en Bolivia, contraluz con sombras largas, puerta de madera roja entreabierta | Arched gallery of a colonial cloister in Bolivia, backlit with long shadows, a red wooden door ajar | Ambiente |
| `cabecera-presencia.jpg` | Presencia en Bolivia, cabecera | 21:9 · 2400×1030 | Vista panorámica de un valle andino con una ciudad al fondo | Vista panorámica del valle de Cochabamba al amanecer, ciudad lejana, cerros, neblina suave | Panoramic view of the Cochabamba valley at dawn, distant city, hills, soft haze | Ambiente |
| `cabecera-que-hacemos.jpg` | Qué hacemos, cabecera | 21:9 · 2400×1030 | Mesa de trabajo comunitario con cuadernos y libros | Mesa larga de madera en un salón parroquial con cuadernos, libros y tazas, personas a media distancia desenfocadas | Long wooden table in a parish hall with notebooks, books and cups, people at mid distance out of focus | Ambiente |
| `cabecera-vocaciones.jpg` | Vocaciones, cabecera | 21:9 · 2400×1030 | Frailes de espaldas en un pasillo luminoso | Tres frailes con hábito agustiniano negro caminando de espaldas por un pasillo largo con ventanas, luz de mañana | Three friars in black Augustinian habits walking away down a long corridor with windows, morning light | Ambiente |
| `cabecera-contacto.jpg` | Contacto, cabecera | 21:9 · 2400×1030 | Portón colonial de madera abierto hacia un patio | Portón colonial de madera tallada abierto hacia un patio soleado, calle empedrada de La Paz | Carved colonial wooden gate open onto a sunny courtyard, cobbled street in La Paz | Ambiente |
| `frailes-claustro.jpg` | Vocaciones, sección «¿Qué significa ser fraile?» | 4:5 · 1200×1500 | Fraile joven de espaldas mirando por una ventana | Fraile joven con hábito negro, de espaldas, mirando por una ventana de piedra hacia los cerros, luz suave | Young friar in a black habit seen from behind, looking out of a stone window towards the hills, soft light | Ambiente |
| `san-agustin-libro.jpg` | Quiénes somos, bloque San Agustín | 4:5 · 1200×1500 | Libro antiguo abierto junto a una vela | Primer plano de un libro antiguo abierto con letra latina, vela encendida, tela roja, fondo oscuro | Close-up of an open antique book with Latin script, lit candle, red cloth, dark background | Ambiente |
| `comunidad-colegio-cochabamba.jpg` | Presencia: Comunidad y Colegio San Agustín | 3:2 · 1200×800 | Comunidad y Colegio San Agustín, Cochabamba | Patio de colegio con jardines y edificios de ladrillo en Cochabamba, sin personas en primer plano | School courtyard with gardens and brick buildings in Cochabamba, no people in foreground | **Reemplazar por foto real** |
| `comunidad-teologado-tupuraya.jpg` | Presencia: Teologado Fray Antonio de la Calancha | 3:2 · 1200×800 | Teologado Fray Antonio de la Calancha, Cochabamba | Casa de formación sencilla con jardín y capilla, zona residencial arbolada de Cochabamba | Simple formation house with a garden and chapel, leafy residential area of Cochabamba | **Reemplazar por foto real** |
| `comunidad-san-nicolas-la-paz.jpg` | Presencia: Convento San Nicolás de Tolentino | 3:2 · 1200×800 | Convento San Nicolás de Tolentino, La Paz | Calle céntrica de La Paz con fachada colonial de piedra y campanario, cerros al fondo | Central La Paz street with a colonial stone façade and bell tower, mountains behind | **Reemplazar por foto real** |
| `comunidad-casa-formacion-la-paz.jpg` | Presencia: Casa de Formación P. Tomás Van der Vloodt | 3:2 · 1200×800 | Casa de Formación P. Tomás Van der Vloodt, La Paz | Casa de ladrillo con jardín en la zona sur de La Paz, montañas al fondo | Brick house with a garden in the southern zone of La Paz, mountains behind | **Reemplazar por foto real** |
| `comunidad-chirca-yungas.jpg` | Presencia: Misión de Chirca y Sud Yungas | 3:2 · 1200×800 | Misión de Chirca, Sud Yungas | Pequeña iglesia blanca en una ladera de los Yungas rodeada de vegetación, nubes bajas | Small white church on a Yungas hillside surrounded by vegetation, low clouds | **Reemplazar por foto real** |
| `comunidad-santa-cruz.jpg` | Presencia: Pastoral Agustiniana del Oriente | 3:2 · 1200×800 | Jóvenes reunidos en un patio en Santa Cruz de la Sierra | Grupo de jóvenes sentados en círculo en un patio con árboles tropicales en Santa Cruz, atardecer, vistos a media distancia | Group of young people sitting in a circle in a courtyard with tropical trees in Santa Cruz, sunset, seen at mid distance | Ambiente |
| `noticia-90-anios.jpg` | Noticia 1 | 3:2 · 1200×800 | Celebración eucarística de acción de gracias | Altar preparado para una misa solemne, mantel blanco, flores rojas, velas, templo colonial | Altar prepared for a solemn Mass, white cloth, red flowers, candles, colonial church | Ambiente |
| `noticia-aula-ciencias.jpg` | Noticia 2 | 3:2 · 1200×800 | Laboratorio escolar de ciencias | Laboratorio escolar con microscopios y kits de robótica sobre mesas, estudiantes de espaldas | School lab with microscopes and robotics kits on tables, students seen from behind | Ambiente. **Reemplazar por foto real** del aula |
| `noticia-jornada-vocacional.jpg` | Noticia 3 | 3:2 · 1200×800 | Jóvenes en un encuentro de reflexión | Jóvenes sentados en una capilla sencilla en silencio, de espaldas, luz de ventana | Young people sitting silently in a simple chapel, seen from behind, window light | Ambiente |
| `noticia-yungas-apoyo.jpg` | Noticia 4 | 3:2 · 1200×800 | Entrega de material escolar en una comunidad rural | Cajas con cuadernos y útiles escolares sobre una mesa en una escuela rural de los Yungas | Boxes of notebooks and school supplies on a table at a rural Yungas school | Ambiente |
| `noticia-conferencias-interioridad.jpg` | Noticia 5 | 3:2 · 1200×800 | Sala de conferencias con público | Sala de conferencias pequeña con público de espaldas y un atril de madera al fondo | Small lecture hall with audience seen from behind and a wooden lectern at the back | Ambiente |
| `noticia-campamento-juvenil.jpg` | Noticia 6 | 3:2 · 1200×800 | Campamento juvenil al aire libre | Carpas en un prado en los valles de Cochabamba al atardecer, jóvenes a lo lejos | Tents in a meadow in the Cochabamba valleys at sunset, young people in the distance | Ambiente |
