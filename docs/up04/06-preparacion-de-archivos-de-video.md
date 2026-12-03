---
title: Preparación de archivos de vídeo
---

# 5. Preparación de archivos de vídeo

El vídeo combina imágenes en movimiento y audio. Su preparación requiere controlar la resolución, la duración, la relación de aspecto y el peso del archivo.

## 5.1. Características básicas

- **Resolución:** número de píxeles de anchura y altura.
- **Relación de aspecto:** proporción entre anchura y altura.
- **Fotogramas por segundo (FPS):** cantidad de imágenes mostradas cada segundo.
- **Tasa de bits (bitrate):** cantidad de datos por segundo. Se expresa en `Mbps` y es lo que más influye en el peso.
- **Duración:** influye directamente en el tamaño final.
- **Códec:** método utilizado para comprimir y descomprimir el vídeo.
- **Contenedor:** archivo que reúne el vídeo, el audio, los subtítulos y otros datos.

## 5.2. Contenedor y códec

El contenedor y el códec son conceptos diferentes.

Por ejemplo, un archivo `MP4` es un contenedor. En su interior puede utilizar un códec de vídeo como `H.264` y un códec de audio como `AAC`.

| Códec de vídeo { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } |
|---|---|
| **H.264** | El más compatible. Funciona en todos los navegadores y dispositivos. |
| **H.265 (HEVC)** | Comprime más que H.264, pero no funciona en todos los navegadores. |
| **VP9** | Abierto. Comprime más que H.264. |
| **AV1** | Abierto y el más eficiente, pero tarda más en codificarse. |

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
5. Comprimir el audio.
6. Eliminar pistas o datos que no sean necesarios.

No siempre es conveniente exportar un vídeo en resolución 4K. Si se mostrará en una tarjeta pequeña, una resolución menor será suficiente.

## 5.5. Ejemplo en FestWeb

Un vídeo promocional de un evento que se muestra dentro de la página puede exportarse con:

- Contenedor: `MP4`.
- Códec de vídeo: `H.264`, a unos `2,5 Mbps`.
- Códec de audio: `AAC`, a `128 kbps`.
- Resolución: `1280 × 720 px`.
- Fotogramas por segundo: `25` o `30`.
- Opción **«optimizado para web»** activada: permite empezar a reproducir el vídeo antes de que se haya descargado entero.

La configuración final dependerá del tamaño del vídeo y del espacio donde se mostrará.
