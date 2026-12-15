---
title: Preparación de imágenes
---

# 3. Preparación de imágenes

Las imágenes son uno de los recursos más utilizados en una web. Antes de incorporarlas debemos adaptar sus dimensiones, formato y peso a la función que desempeñarán.

## 3.1. Mapa de bits y gráficos vectoriales

Las imágenes de **mapa de bits** están formadas por una rejilla de píxeles. Al ampliarlas más allá de su tamaño real pierden calidad porque los píxeles se hacen visibles.

Ejemplos: fotografías, capturas de pantalla e ilustraciones rasterizadas.

Los **gráficos vectoriales** se construyen mediante puntos, líneas y formas descritas matemáticamente. El navegador los vuelve a dibujar a cualquier tamaño, por eso pueden ampliarse sin perder nitidez.

Ejemplos: logotipos, iconos e ilustraciones sencillas.

![Comparación entre un círculo en mapa de bits ampliado, en el que se ven los píxeles, y el mismo círculo vectorial, que sigue nítido](../assets/up04/mapa-bits-vector.svg){ .imagen-contenido }

## 3.2. Formatos habituales

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Compresión { .table-cl-secundario .table-bg-principal } | Transparencia { .table-cl-secundario .table-bg-principal } | Uso recomendado { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|---|
| **JPEG** | Con pérdida | No | Fotografías. |
| **PNG** | Sin pérdida | Sí | Capturas, gráficos con texto e imágenes con transparencia. Pesa mucho en fotografías. |
| **WebP** | Con o sin pérdida | Sí | Fotografías y gráficos web. Más ligero que JPEG y PNG. |
| **AVIF** | Con o sin pérdida | Sí | Fotografías web. Comprime todavía más que WebP. |
| **SVG** | Vectorial | Sí | Logotipos e iconos. |
| **GIF** | Sin pérdida, máximo 256 colores | Solo total | Animaciones muy sencillas. Hoy existen opciones mejores. |

WebP y AVIF son compatibles con todos los navegadores actuales.

Para hacerse una idea, esta es la misma fotografía de `1200 × 750 px` guardada en distintos formatos. Son **valores orientativos**: dependen mucho de la imagen.

| Versión { .table-full-container .table-cl-secundario .table-bg-principal } | Peso aproximado { .table-cl-secundario .table-bg-principal } |
|---|---:|
| Original del móvil (`4000 × 3000 px`, JPEG) | 4 MB |
| PNG | 1,5 MB |
| JPEG, calidad 80 | 180 KB |
| WebP, calidad 75 | 120 KB |
| AVIF, calidad 60 | 80 KB |

## 3.3. Dimensiones

Las dimensiones indican la anchura y la altura de la imagen en píxeles. En la web, el valor de ppp (puntos por pulgada) no influye: solo cuentan los píxeles.

No es necesario utilizar una imagen de 4000 píxeles para mostrarla en un espacio de 800 píxeles. En ese caso, conviene reducirla antes de publicarla.

Ten en cuenta las **pantallas de alta densidad**: muchos móviles y portátiles usan 2 píxeles físicos por cada píxel CSS.

![En una pantalla normal, un píxel CSS es un píxel físico; en una pantalla de alta densidad, un píxel CSS son 2 por 2 píxeles físicos](../assets/up04/densidad-pixeles.svg){ .imagen-contenido }

Para que una imagen que ocupa 800 px se vea nítida en ellas, conviene exportarla a unos 1600 px. Si además queremos que los móviles no descarguen una imagen tan grande, se preparan varias versiones y el navegador elige la adecuada con el atributo `srcset` (apartado 7.5).

## 3.4. Transparencia

Algunos formatos permiten conservar zonas transparentes. La transparencia resulta útil para logotipos, iconos, ilustraciones y elementos que deben colocarse sobre diferentes fondos.

![Un logotipo circular sobre fondo a cuadros: en JPEG aparece con un fondo blanco, en GIF con bordes dentados y en PNG, WebP o AVIF con bordes suaves](../assets/up04/transparencia.svg){ .imagen-contenido }

- **JPEG** no admite transparencia: las zonas transparentes se rellenan de blanco.
- **GIF** solo admite píxeles totalmente transparentes u opacos, por eso sus bordes curvos se ven dentados.
- **PNG, WebP, AVIF y SVG** admiten transparencia parcial, también en los bordes semitransparentes.

## 3.5. Optimización

Para optimizar una imagen podemos:

1. Recortar las zonas innecesarias.
2. Ajustar sus dimensiones.
3. Elegir el formato adecuado.
4. Ajustar el nivel de compresión o calidad.
5. Eliminar los metadatos (datos EXIF de la cámara, que pueden incluir hasta la ubicación GPS).
6. Comprobar que mantiene una calidad suficiente.

Como referencia, estos son los **pesos objetivo** para FestWeb:

| Recurso { .table-full-container .table-cl-secundario .table-bg-principal } | Dimensiones { .table-cl-secundario .table-bg-principal } | Formato y calidad { .table-cl-secundario .table-bg-principal } | Peso máximo { .table-cl-secundario .table-bg-principal } |
|---|---|---|---:|
| Imagen de portada | `1920 × 800 px` | WebP, calidad 70-80 | 300 KB |
| Imagen de tarjeta de evento | `1200 × 750 px` | WebP, calidad 70-80 | 150 KB |
| Logotipo e iconos | Vectorial | SVG optimizado | 10 KB |

## 3.6. Herramientas para el tratamiento de imágenes

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Para qué la usaremos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Squoosh** | Web, sin instalación | Redimensionar, convertir y comprimir una imagen comparando el antes y el después. |
| **GIMP** | Programa de escritorio | Editar mapas de bits: recortar, retocar, trabajar con capas y crear animaciones. |
| **Inkscape** | Programa de escritorio | Crear y editar gráficos vectoriales y guardarlos como SVG optimizado. |
| **SVGOMG** | Web, sin instalación | Limpiar y reducir un SVG ya creado. |
| **Herramientas de desarrollo del navegador** | Integradas en el navegador | Comprobar cuánto pesan y cuánto tardan en cargar las imágenes de la página (pestaña **Red**). |

Photoshop e Illustrator son las alternativas profesionales de pago a GIMP e Inkscape.

!!! example "Práctica guiada · Optimizar una fotografía con Squoosh"

    Utiliza una fotografía tomada con tu móvil.

    1. Abre [squoosh.app](https://squoosh.app/) y arrastra la fotografía a la ventana. Abajo a la izquierda verás su peso original.
    2. En el panel de la derecha, activa **Resize** y ajusta la anchura a `1200`. Comprueba que el candado mantiene la proporción.
    3. En **Compress**, elige **WebP** y deja la calidad en `75`.
    4. Arrastra la línea central de la imagen para comparar el original (izquierda) con el resultado (derecha). Amplía con la rueda del ratón para ver los detalles.
    5. Baja la calidad a `30` y observa los artefactos. Sube de nuevo hasta el valor más bajo en que no se notan.
    6. Compara el peso final con el original y descarga la imagen. Squoosh elimina los metadatos EXIF al exportar.

    Repite los pasos 3 y 4 con **AVIF** y **MozJPEG** y anota el peso de cada versión.

!!! example "Práctica guiada · Recortar a una proporción con GIMP"

    Las imágenes de las tarjetas usan la proporción `16 / 10` (A03.03). Para recortar una fotografía a esa proporción:

    1. Abre la fotografía en GIMP.
    2. Selecciona la herramienta **Recortar** (`Mayús + C`).
    3. En las opciones de la herramienta, marca **Fijo**, elige **Relación de aspecto** y escribe `16:10`.
    4. Dibuja el recorte sobre la zona que quieres conservar y pulsa `Intro`.
    5. Ve a **Imagen › Escalar imagen** y ajusta la anchura a `1200 px`. La altura quedará en `750 px`.
    6. Ve a **Archivo › Exportar como**, escribe un nombre terminado en `.webp` y, en el diálogo, ajusta la calidad y desmarca **Guardar datos Exif** y **Guardar datos XMP**.

!!! salto-pagina-pdf ""

## 3.7. Ejemplo en FestWeb

Las imágenes de las tarjetas de eventos se muestran con proporción `16 / 10` (A03.03). Una fotografía de un evento puede recortarse a esa proporción y exportarse como `WebP` con unas dimensiones de `1200 × 750 px` y un peso inferior a 150 KB.

El logotipo de FestWeb debería conservarse como `SVG` para poder utilizarlo en diferentes tamaños sin perder calidad.

---

## Resumen de la sesión 1

- Preparar un recurso es equilibrar **calidad, peso, compatibilidad y finalidad**, y siempre se exporta desde el **original**.
- Que un recurso esté en Internet no da permiso para usarlo: hay que comprobar su **licencia**, **atribuirlo** cuando se exija y tener el **consentimiento** de las personas que aparecen.
- Fotografías en **WebP o AVIF**, logotipos e iconos en **SVG**, transparencias en **PNG, WebP o AVIF**.
- Las dimensiones se ajustan al espacio donde se mostrará la imagen, teniendo en cuenta las pantallas de alta densidad.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. Tienes una fotografía en JPEG y la guardas como PNG. ¿Recupera la calidad que perdió?"

    No. Convertir a un formato sin pérdida no recupera la información eliminada; solo hace el archivo más pesado. Por eso se exporta siempre desde el original (apartado 1.2).

??? question "2. Una fotografía tiene licencia CC BY-NC. ¿Puedes usarla en la web de un festival que vende entradas?"

    No. **NC** prohíbe el uso comercial, y una web que vende entradas lo es (apartado 2.1).

??? question "3. ¿Qué datos debe incluir la atribución de una imagen con licencia CC BY 4.0 que has recortado?"

    Título, autor o autora, enlace a la fuente, licencia con enlace a su texto e indicación de que se ha modificado (recortada) (apartado 2.2).

??? question "4. Has hecho una foto en primer plano a una asistente del festival. ¿Puedes publicarla en FestWeb?"

    Solo con su consentimiento por escrito, porque tiene derecho a su propia imagen. Si tuviera menos de 14 años, el consentimiento tendría que darlo su padre, madre o tutor legal (apartado 2.4).

??? question "5. ¿Qué formato elegirías para el logotipo de FestWeb? ¿Por qué?"

    SVG, porque es vectorial: se ve nítido a cualquier tamaño, admite transparencia y pesa muy poco (apartados 3.1 y 3.2).

??? question "6. Un logotipo con bordes curvos se ve dentado sobre un fondo de color. ¿En qué formato estará probablemente?"

    En GIF, que solo admite transparencia total: cada píxel es opaco o transparente, sin bordes semitransparentes (apartado 3.4).

??? question "7. Una imagen se muestra a 600 px de ancho en la página. ¿A qué anchura la exportarías para que se vea nítida en un móvil de alta densidad?"

    A unos 1200 px, el doble, porque esas pantallas usan 2 píxeles físicos por cada píxel CSS (apartado 3.3).

??? question "8. ¿Por qué conviene eliminar los metadatos EXIF de una fotografía antes de publicarla?"

    Porque ocupan espacio innecesario y pueden revelar información privada, como el modelo de cámara o la ubicación GPS donde se hizo la foto (apartado 3.5).

!!! salto-pagina-pdf ""