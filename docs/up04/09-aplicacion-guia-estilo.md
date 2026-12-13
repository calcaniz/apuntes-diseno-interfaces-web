---
title: Aplicación de la guía de estilo
---

# 8. Aplicación de la guía de estilo

Los recursos multimedia de FestWeb deben mantener una apariencia coherente con las decisiones tomadas en la UP01 y convertidas en CSS en la UP02.

No se trata de utilizar siempre los mismos recursos, sino de aplicar unos **criterios comunes** para que los recursos creados por diferentes personas parezcan parte de la misma web. Esos criterios se añaden a la guía de estilo como un apartado más.

## 8.1. Imágenes

### Proporciones fijas por tipo de imagen

Cada plantilla de FestWeb (UP01) usa siempre la misma proporción para el mismo tipo de imagen:

| Tipo de imagen { .table-full-container .table-cl-secundario .table-bg-principal } | Plantilla { .table-cl-secundario .table-bg-principal } | Proporción { .table-cl-secundario .table-bg-principal } | Exportación { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|---|
| Portada (*hero*) | Portada | `12 / 5` | `1920 × 800 px`, WebP |
| Tarjeta de evento | Portada y catálogo | `16 / 10` | `1200 × 750 px`, WebP |
| Galería del evento | Detalle | `3 / 2` | `1500 × 1000 px`, WebP |
| Logotipo e iconos | Todas | Cuadrada | SVG |

Si una fotografía no tiene la proporción correcta, se recorta antes de exportarla (apartado 3.6) en lugar de dejar que `object-fit` corte una parte importante, como la cara del artista.

### Tratamiento visual

- **Colores naturales y luminosos**, sin filtros llamativos ni blanco y negro mezclado con color.
- **Un mismo tratamiento para todas las fotos de un evento:** similar brillo, contraste y temperatura de color.
- **Sin texto dentro de las imágenes.** Los títulos, fechas y precios van en HTML: así se pueden leer con un lector de pantalla, traducir, buscar y adaptar al tamaño de la pantalla.
- **Si hay texto encima de una imagen** (por ejemplo, en la portada), se añade una capa de color, como el azul de texto `#213FC2` semitransparente, para que el texto blanco tenga contraste suficiente (WCAG AA).

### Iconos

- Todos con el mismo estilo: o todos de línea, o todos rellenos.
- El mismo grosor de línea y la misma rejilla, por ejemplo `24 × 24`.
- En el color de texto `#213FC2`, o con `fill="currentColor"` para que tomen el color del texto que los rodea.

## 8.2. Audio y vídeo

Los recursos audiovisuales deben respetar el tono de FestWeb: cercano, alegre y claro.

- **Rótulos y subtítulos:** con la tipografía de la web y los colores de la marca. Por ejemplo, el azul cian `#50C9E9`, color principal, en las franjas o fondos, y el azul `#213FC2` o el blanco en el texto, siempre con contraste suficiente.
- **Cabecera y cierre:** el logotipo de FestWeb al principio o al final, durante no más de 3 segundos.
- **Duración:** los vídeos promocionales, de menos de 60 segundos; las entrevistas, de menos de 5 minutos.
- **Volumen homogéneo:** todas las entrevistas normalizadas con el mismo ajuste (`-1 dB`) y revisadas a oído, para que la persona usuaria no tenga que subir y bajar el volumen al pasar de una a otra.
- **Formato horizontal** `16:9` para los vídeos que se muestran en la web.

## 8.3. Animaciones

Las animaciones deben tener una función clara (destacar un evento, mostrar una galería) y respetar las pautas del apartado 6.5:

- Duración de cada fotograma de **al menos 2 segundos** cuando muestran fotografías, para que dé tiempo a verlas.
- **Ningún destello** de más de 3 veces por segundo.
- **Botón de pausa** si se repiten o duran más de 5 segundos.
- Las mismas proporciones y tratamiento que las imágenes fijas.

!!! salto-pagina-pdf ""

## 8.4. Revisión de coherencia

Además de la comprobación técnica del apartado 7.4, antes de publicar un recurso revisa que:

- [ ] Encaja con la identidad visual de FestWeb: colores, tono y estilo.
- [ ] Usa la proporción que le corresponde según su tipo.
- [ ] Tiene el mismo tratamiento que el resto de recursos de su grupo.
- [ ] No contiene texto incrustado que debería estar en HTML.
- [ ] Los rótulos y subtítulos tienen contraste suficiente.
- [ ] Las animaciones no tienen destellos y se pueden pausar.

La guía de estilo permite que los recursos creados por diferentes personas formen parte de una misma interfaz sin perder coherencia.

---

## Resumen de la sesión 3

- Una animación a partir de imágenes fijas se construye con **fotogramas**, su **duración** y la **repetición**. Para la web, mejor **WebP animado** o vídeo que GIF.
- Se edita el **proyecto** u original y se publica el archivo **exportado**. Convertir no recupera calidad.
- Los recursos se nombran en **minúsculas con guiones** y se organizan por tipo; los originales no se publican.
- En HTML, `<picture>`, `srcset`, `<audio>` y `<video>` con varias `<source>` permiten que el navegador elija el formato y el tamaño adecuados.
- La guía de estilo fija **proporciones, tratamiento visual, iconos, rótulos y pautas de animación** comunes, y todos los recursos tienen su **alternativa accesible**.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. Una animación tiene 4 fotogramas de 1500 ms. ¿Cuánto dura cada repetición?"

    4 × 1500 ms = 6000 ms, es decir, **6 segundos** (apartado 6.1).

??? question "2. ¿Qué diferencia hay entre trabajar fotograma a fotograma y con interpolación?"

    Fotograma a fotograma, preparamos nosotros cada imagen. Con interpolación, solo preparamos algunos fotogramas clave y el programa calcula los intermedios (apartado 6.1).

??? question "3. ¿Por qué es mejor un WebP animado que un GIF para un banner con fotografías?"

    Porque el GIF está limitado a 256 colores y pesa más. El WebP animado mantiene los colores de las fotografías con mucho menos peso (apartado 6.2).

??? question "4. Un banner animado empieza solo y se repite sin parar. ¿Qué le falta para ser accesible?"

    Un control para pausarlo o detenerlo, porque empieza automáticamente y dura más de 5 segundos (apartado 6.5).

??? question "5. Corrige el nombre de este archivo: «Foto Portada Festival Música.JPG»."

    Por ejemplo, `festival-musica-portada.webp`: minúsculas, guiones, sin espacios ni tildes y con el formato adecuado para la web (apartado 7.3).

??? question "6. En este código, ¿qué imagen descargará un navegador que entiende WebP pero no AVIF?"

    ```html
    <picture>
      <source srcset="foto.avif" type="image/avif">
      <source srcset="foto.webp" type="image/webp">
      <img src="foto.jpg" alt="…">
    </picture>
    ```

    `foto.webp`: el navegador recorre las `<source>` en orden y usa la primera que sabe mostrar (apartado 7.5).

??? question "7. ¿Para qué sirven los atributos width y height de una imagen si después el CSS la hace adaptable?"

    Para que el navegador reserve el espacio con la proporción correcta antes de descargar la imagen y la página no salte al cargarse (apartado 7.5).

??? question "8. Te entregan una tarjeta de evento con el título y la fecha escritos dentro de la fotografía. ¿Qué problema tiene según la guía de estilo?"

    El texto incrustado no se puede leer con un lector de pantalla, ni traducir, ni buscar, ni adaptar al tamaño de la pantalla. El título y la fecha deben ir en HTML (apartado 8.1).

!!! salto-pagina-pdf ""