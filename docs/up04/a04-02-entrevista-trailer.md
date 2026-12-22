---
title: A04.02. Entrevista y tráiler
---

# A04.02. Entrevista y tráiler

**Duración:** 50 minutos  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 2  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE03-b, CE03-c y CE03-e

## 1. Objetivo

La organización del Festival Mediterráneo ha grabado una entrevista y un tráiler para FestWeb. Los archivos están tal como salieron de la grabadora y de la cámara: pesan demasiado, tienen silencios y no están preparados para la web. En esta actividad los convertiremos en recursos publicables y accesibles.

Al finalizar deberemos haber:

- Leído las características técnicas de un audio y de un vídeo.
- Editado y exportado una entrevista con Audacity en dos formatos web.
- Escrito la transcripción de la entrevista.
- Comprimido un vídeo con HandBrake con los ajustes de la web.
- Escrito los subtítulos del vídeo en WebVTT.
- Preparado el póster del vídeo.
- Calculado pesos y tasas de bits.

## 2. Material de partida

Descarga el material original. Son recursos del profesorado de DIW, con uso autorizado para FestWeb:

| Archivo { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| [entrevista-original.wav](../assets/up04/a0402/entrevista-original.wav){ download="" } | Entrevista a la organización del festival, tal como sale de la grabadora. |
| [trailer-original.mp4](../assets/up04/a0402/trailer-original.mp4){ download="" } | Tráiler del festival, tal como sale de la cámara. |

La entrevista es ficticia y las voces son sintéticas, generadas con Gemini: no pertenecen a personas reales. Indícalo en tu archivo `creditos.txt` (apartado 2.6).

Herramientas: [Audacity](https://www.audacityteam.org/) y [HandBrake](https://handbrake.fr/) instalados, [VLC](https://www.videolan.org/vlc/) para consultar los datos del audio y [Squoosh](https://squoosh.app/) en el navegador. Para escribir los subtítulos basta con cualquier editor de texto, como VS Code.

!!! warning "Guarda los originales aparte"

    Crea una carpeta `a0402` **fuera de tu repositorio** `festweb-diw`, con dos subcarpetas: `originales`, para el material descargado, y `web`, para los archivos que vas a preparar. Guarda también el proyecto de Audacity en `originales`.

## 3. Organización de la sesión

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 4 min | Presentación, descarga del material y preparación de carpetas. |
| 6 min | Bloque 1. Ficha técnica. |
| 15 min | Bloque 2. Entrevista y transcripción. |
| 20 min | Bloque 3. Tráiler, subtítulos y póster. |
| 5 min | Bloque 4. Calculadora y descarga del informe. |

El reto 3.4 «Versión WebM» es de **ampliación**: hazlo si terminas antes de tiempo.

!!! tip "Aprovecha la espera"

    Codificar el vídeo tarda un poco. Lanza la compresión en HandBrake al empezar el bloque 3 y, mientras termina, escribe los subtítulos o la transcripción.

## 4. Laboratorio

Como en la A04.01, el laboratorio no edita los archivos: los preparas con las herramientas reales y después los seleccionas en el laboratorio, que los analiza en tu navegador sin enviarlos a ningún sitio.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up04/laboratorio-a0402.html){ .md-button target="_blank" }

<iframe src="../../assets/up04/laboratorio-a0402.html"
        title="Laboratorio de audio y vídeo"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Ficha técnica | Averiguar con las herramientas las características de los dos originales. El laboratorio comprueba tus respuestas analizando los archivos. |
| 2. Entrevista | Exportar la entrevista en Opus y MP3 y escribir su transcripción. Se miden los canales, la tasa de bits, el volumen y los silencios. |
| 3. Tráiler | Comprimir el vídeo, escribir sus subtítulos y preparar su póster. Se comprueban el contenedor, los códecs, la resolución, la tasa de bits y la opción «optimizado para web». |
| 4. Calculadora 🎯 | Resolver cinco problemas de peso y tasa de bits con datos distintos para cada persona. |

## 5. Ficha técnica

Busca cada dato con las herramientas, no en el laboratorio:

- **Audio:** abre el WAV en Audacity. La frecuencia aparece en la parte inferior izquierda (**Frecuencia del proyecto**) y en el panel de la pista; el panel también indica si es estéreo o mono. La duración se ve en la regla de tiempo o seleccionando toda la pista.
- **Profundidad de bits del audio:** no utilices la que muestra Audacity. Al importar un audio, lo convierte a su formato de trabajo, normalmente *32 bits flotante*, y eso es lo que aparece en el panel de la pista. Para conocer la del archivo original, ábrelo en VLC y consulta **Herramientas › Información del códec**, o calcúlala con la velocidad de bits que aparece en las propiedades del archivo: `velocidad de bits (en bits por segundo) ÷ frecuencia (Hz) ÷ canales = bits`.
- **Vídeo:** abre el MP4 en HandBrake. Al cargarlo, la línea **Fuente** muestra su resolución, sus FPS y su duración.
- **Tasa de bits media del vídeo:** calcúlala a partir del peso y la duración: `MB × 8 ÷ segundos = Mbps`.

## 6. Entrevista

Sigue la práctica guiada del apartado 4.4 de la teoría:

1. Elimina los silencios del principio y del final.
2. Reduce el ruido de fondo.
3. Normaliza a `-1 dB`.
4. Mezcla a mono.
5. Exporta `entrevista-organizacion.opus` a `64 kbps` y `entrevista-organizacion.mp3` a `96 kbps`.

Después escribe la transcripción en el laboratorio. Puedes descargarla como `.txt` para guardarla en la carpeta `web`.

## 7. Tráiler

Sigue la práctica guiada del apartado 5.6 de la teoría con el ajuste **General › Fast 720p30**, comprobando:

- Formato **MP4** y **Optimizado para web** marcado, en la pestaña **Resumen**.
- Códec **H.264** con **Calidad constante** `RF 22` o `23`, en la pestaña **Vídeo**.
- Audio **AAC** a `128 kbps`, en la pestaña **Audio**.
- Nombre de salida: `festival-mediterraneo-trailer.mp4`.

### Subtítulos

Crea con tu editor el archivo `festival-mediterraneo-trailer.vtt` en la carpeta `web`. Reproduce el vídeo, anota cuándo empieza y termina cada frase, y escribe un bloque por frase (apartado 5.5):

```text
WEBVTT

00:00:00.500 --> 00:00:04.000
Bienvenidos al Festival Mediterráneo.

00:00:04.000 --> 00:00:08.500
Tres días de música junto al mar.
```

Al seleccionarlo en el laboratorio, los subtítulos aparecen sobre el vídeo del reto 3.1 para que compruebes que van sincronizados.

### Póster

1. En el reto 3.1 del laboratorio, reproduce el vídeo, páusalo en un fotograma representativo y pulsa **Capturar fotograma para el póster**. Se descarga un PNG a `1280 × 720 px`.
2. Ábrelo en Squoosh, elige **WebP** y ajusta la calidad hasta que pese menos de 100 KB.
3. Guárdalo como `festival-mediterraneo-trailer-poster.webp`.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que en la carpeta `web` tienes:

```text
entrevista-organizacion.opus
entrevista-organizacion.mp3
entrevista-organizacion.txt
festival-mediterraneo-trailer.mp4
festival-mediterraneo-trailer.vtt
festival-mediterraneo-trailer-poster.webp
```

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.02_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### Guardar los archivos en FestWeb

Estos archivos se incorporan a la ficha del evento en la A04.03, así que se guardan en tu repositorio:

1. En SourceTree, pulsa **Git Flow → Iniciar nueva funcionalidad** con el nombre `a04-02-entrevista-trailer`.
2. Copia la entrevista y su transcripción en `assets/audio`, y el tráiler, sus subtítulos y su póster en `assets/video`.
3. Añade a `assets/creditos.txt` una línea por cada archivo nuevo.
4. Confírmalos con un mensaje que explique el cambio, por ejemplo «Añadir la entrevista y el tráiler», y pulsa **Git Flow → Finalizar funcionalidad**.

Los originales y el proyecto de Audacity se quedan en `a0402/originales`, fuera del repositorio.

## 9. Errores que deben evitarse

- Exportar sin mezclar a mono: el archivo ocupa el doble sin ganar nada.
- Normalizar a `0 dB` o subir el volumen a mano hasta saturar: el sonido se distorsiona.
- Recortar tanto los silencios que se cortan palabras.
- Olvidar la opción «optimizado para web»: el vídeo no empieza hasta descargarse entero.
- Escribir los tiempos de los subtítulos con coma (`00:00:01,000`), como en el formato SRT: WebVTT usa punto.
- Poner frases tan largas en un subtítulo que no da tiempo a leerlas.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Cuánto ha bajado el peso de la entrevista y del tráiler respecto a los originales?
- ¿Se nota la diferencia entre la versión Opus y la MP3?
- ¿Qué valor de RF habéis usado? ¿Cómo cambia el resultado?
- ¿Qué ha costado más: la transcripción o los subtítulos? ¿Por qué son necesarios los dos?
