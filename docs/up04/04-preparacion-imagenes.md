---
title: Preparación de imágenes
---

# 3. Preparación de imágenes

Las imágenes son uno de los recursos más utilizados en una web. Antes de incorporarlas debemos adaptar sus dimensiones, formato y peso a la función que desempeñarán.

## 3.1. Mapa de bits y gráficos vectoriales

Las imágenes de mapa de bits están formadas por píxeles. Al aumentar demasiado su tamaño pueden perder calidad.

Ejemplos:

- Fotografías.
- Capturas de pantalla.
- Ilustraciones rasterizadas.

Los gráficos vectoriales se construyen mediante líneas, formas y cálculos matemáticos. Pueden ampliarse sin perder nitidez.

Ejemplos:

- Logotipos.
- Iconos.
- Ilustraciones sencillas.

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

## 3.3. Dimensiones

Las dimensiones indican la anchura y la altura de la imagen en píxeles. En la web, el valor de ppp (puntos por pulgada) no influye: solo cuentan los píxeles.

No es necesario utilizar una imagen de 4000 píxeles para mostrarla en un espacio de 800 píxeles. En ese caso, conviene reducirla antes de publicarla.

Ten en cuenta las **pantallas de alta densidad**: muchos móviles y portátiles usan 2 píxeles físicos por cada píxel CSS. Para que una imagen que ocupa 800 px se vea nítida en ellas, conviene exportarla a unos 1600 px, o preparar varias versiones y usar `srcset` (UP03).

## 3.4. Transparencia

Algunos formatos permiten conservar zonas transparentes.

La transparencia resulta útil para:

- Logotipos.
- Iconos.
- Ilustraciones.
- Elementos que deben colocarse sobre diferentes fondos.

JPEG no admite transparencia. PNG, WebP, AVIF y SVG sí la conservan, también con bordes semitransparentes. GIF solo admite píxeles totalmente transparentes u opacos, por eso sus bordes suelen verse dentados.

## 3.5. Optimización

Para optimizar una imagen podemos:

1. Recortar las zonas innecesarias.
2. Ajustar sus dimensiones.
3. Elegir el formato adecuado.
4. Ajustar el nivel de compresión o calidad.
5. Eliminar los metadatos (datos EXIF de la cámara, que pueden incluir hasta la ubicación GPS).
6. Comprobar que mantiene una calidad suficiente.

## 3.6. Ejemplo en FestWeb

Las imágenes de las tarjetas de eventos se muestran con proporción `16 / 10` (A03.03). Una fotografía de un evento puede exportarse como `WebP` con unas dimensiones de `1200 × 750 px`.

El logotipo de FestWeb debería conservarse como `SVG` para poder utilizarlo en diferentes tamaños sin perder calidad.
