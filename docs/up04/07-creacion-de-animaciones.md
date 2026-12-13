---
title: Creación de animaciones
---

# 6. Creación de animaciones

!!! abstract "Sesión 3 · Animación y entrega"

    **Apartados:** 6. Creación de animaciones · 7. Importación, exportación e incorporación · 8. Aplicación de la guía de estilo

    **Al terminar la sesión serás capaz de:**

    - Crear una animación a partir de imágenes fijas y elegir su formato.
    - Convertir recursos entre formatos sin perder calidad innecesariamente.
    - Nombrar, organizar y revisar los recursos antes de entregarlos.
    - Incorporar imágenes, audio y vídeo en una página HTML.
    - Comprobar que los recursos cumplen la guía de estilo y las pautas de accesibilidad de FestWeb.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Una animación está formada por una sucesión de imágenes o fotogramas que se muestran rápidamente para crear sensación de movimiento.

Puede utilizarse para:

- Explicar un proceso.
- Mostrar una interacción.
- Destacar un elemento.
- Crear una transición visual.
- Presentar una pequeña ilustración animada.

!!! salto-pagina-pdf ""

## 6.1. Fotogramas, duración y bucle

Cada imagen de la secuencia se denomina **fotograma**. Cada fotograma tiene una **duración**, que se expresa en milisegundos (`1000 ms = 1 s`).

![Animación de tres fotogramas de 2000 milisegundos cada uno, que suma 6 segundos y se repite en bucle](../assets/up04/fotogramas.svg){ .imagen-contenido }

En el ejemplo, tres fotografías se muestran durante 2 segundos cada una. La animación dura 6 segundos y, al terminar, vuelve a empezar: se reproduce en **bucle**. También puede repetirse un número concreto de veces o reproducirse solo una vez.

Hay dos formas de trabajar los fotogramas:

- **Fotograma a fotograma:** cada fotograma es una imagen que preparamos nosotros. Es lo que haremos a partir de imágenes fijas.
- **Interpolación:** solo preparamos algunos fotogramas clave y el programa calcula los intermedios. Por ejemplo, para que una foto se funda con la siguiente, el programa genera varios fotogramas en los que la primera se va haciendo transparente.

Cuantos más fotogramas por segundo, más fluido es el movimiento, pero el archivo pesa más. Por eso, en una animación también hay que controlar:

- El número de fotogramas.
- La duración de cada fotograma.
- Las dimensiones de las imágenes.
- La repetición de la animación.
- La cantidad de colores.

!!! salto-pagina-pdf ""

## 6.2. Formatos de animación

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } | Uso recomendado { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **GIF** | Compatible, pero limitado a 256 colores y pesado. | Animaciones muy sencillas. |
| **APNG** | Admite transparencia y más colores que GIF. | Ilustraciones con transparencia. |
| **WebP animado** | Buen equilibrio entre calidad y peso. | Animaciones optimizadas para la web. |
| **Vídeo** | Permite mayor duración y calidad. | Animaciones complejas o extensas. |

## 6.3. Herramientas para crear animaciones

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Para qué la usaremos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **GIMP** | Programa de escritorio | Crear la animación con capas: cada capa es un fotograma. Permite generar fundidos y exportar a GIF o WebP animado. |
| **ezgif** | Web, sin instalación | Crear un GIF o un WebP animado subiendo varias imágenes, y optimizarlo o convertirlo. |
| **Shotcut** | Programa de escritorio | Crear animaciones largas o con sonido y exportarlas como vídeo. |

!!! example "Práctica guiada · Banner animado con GIMP"

    Prepara tres fotografías de un evento con las mismas dimensiones, por ejemplo `1200 × 750 px` (apartado 3.6).

    1. En GIMP, ve a **Archivo › Abrir como capas** y selecciona las tres fotografías. Cada capa será un fotograma.
    2. En el panel **Capas**, la capa de **abajo** es el primer fotograma. Ordénalas arrastrándolas.
    3. Para dar a cada fotograma una duración de 2 segundos, añade `(2000ms)` al final del nombre de cada capa (doble clic sobre el nombre). Por ejemplo: `foto-1 (2000ms)`.
    4. Previsualiza el resultado con **Filtros › Animación › Reproducción**.
    5. Ve a **Archivo › Exportar como**, escribe `banner-festival.webp` y, en el diálogo, marca **Como animación** y **Bucle infinito**. Ajusta la calidad a `75`.
    6. Abre el archivo exportado en el navegador para comprobar que se reproduce y anota su peso.

    **Ampliación:** antes de exportar, prueba **Filtros › Animación › Mezclar** (en inglés, *Blend*) para que el programa genere fotogramas intermedios entre una foto y la siguiente. Compara el peso del resultado.

!!! tip "Alternativa rápida con ezgif"

    En [ezgif.com](https://ezgif.com/), entra en **WebP Maker**, sube las tres imágenes, indica el retardo de cada fotograma (en centésimas de segundo: `200` = 2 s) y genera la animación. Desde la misma web puedes optimizarla o convertirla a otros formatos.

## 6.4. Optimización

Para reducir el peso de una animación podemos:

- Eliminar fotogramas innecesarios.
- Reducir sus dimensiones.
- Reducir los fotogramas por segundo.
- Reducir la cantidad de colores.
- Limitar el número de repeticiones.
- Utilizar WebP o vídeo en lugar de GIF cuando sea posible.

!!! salto-pagina-pdf ""

## 6.5. Animaciones accesibles

Una animación mal planteada puede impedir el uso de la página:

- **Sin destellos:** nada debe parpadear más de **3 veces por segundo**. Los destellos rápidos pueden provocar crisis a personas con epilepsia fotosensible.
- **Con control:** si una animación empieza sola y dura más de **5 segundos**, el usuario debe poder pausarla o detenerla. Una animación en bucle infinito sin control dificulta la lectura a muchas personas.
- **Con alternativa de texto:** si la animación transmite información, esa información debe estar también en el texto alternativo o en la página.

## 6.6. Ejemplo en FestWeb

Un banner animado que muestre en bucle tres fotografías del festival puede crearse a partir de imágenes fijas y exportarse como `WebP animado`. Como empieza solo y se repite, necesita un botón de pausa, o bien hacerlo como vídeo con controles.

En cambio, un vídeo promocional de un festival debe exportarse como vídeo, porque tendrá más duración, calidad y sonido.

Las animaciones de la propia interfaz, como confirmar que se ha guardado un evento, no se hacen con imágenes animadas, sino con CSS. Las veremos en la UP05.

!!! salto-pagina-pdf ""