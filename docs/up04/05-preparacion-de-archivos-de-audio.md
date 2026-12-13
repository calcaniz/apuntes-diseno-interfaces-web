---
title: Preparación de archivos de audio
---

# 4. Preparación de archivos de audio

!!! abstract "Sesión 2 · Audio y vídeo"

    **Apartados:** 4. Preparación de archivos de audio · 5. Preparación de archivos de vídeo

    **Al terminar la sesión serás capaz de:**

    - Interpretar las características técnicas de un archivo de audio o vídeo.
    - Distinguir entre contenedor y códec.
    - Calcular el peso aproximado de un audio o un vídeo a partir de su tasa de bits.
    - Editar y exportar una entrevista con Audacity.
    - Comprimir un vídeo para la web con HandBrake.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

El audio puede utilizarse en entrevistas, presentaciones, anuncios o vídeos promocionales. Para publicarlo en la web debemos controlar su calidad y su tamaño.

## 4.1. Características básicas

Las principales características del audio digital son:

- **Frecuencia de muestreo:** número de muestras tomadas por segundo. Se expresa en hercios. Los valores habituales son `44,1 kHz` y `48 kHz`.
- **Profundidad de bits:** cantidad de información utilizada para representar cada muestra. Lo habitual es `16 bits`.
- **Canales:** indican si el audio es mono, estéreo u otro sistema multicanal.
- **Tasa de bits (bitrate):** cantidad de datos por segundo en un audio comprimido. Se expresa en `kbps`.
- **Duración:** influye directamente en el tamaño del archivo.

En el audio comprimido, el peso depende de la tasa de bits y de la duración. Para calcularlo se multiplica la tasa de bits por los segundos y se divide entre 8, porque un byte son 8 bits. Por ejemplo, un minuto a `128 kbps`:

```text
128 kbps × 60 s = 7680 kilobits
7680 kilobits ÷ 8 = 960 KB ≈ 1 MB
```

!!! salto-pagina-pdf ""

## 4.2. Contenedor y códec

Igual que ocurre con el vídeo (apartado 5.2), hay que distinguir entre:

- **Códec:** el método que comprime el sonido.
- **Contenedor:** el archivo que lo guarda.

Por ejemplo, un archivo `.ogg` puede contener audio comprimido con el códec Vorbis o con Opus.

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } | Uso habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **WAV** | Contenedor | Normalmente sin compresión. Archivos muy pesados. | Edición y archivo original. |
| **FLAC** | Códec y contenedor | Compresión sin pérdida. | Archivo original que ocupa menos que WAV. |
| **MP3** | Códec y contenedor | Compresión con pérdida, compatible con todo. | Música y audio general. |
| **AAC** | Códec (en `.m4a` o `.mp4`) | Con pérdida. Mejor calidad que MP3 con la misma tasa de bits. | Vídeos y dispositivos móviles. |
| **Opus** | Códec (en `.opus`, `.ogg` o `.webm`) | Con pérdida. Muy buena calidad con tasas de bits bajas. | Voz, podcasts y audio web. |
| **OGG** | Contenedor | Formato abierto. Suele llevar Vorbis u Opus. | Aplicaciones y proyectos web. |

El formato elegido dependerá de la calidad necesaria, la compatibilidad y el tamaño final.

## 4.3. Edición básica

Antes de exportar un audio podemos:

- **Recortar** silencios y fragmentos innecesarios.
- **Normalizar** el volumen: subirlo hasta un nivel común sin que llegue a distorsionar.
- **Reducir el ruido** de fondo.
- Ajustar la **duración**.
- **Convertirlo a mono** si no es necesario utilizar estéreo. En la voz no se nota la diferencia y el archivo ocupa la mitad.
- Reducir la **tasa de bits** si el archivo ocupa demasiado.

## 4.4. Herramientas para el tratamiento de audio

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Para qué la usaremos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Audacity** | Programa de escritorio | Grabar, recortar, normalizar, reducir ruido y exportar en MP3, Opus, OGG, FLAC o WAV. |
| **Grabadora del móvil** | Aplicación | Capturar la entrevista. Conviene grabar cerca de la persona y en un lugar sin eco. |
| **ffmpeg** | Línea de comandos | Convertir muchos archivos a la vez de forma automática (apartado 7.2). |

Adobe Audition es la alternativa profesional de pago a Audacity.

!!! example "Práctica guiada · Preparar una entrevista con Audacity"

    Graba con el móvil un audio de un minuto presentando un evento de FestWeb, como si fuera una entrevista, y pásalo al ordenador.

    1. Abre el archivo en Audacity (**Archivo › Abrir**).
    2. Selecciona con el ratón los silencios del principio y del final y pulsa `Supr`.
    3. **Reducir ruido:** selecciona un fragmento de un segundo en el que solo se oiga el ruido de fondo y ve a **Efecto › Reducción de ruido y reparación › Reducción de ruido › Obtener perfil de ruido**. Después selecciona todo (`Ctrl + A`), vuelve al mismo efecto y pulsa **Aplicar**.
    4. **Normalizar:** con todo seleccionado, ve a **Efecto › Volumen y compresión › Normalizar** y ajusta la amplitud máxima a `-1 dB`.
    5. **Mono:** si la pista es estéreo, ve a **Pistas › Mezclar › Mezclar estéreo a mono**.
    6. Exporta con **Archivo › Exportar audio**, eligiendo el formato **Opus** a `64 kbps`. Exporta también una copia en **MP3** a `96 kbps` y compara los pesos.
    7. Guarda el proyecto de Audacity como original para poder hacer cambios después.

## 4.5. Exportación para la web

Para una entrevista de FestWeb, que es solo voz, suele ser suficiente exportar en **mono** a `64 kbps` con `Opus` o a `96 kbps` con `MP3` o `AAC`. Para música, en cambio, se utiliza estéreo y una tasa de bits mayor, entre `128` y `192 kbps`.

El archivo original puede conservarse en `WAV` o `FLAC` para futuras modificaciones, pero no suele ser la mejor opción para publicarlo directamente en una web.

!!! info "Accesibilidad: transcripción"

    Las personas sordas o que no pueden activar el sonido no tienen acceso a una entrevista en audio. Por eso, junto al reproductor, se publica su **transcripción**: el texto de lo que se dice. Además, los buscadores pueden indexarla.

!!! salto-pagina-pdf ""