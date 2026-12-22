---
title: Importación, exportación e incorporación
---

# 7. Importación, exportación e incorporación

Un mismo recurso puede existir en varios formatos. La elección dependerá de su finalidad, del programa utilizado y del entorno donde se publicará. Una vez preparado, hay que organizarlo, revisarlo e incorporarlo a la página.

## 7.1. Importar, exportar y convertir

- **Importar:** abrir o incorporar un recurso en una herramienta. Por ejemplo, abrir varias fotografías como capas en GIMP.
- **Exportar:** guardar el recurso desde una herramienta en un formato determinado. Por ejemplo, exportar el proyecto de Audacity como `.opus`.
- **Convertir:** cambiar un recurso de un formato a otro. Por ejemplo, pasar un `.mov` a `.mp4` con HandBrake.

Los programas de edición guardan el trabajo en su **formato de proyecto** (`.xcf` en GIMP, `.aup3` en Audacity, `.mlt` en Shotcut), que conserva las capas, pistas y ajustes. Ese archivo es el que se edita; el que se publica es el **exportado**.

La conversión puede modificar la calidad, la transparencia, el tamaño o las características del archivo. Convertir un formato con pérdida en otro sin pérdida no recupera la calidad perdida: siempre que se pueda, se exporta desde el original (apartado 1.2).

### Resumen: formato según el recurso

| Recurso { .table-full-container .table-cl-secundario .table-bg-principal } | Formato habitual { .table-cl-secundario .table-bg-principal } | Motivo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Fotografía | WebP, AVIF o JPEG | Buena relación entre calidad y peso. |
| Logotipo e iconos | SVG | Escalable sin pérdida de calidad. |
| Imagen transparente | PNG, WebP o AVIF | Permite conservar la transparencia. |
| Audio para la web | Opus, MP3 o AAC | Tamaño reducido y buena compatibilidad. |
| Vídeo para la web | MP4 o WebM | Compatibilidad y compresión. |
| Subtítulos | WebVTT (`.vtt`) | Formato de subtítulos de la web. |
| Animación sencilla | WebP animado o GIF | Reproducción sencilla en la web. |
| Original para editar | Proyecto del programa, `WAV`, `FLAC`, `MOV` | Conserva toda la calidad y la información. |

## 7.2. Conversión automática con ffmpeg

Cuando hay que convertir muchos archivos, o hacerlo siempre con los mismos ajustes, es más rápido usar **ffmpeg**, un programa de línea de comandos que entiende prácticamente todos los formatos de audio, vídeo e imagen. HandBrake y muchos otros programas lo usan internamente.

!!! info "Para saber más"

    Este apartado es de ampliación. Las mismas conversiones pueden hacerse con Squoosh, Audacity y HandBrake.

```bash
# Entrevista en mono, Opus a 64 kbps
ffmpeg -i entrevista-original.wav -ac 1 -c:a libopus -b:a 64k entrevista-organizacion.opus

# Vídeo a 720p en MP4 (H.264 + AAC), optimizado para web
ffmpeg -i trailer-original.mov -vf scale=1280:-2 -c:v libx264 -crf 23 -c:a aac -b:a 128k -movflags +faststart festival-mediterraneo-trailer.mp4

# El mismo vídeo en WebM (VP9 + Opus)
ffmpeg -i trailer-original.mov -vf scale=1280:-2 -c:v libvpx-vp9 -crf 33 -b:v 0 -c:a libopus -b:a 96k festival-mediterraneo-trailer.webm
```

Cada opción corresponde a un ajuste que ya conoces: `-ac 1` es mono, `-b:a` la tasa de bits del audio, `scale=1280:-2` la anchura (la altura se calcula manteniendo la proporción), `-crf` la calidad constante y `-movflags +faststart` la opción «optimizado para web».

## 7.3. Nombres y organización

Los archivos deben utilizar nombres claros y consistentes.

Ejemplos:

```text
festival-mediterraneo-portada.webp
festival-mediterraneo-trailer.mp4
icono-musica.svg
entrevista-organizacion.opus
```

Es recomendable:

- Utilizar minúsculas.
- Separar las palabras con guiones.
- Evitar espacios, tildes, la letra ñ y otros caracteres especiales.
- Indicar el contenido del archivo.
- Mantener una estructura de carpetas organizada.

En FestWeb, los recursos publicados se organizan por tipo dentro de `assets`, en el repositorio `festweb-diw`. Los originales se guardan **fuera del repositorio**, porque no se publican:

```text
festweb-diw/
├── assets/
│   ├── img/
│   │   ├── eventos/        ← fotografías de las tarjetas
│   │   ├── portadas/
│   │   └── iconos/         ← logotipo e iconos SVG
│   ├── audio/              ← entrevistas y transcripciones
│   ├── video/              ← vídeos, pósteres y subtítulos
│   └── creditos.txt        ← procedencia y licencia de cada recurso
└── …                       ← páginas, scss y package.json

a0401/originales/           ← proyectos y archivos sin comprimir, fuera del repositorio
```

## 7.4. Comprobación final

Un recurso no está preparado simplemente porque se haya exportado. Antes de darlo por terminado, revisa esta lista:

- [ ] Se abre correctamente en el navegador.
- [ ] Mantiene la calidad necesaria para su finalidad.
- [ ] Su peso está dentro del objetivo (apartado 3.5).
- [ ] Conserva la transparencia, si la necesita.
- [ ] El formato es compatible con su finalidad.
- [ ] El nombre y la carpeta son correctos.
- [ ] Su licencia y atribución están anotadas en `creditos.txt`.
- [ ] Tiene su alternativa accesible: texto alternativo, transcripción o subtítulos.
- [ ] El original está guardado en `originales/`.

## 7.5. Incorporar los recursos en la página

Una vez preparados, los recursos se incorporan con HTML. Así es como el navegador aprovecha los formatos y versiones que hemos exportado.

### Imágenes con varios formatos: `<picture>`

```html
<picture>
  <source srcset="assets/img/eventos/festival-mediterraneo.avif" type="image/avif">
  <source srcset="assets/img/eventos/festival-mediterraneo.webp" type="image/webp">
  <img src="assets/img/eventos/festival-mediterraneo.jpg"
       alt="Público frente al escenario principal del Festival Mediterráneo al atardecer"
       width="1200" height="750" loading="lazy">
</picture>
```

- El navegador recorre las `<source>` en orden y usa **la primera que sabe mostrar**. Si no entiende ninguna, usa el `<img>`.
- `alt` describe la imagen para quien no puede verla. Si la imagen es solo decorativa, se deja vacío: `alt=""`.
- `width` y `height` indican las dimensiones reales. El navegador reserva el espacio antes de descargar la imagen y la página no «salta» al cargarse. Con el CSS de la UP03 (`max-width: 100%` y `height: auto`) la imagen sigue siendo adaptable.
- `loading="lazy"` retrasa la descarga hasta que la imagen se acerca a la zona visible. No se usa en la imagen de portada, que se ve nada más entrar.

### Imágenes en varios tamaños: `srcset` y `sizes`

```html
<img src="assets/img/eventos/festival-mediterraneo-800.webp"
     srcset="assets/img/eventos/festival-mediterraneo-800.webp 800w,
             assets/img/eventos/festival-mediterraneo-1600.webp 1600w"
     sizes="(min-width: 64em) 33vw, 100vw"
     alt="Público frente al escenario principal del Festival Mediterráneo al atardecer"
     width="1600" height="1000" loading="lazy">
```

- `srcset` ofrece varias versiones e indica la anchura real de cada una (`800w` = 800 px).
- `sizes` indica cuánto ocupará la imagen: un tercio de la pantalla (`33vw`) en escritorio, a partir de `64em`, y toda la anchura (`100vw`) en pantallas más pequeñas.
- Con esos datos y la densidad de la pantalla (apartado 3.3), el navegador **descarga solo la versión que necesita**.

!!! salto-pagina-pdf ""

### Audio

```html
<audio controls preload="none">
  <source src="assets/audio/entrevista-organizacion.opus" type="audio/ogg; codecs=opus">
  <source src="assets/audio/entrevista-organizacion.mp3" type="audio/mpeg">
</audio>
<p><a href="entrevista-organizacion.html">Leer la transcripción de la entrevista</a></p>
```

`controls` muestra el reproductor y `preload="none"` evita descargar el audio hasta que se pulsa el botón de reproducción.

### Vídeo

```html
<video controls width="1280" height="720" preload="metadata"
       poster="assets/video/festival-mediterraneo-trailer-poster.webp">
  <source src="assets/video/festival-mediterraneo-trailer.webm" type="video/webm">
  <source src="assets/video/festival-mediterraneo-trailer.mp4" type="video/mp4">
  <track kind="subtitles" src="assets/video/festival-mediterraneo-trailer.vtt"
         srclang="es" label="Español" default>
</video>
```

- Como con `<picture>`, el navegador usa la primera `<source>` que puede reproducir.
- `poster` es la imagen que se ve antes de reproducir. Se prepara como cualquier otra imagen: un fotograma representativo exportado en WebP.
- `<track>` enlaza los subtítulos (apartado 5.5).
- `preload="metadata"` descarga solo la duración y las dimensiones, no el vídeo entero.

!!! warning "Vídeos que se reproducen solos"

    Los navegadores solo permiten la reproducción automática (`autoplay`) si el vídeo está silenciado (`muted`). Si además dura más de 5 segundos, el usuario debe poder pausarlo (apartado 6.5), así que conviene mantener `controls`.

Las **animaciones** en WebP o GIF se incorporan como cualquier imagen, con `<img>` y su texto alternativo.

!!! salto-pagina-pdf ""