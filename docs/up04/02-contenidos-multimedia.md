---
title: Contenidos multimedia para la web
---

# 1. Contenidos multimedia para la web

!!! abstract "Sesión 1 · Imagen y legalidad"

    **Apartados:** 1. Contenidos multimedia · 2. Licencias y derechos de autor · 3. Preparación de imágenes

    **Al terminar la sesión serás capaz de:**

    - Explicar por qué hay que preparar un recurso antes de publicarlo.
    - Distinguir la compresión con pérdida de la compresión sin pérdida.
    - Saber si puedes usar un recurso y cómo atribuirlo.
    - Elegir el formato, las dimensiones y la calidad de una imagen según su función.
    - Optimizar una imagen con Squoosh.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Los contenidos multimedia son recursos que combinan información visual o sonora para comunicar algo dentro de una página web. Los más habituales son:

- Imágenes.
- Audio.
- Vídeo.
- Animaciones.

Cada recurso debe prepararse según su finalidad. No se utilizará el mismo formato ni el mismo nivel de calidad para una imagen destacada que para un icono pequeño.

## 1.1. Calidad y peso

Un recurso debe mantener una calidad suficiente, pero sin ocupar más espacio del necesario.

Un archivo demasiado pesado puede:

- Aumentar el tiempo de carga.
- Consumir más datos.
- Empeorar la experiencia desde dispositivos móviles.
- Perjudicar el rendimiento de la página.

Por ejemplo, en FestWeb la fotografía principal de un festival necesita buena resolución porque se muestra grande como imagen destacada. En cambio, el icono de una categoría se muestra pequeño: con unas dimensiones mucho menores y el formato adecuado ocupará muy poco.

Por este motivo, la preparación multimedia busca un equilibrio entre:

- **Calidad:** que se vea o se oiga bien.
- **Peso:** que cargue rápido.
- **Compatibilidad:** que funcione en todos los navegadores.
- **Finalidad:** que se ajuste al lugar donde se mostrará.

!!! example "¿Cuánto pesa una fotografía sin preparar?"

    El peso de una imagen **sin comprimir** depende de sus dimensiones y de la **profundidad de color**, es decir, de los bits que ocupa cada píxel. En una fotografía en color lo habitual es `24 bits` por píxel (8 para el rojo, 8 para el verde y 8 para el azul). Para calcularlo se multiplica la anchura por la altura y por los bits de cada píxel, y se divide entre 8, porque un byte son 8 bits:

    ```text
    Peso = anchura (px) × altura (px) × bits por píxel ÷ 8
    ```

    Una fotografía tomada con un móvil actual mide unos `4000 × 3000 px`:

    ```text
    4000 px × 3000 px = 12 000 000 píxeles
    12 000 000 píxeles × 24 bits = 288 000 000 bits
    288 000 000 bits ÷ 8 = 36 000 000 bytes = 36 MB
    ```

    Esos 36 MB son lo que ocupa la imagen sin comprimir. Al guardarla en `JPEG`, la cámara la comprime y se queda entre 3 y 5 MB, aunque sigue siendo demasiado para la web. Una página de eventos con 12 tarjetas con fotografías así obligaría a descargar más de 40 MB. Preparadas correctamente, esas mismas 12 imágenes pueden ocupar menos de 1,5 MB en total.

!!! salto-pagina-pdf ""

## 1.2. Compresión con pérdida y sin pérdida

Casi todos los formatos multimedia **comprimen** la información para ocupar menos espacio. Hay dos tipos de compresión:

| Tipo { .table-full-container .table-cl-secundario .table-bg-principal } | Qué hace { .table-cl-secundario .table-bg-principal } | Ejemplos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Sin pérdida** | Reduce el peso sin eliminar información. Al descomprimir se recupera el original exacto. | PNG, FLAC, WebP sin pérdida. |
| **Con pérdida** | Elimina información que apenas se percibe. Consigue archivos mucho más ligeros, pero no se puede recuperar el original. | JPEG, MP3, AAC, H.264, WebP con pérdida. |

En la compresión con pérdida elegimos un **nivel de calidad** (normalmente de 0 a 100). Cuanto más bajo, menos pesa el archivo, pero aparecen **artefactos**: bloques, manchas alrededor de los bordes o colores con escalones. El objetivo es encontrar el valor más bajo en el que todavía no se notan.

!!! warning "Conserva siempre el original"

    Cada vez que se vuelve a comprimir con pérdida un archivo que ya la tenía, la calidad empeora. Por eso se guarda el **original** (fotografía de la cámara, `WAV`, proyecto de edición) y se exporta la versión web a partir de él.

!!! salto-pagina-pdf ""

## 1.3. Flujo de preparación

Antes de utilizar un recurso multimedia conviene seguir siempre el mismo proceso:

![Flujo de preparación de un recurso multimedia en siete pasos: seleccionar o crear, comprobar licencia, editar y adaptar, elegir formato, optimizar peso, revisar resultado, nombrar y guardar](../assets/up04/flujo-preparacion.svg){ .imagen-contenido }

1. **Seleccionar o crear** el recurso.
2. **Comprobar su licencia** (apartado 2).
3. **Editarlo y adaptarlo** a su finalidad: recortar, redimensionar, ajustar el volumen…
4. **Elegir el formato** adecuado.
5. **Optimizar su peso.**
6. **Revisar el resultado final** (apartado 7.4).
7. **Guardarlo con un nombre organizado** (apartado 7.3).

Este proceso permite mantener una web más rápida, coherente y fácil de mantener. En los apartados siguientes lo aplicaremos a cada tipo de recurso.

!!! salto-pagina-pdf ""