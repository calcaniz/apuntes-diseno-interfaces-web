---
title: Preparación de archivos de audio
---

# 4. Preparación de archivos de audio

El audio puede utilizarse en entrevistas, presentaciones, anuncios o vídeos promocionales. Para publicarlo en la web debemos controlar su calidad y su tamaño.

## 4.1. Características básicas

Las principales características del audio digital son:

- **Frecuencia de muestreo:** número de muestras tomadas por segundo. Se expresa en hercios. Los valores habituales son `44,1 kHz` y `48 kHz`.
- **Profundidad de bits:** cantidad de información utilizada para representar cada muestra. Lo habitual es `16 bits`.
- **Canales:** indican si el audio es mono, estéreo u otro sistema multicanal.
- **Tasa de bits (bitrate):** cantidad de datos por segundo en un audio comprimido. Se expresa en `kbps`.
- **Duración:** influye directamente en el tamaño del archivo.

En el audio comprimido, el peso depende de la tasa de bits y de la duración. Por ejemplo, un minuto a `128 kbps` ocupa aproximadamente 1 MB:

```text
128 kbps × 60 s = 7680 kilobits ≈ 960 KB
```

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

- Recortar silencios y fragmentos innecesarios.
- Normalizar el volumen.
- Reducir el ruido de fondo.
- Ajustar la duración.
- Convertirlo a mono si no es necesario utilizar estéreo.
- Reducir la tasa de bits si el archivo ocupa demasiado.

## 4.4. Exportación para la web

Para una entrevista de FestWeb, que es solo voz, suele ser suficiente exportar en **mono** a `64 kbps` con `Opus` o a `96 kbps` con `MP3` o `AAC`.

El archivo original puede conservarse en `WAV` o `FLAC` para futuras modificaciones, pero no suele ser la mejor opción para publicarlo directamente en una web.
