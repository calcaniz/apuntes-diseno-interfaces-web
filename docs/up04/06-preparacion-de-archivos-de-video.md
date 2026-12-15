---
title: Preparación de archivos de vídeo
---

# 5. Preparación de archivos de vídeo

El vídeo combina imágenes en movimiento y audio. Su preparación requiere controlar la resolución, la duración, la relación de aspecto y el peso del archivo.

## 5.1. Características básicas

- **Resolución:** número de píxeles de anchura y altura. Las más habituales son `1280 × 720` (720p), `1920 × 1080` (1080p) y `3840 × 2160` (4K).
- **Relación de aspecto:** proporción entre anchura y altura. Lo habitual es `16:9` en horizontal y `9:16` en vertical (móviles y redes sociales).
- **Fotogramas por segundo (FPS):** cantidad de imágenes mostradas cada segundo.
- **Tasa de bits (bitrate):** cantidad de datos por segundo. Se expresa en `Mbps` y es lo que más influye en el peso.
- **Duración:** influye directamente en el tamaño final.
- **Códec:** método utilizado para comprimir y descomprimir el vídeo.
- **Contenedor:** archivo que reúne el vídeo, el audio, los subtítulos y otros datos.

El peso se calcula igual que en el audio (apartado 4.1), sumando la tasa de bits del vídeo y la del audio. Por ejemplo, un minuto de vídeo a `2,5 Mbps` con audio a `128 kbps`:

```text
(2500 kbps + 128 kbps) × 60 s = 157 680 kilobits
157 680 kilobits ÷ 8 ≈ 19 700 KB ≈ 20 MB
```

Un solo minuto de vídeo pesa tanto como más de cien fotografías optimizadas. Por eso el vídeo es el recurso que más hay que cuidar.

!!! salto-pagina-pdf ""

## 5.2. Contenedor y códec

El contenedor y el códec son conceptos diferentes. Un archivo `MP4` es un contenedor: en su interior guarda una pista de vídeo comprimida con un códec, como `H.264`, y una pista de audio comprimida con otro, como `AAC`.

![Un archivo trailer.mp4 es un contenedor con una pista de vídeo en H.264, una pista de audio en AAC y subtítulos y metadatos](../assets/up04/contenedor-codec.svg){ .imagen-contenido }

Por eso dos archivos `.mp4` pueden comportarse de forma diferente: si uno usa un códec que el navegador no conoce, no se reproducirá aunque la extensión sea la misma.

| Códec de vídeo { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } |
|---|---|
| **H.264** | El más compatible. Funciona en todos los navegadores y dispositivos. |
| **H.265 (HEVC)** | Comprime más que H.264, pero no funciona en todos los navegadores. |
| **VP9** | Abierto. Comprime más que H.264. |
| **AV1** | Abierto y el más eficiente, pero tarda más en codificarse. |

!!! salto-pagina-pdf ""

## 5.3. Formatos habituales

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } | Uso habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **MP4** | Muy compatible. Suele llevar H.264 y AAC. | Vídeos generales y dispositivos móviles. |
| **WebM** | Formato abierto pensado para la web. Lleva VP9 o AV1 y audio Opus. | Vídeos web y streaming. |
| **MOV** | Habitual en procesos de edición. | Archivo original o edición. |
| **AVI** | Formato antiguo con archivos generalmente pesados. | Compatibilidad con sistemas antiguos. |

Para FestWeb, `MP4` y `WebM` suelen ser las opciones más adecuadas.

## 5.4. Optimización

Para reducir el peso de un vídeo podemos:

1. Recortar las partes innecesarias.
2. Reducir la resolución.
3. Ajustar los FPS.
4. Reducir la tasa de bits o utilizar un códec más eficiente.
5. Comprimir el audio, o eliminarlo si el vídeo se reproduce sin sonido.
6. Eliminar pistas o datos que no sean necesarios.

No siempre es conveniente exportar un vídeo en resolución 4K. Si se mostrará en una tarjeta pequeña, una resolución menor será suficiente.

En lugar de fijar una tasa de bits, muchos programas permiten elegir una **calidad constante**: el programa usa más datos en las escenas con mucho movimiento y menos en las tranquilas. Suele dar mejor resultado con el mismo peso.

## 5.5. Subtítulos

Igual que el audio necesita una transcripción, el vídeo necesita **subtítulos** para las personas que no pueden oírlo y para quien lo ve sin sonido, algo muy habitual en el móvil.

En la web, los subtítulos se guardan en un archivo de texto aparte con formato **WebVTT** (`.vtt`), que se enlaza desde el vídeo (apartado 7.5):

```text
WEBVTT

00:00:00.000 --> 00:00:03.500
Bienvenidos al Festival Mediterráneo.

00:00:03.500 --> 00:00:07.000
Tres días de música junto al mar.
```

Cada bloque indica el momento en que aparece y desaparece el texto.

## 5.6. Herramientas para el tratamiento de vídeo

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Para qué la usaremos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **OBS Studio** | Programa de escritorio | Grabar la pantalla, la cámara web y el micrófono a la vez: tutoriales, demostraciones de una web o presentaciones. También permite emitir en directo. |
| **Shotcut** | Programa de escritorio | Editar: cortar, unir clips, añadir títulos, música y transiciones. |
| **HandBrake** | Programa de escritorio | Convertir y comprimir un vídeo ya editado: resolución, códec, calidad y opción «optimizado para web». |
| **ffmpeg** | Línea de comandos | Convertir y comprimir de forma automática (apartado 7.2). |

Las tres primeras siguen el orden habitual de trabajo: se **graba** con OBS Studio, se **edita** con Shotcut y se **comprime** con HandBrake. OBS graba con mucha calidad para no perder detalle, así que su vídeo nunca se publica directamente: siempre se pasa antes por HandBrake.

Adobe Premiere y DaVinci Resolve son alternativas profesionales para la edición.

!!! example "Práctica guiada · Grabar con OBS Studio y comprimir con HandBrake"

    Vas a grabar un vídeo de unos 30 segundos en el que muestras la página de FestWeb mientras explicas en voz alta qué contiene. Después lo prepararás para la web.

    **Parte 1. Grabar con OBS Studio**

    1. Abre OBS Studio. Si es la primera vez, el **asistente de configuración automática** te preguntará para qué lo vas a usar: elige **Optimizar solo para grabación**.
    2. En el panel **Fuentes**, pulsa **+** y añade una **Captura de pantalla**. Antes de grabar, cierra las ventanas y notificaciones con datos personales: se grabará todo lo que aparezca en la pantalla.
    3. Abre FestWeb en el navegador. En el **Mezclador de audio** de OBS, comprueba que la barra del micrófono se mueve cuando hablas.
    4. Pulsa **Iniciar grabación**, recorre la página explicándola durante unos 30 segundos y pulsa **Detener grabación**.
    5. Abre la carpeta del vídeo desde **Archivo › Mostrar grabaciones**. Anota su resolución, su duración y su peso. Con la fórmula del apartado 5.1, calcula qué tasa de bits ha usado OBS.

    **Parte 2. Comprimir con HandBrake**

    1. Abre HandBrake y arrastra la grabación a la ventana.
    2. En **Ajustes preestablecidos**, elige **General › Fast 720p30**.
    3. En la pestaña **Resumen**, comprueba que el formato es **MP4** y marca **Optimizado para web**.
    4. En la pestaña **Vídeo**, comprueba que el códec es **H.264** y que está activada la **Calidad constante**. Prueba con un valor de `RF 23`: cuanto más alto, menos calidad y menos peso.
    5. En la pestaña **Audio**, deja el códec **AAC** a `128 kbps`.
    6. Elige el destino en **Guardar como** y pulsa **Iniciar codificación**.
    7. Compara la resolución, el peso y la calidad del resultado con el original. Repite con `RF 28` y observa la diferencia: en una grabación de pantalla, lo primero que se nota es que el **texto** pierde nitidez.

## 5.7. Ejemplo en FestWeb

Un vídeo promocional de un evento que se muestra dentro de la página puede exportarse con:

- Contenedor: `MP4`.
- Códec de vídeo: `H.264`, a unos `2,5 Mbps` o con calidad constante equivalente.
- Códec de audio: `AAC`, a `128 kbps`.
- Resolución: `1280 × 720 px`.
- Fotogramas por segundo: `25` o `30`.
- Opción **«optimizado para web»** activada: permite empezar a reproducir el vídeo antes de que se haya descargado entero.
- Subtítulos en un archivo `.vtt`.

La configuración final dependerá del tamaño del vídeo y del espacio donde se mostrará.

---

## Resumen de la sesión 2

- El **códec** comprime; el **contenedor** guarda las pistas. Un `.mp4` suele llevar H.264 y AAC.
- El peso de un audio o vídeo comprimido depende de su **tasa de bits** y su **duración**.
- Voz en **mono** con Opus (`64 kbps`) o MP3/AAC (`96 kbps`). Vídeo web en **MP4 (H.264 + AAC)** o **WebM**, normalmente a 720p.
- El audio se publica con **transcripción** y el vídeo con **subtítulos**.
- Los originales (`WAV`, `FLAC`, `MOV`, proyecto de edición) se guardan; a la web se sube la versión exportada.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Cuánto pesará aproximadamente una entrevista de 5 minutos en Opus a 64 kbps?"

    64 × 300 s = 19 200 kilobits ÷ 8 = 2400 KB, unos **2,4 MB** (apartado 4.1).

??? question "2. ¿Por qué tiene sentido exportar una entrevista en mono?"

    Porque en la voz no se aprecia la diferencia con el estéreo y el archivo ocupa la mitad con la misma calidad (apartados 4.3 y 4.5).

??? question "3. ¿Qué diferencia hay entre MP4 y H.264?"

    MP4 es un **contenedor**: el archivo que guarda las pistas. H.264 es un **códec**: el método con el que se comprime la pista de vídeo que va dentro (apartado 5.2).

??? question "4. Un vídeo .mp4 se reproduce en un navegador y en otro no. ¿Cuál puede ser la causa?"

    Que utilice un códec que ese navegador no admite, por ejemplo H.265. La extensión indica el contenedor, no el códec (apartado 5.2).

??? question "5. Un vídeo de 2 minutos a 2,5 Mbps con audio a 128 kbps, ¿cuánto pesará aproximadamente?"

    Unos 20 MB por minuto, es decir, unos **40 MB** (apartado 5.1).

??? question "6. ¿Qué hace la opción «optimizado para web» de HandBrake?"

    Coloca la información del archivo al principio para que el vídeo empiece a reproducirse antes de haberse descargado entero (apartado 5.7).

??? question "7. ¿Qué formato de archivo se usa para los subtítulos de un vídeo web y por qué son necesarios?"

    WebVTT (`.vtt`). Permiten seguir el vídeo a personas que no pueden oírlo y a quien lo ve sin sonido (apartado 5.5).

!!! salto-pagina-pdf ""