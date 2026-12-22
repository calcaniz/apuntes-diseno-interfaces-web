---
title: A04.03. Ficha de evento de FestWeb
---

# A04.03. Ficha de evento de FestWeb

**Duración:** 50 minutos en clase y una tarea posterior  
**Modalidad:** Actividad **calificable**  
**Realización:** Sesión síncrona, después de la sesión 3, y tarea posterior individual  
**Entrega:** Informe PDF del laboratorio y ZIP de la carpeta `festweb`, en Aules, en la fecha indicada en la tarea  
**Criterios evaluados:** CE03-d, CE03-e, CE03-f, CE03-g y CE03-h

## 1. Objetivo

Con todo lo preparado en la A04.01 y la A04.02, montaremos la página de detalle del Festival Mediterráneo: una ficha de evento que incorpora la portada, un banner animado, las tarjetas, la entrevista y el tráiler, organizada y lista para publicar.

Al finalizar deberemos haber:

- Creado una animación a partir de imágenes fijas.
- Incorporado imágenes, audio y vídeo en HTML con varios formatos y su alternativa accesible.
- Preparado versiones de distintos tamaños de una imagen y dejado que el navegador elija.
- Organizado los recursos y sus créditos para la entrega.
- Revisado los recursos con la guía de estilo de FestWeb.

## 2. Punto de partida

Necesitas las carpetas `web` de las actividades anteriores:

| Actividad { .table-full-container .table-cl-secundario .table-bg-principal } | Archivos que reutilizas { .table-cl-secundario .table-bg-principal } |
|---|---|
| A04.01 | Tres imágenes de tarjeta, la portada, el logotipo SVG y `creditos.txt`. |
| A04.02 | La entrevista en Opus y MP3, su transcripción, el tráiler, sus subtítulos y su póster. |

Si te falta algún archivo, prepáralo antes de empezar: el laboratorio de la actividad correspondiente sigue disponible.

### La plantilla de FestWeb

Descarga la plantilla y descomprímela. Contiene la carpeta `festweb` con la estructura de la entrega, la página `evento.html` con los textos y los huecos para tus recursos, y la hoja `estilos.css`.

[Descargar la plantilla de FestWeb](../assets/up04/festweb-plantilla-a0403.zip){ .md-button .md-button--primary download }

La hoja de estilos reúne lo que has visto en el curso:

| Parte de `estilos.css` { .table-full-container .table-cl-secundario .table-bg-principal } | De dónde viene { .table-cl-secundario .table-bg-principal } |
|---|---|
| Propiedades personalizadas: colores, espaciado y esquinas | Los tokens de la guía de estilo (UP01) llevados a CSS (UP02). |
| Botones, etiquetas, avisos y tarjetas | Los componentes reutilizables con nombres BEM (UP02). |
| Listado de tarjetas con `grid` y recursos con `max-width: 100%` | La composición y los recursos adaptables (UP03). |
| Estilos del móvil y `@media (min-width: 48rem)` | La estrategia *mobile first* (UP03). |

No necesitas cambiar los estilos, pero sí usar sus clases en los recursos que añadas: `portada`, `banner__imagen` y `tarjeta-evento__imagen`.

!!! info "La plantilla de todo el curso"

    Esta carpeta `festweb` no se volverá a crear: en la UP05 le añadirás multimedia e interactividad, en la UP06 la harás accesible y en la UP07 la probarás con personas. Guárdala bien.

!!! tip "Relación intermodular con DWEC"

    FestWeb es el mismo proyecto que trabajas en Desarrollo Web en Entorno Cliente, aunque cada asignatura tiene **su propia carpeta**:

    - En **DWEC** es la aplicación de Vue `festweb-vue`, con TypeScript y su propio repositorio de Git, donde programas su comportamiento.
    - En **DIW** es esta carpeta `festweb`, con HTML y CSS, donde diseñas la ficha y preparas sus recursos.

    No mezcles las dos carpetas: cada laboratorio espera su propia estructura. Lo que comparten es el festival, la guía de estilo y los recursos. Si quieres usar en DWEC las imágenes, el audio o el vídeo que prepares aquí, **cópialos** a la carpeta `public` de `festweb-vue`, por ejemplo en `public/imagenes`.

Copia tus archivos en la carpeta de la plantilla, con esta estructura (apartado 7.3):

```text
festweb/
├── evento.html                         ← la completas en esta actividad
└── assets/
    ├── css/
    │   └── estilos.css                 ← viene en la plantilla
    ├── img/
    │   ├── eventos/                    ← las tres tarjetas
    │   ├── portadas/                   ← la portada (WebP y AVIF o JPEG) y el banner
    │   └── iconos/                     ← logo-festweb.svg
    ├── audio/                          ← entrevista (.opus, .mp3) y transcripción (.txt)
    ├── video/                          ← tráiler (.mp4), subtítulos (.vtt) y póster (.webp)
    └── creditos.txt
```

!!! warning "Los originales no se entregan"

    `festweb` contiene solo lo que se publicaría en la web. Los originales y los proyectos de GIMP o Audacity se quedan fuera.

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Presentación, descarga de la plantilla y preparación de la carpeta `festweb`. |
| 12 min | Bloque 1. Banner animado. |
| 25 min | Bloque 2. Página `evento.html` (reto 2.1). |
| 8 min | Bloque 3. Entrega organizada. |

### Tarea posterior

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Reto 2.2. Tarjetas en varios tamaños. | 20 min |
| Bloque 4. Revisión de la guía de estilo y correcciones. | 30 min |
| Terminar lo que haya quedado pendiente en clase, descargar el informe y preparar el ZIP. | 10 min |

## 4. Laboratorio

El laboratorio comprueba el banner, el código de tu página y tu carpeta. La página se escribe en su editor, con una vista previa que usa tus archivos reales. Como en las actividades anteriores, los archivos no salen de tu ordenador.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up04/laboratorio-a0403.html){ .md-button target="_blank" }

<iframe src="../../assets/up04/laboratorio-a0403.html"
        title="Laboratorio de la ficha de evento"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Banner animado | Crear en GIMP un WebP animado con las tres tarjetas. Se leen del archivo los fotogramas, sus duraciones y el bucle. |
| 2. Página de evento | Escribir `evento.html` incorporando todos los recursos (reto 2.1) y, en la tarea posterior, añadir versiones de distintos tamaños de las tarjetas (reto 2.2). |
| 3. Entrega organizada | Comprobar la estructura, los nombres, los pesos, los metadatos y los créditos de tu carpeta. |
| 4. Guía de estilo | Valorar y justificar los seis puntos de la lista de coherencia, y corregir lo necesario. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se comprueba. Al comprobar, verás cuántas comprobaciones superas: **cuentan para la nota**, así que corrige y vuelve a comprobar.
2. Tras dos intentos podrás pedir una pista. Las pistas quedan registradas en el informe, pero no restan nota.
3. El progreso y el código de la página se guardan en el navegador; los archivos no. Si recargas, vuelve a seleccionar la carpeta.
4. Si ya tienes un `evento.html` en tu carpeta, como el de la plantilla, el editor lo carga al seleccionarla. Al terminar, descarga el código con **Descargar evento.html** y guárdalo en `festweb`.

## 5. Banner animado

Sigue la práctica guiada del apartado 6.3:

1. Abre las tres tarjetas como capas en GIMP.
2. Da a cada capa una duración de `2000 ms` añadiendo `(2000ms)` al nombre.
3. Si quieres, genera fundidos con **Filtros › Animación › Mezclar**.
4. Exporta como `festival-mediterraneo-banner.webp`, marcando **Como animación** y **Bucle infinito**.
5. Guárdalo en `assets/img/portadas`.

## 6. Página de evento

Parte del `evento.html` de la plantilla, en Visual Studio Code o en el editor del laboratorio. Los comentarios numerados del 1 al 6 indican qué falta y los ejemplos del apartado 7.5 muestran cómo hacerlo. Ten en cuenta:

- **Portada:** `<picture>` con la versión AVIF o WebP y un `<img class="portada">` de reserva. Es lo primero que se ve, así que no lleva `loading="lazy"`.
- **Banner:** como se mueve solo y se repite, necesita una alternativa para quien ha pedido a su sistema menos movimiento (apartado 6.5):

    ```html
    <picture>
      <source srcset="assets/img/eventos/festival-escenario-tarjeta.webp"
              media="(prefers-reduced-motion: reduce)">
      <img class="banner__imagen" src="assets/img/portadas/festival-mediterraneo-banner.webp"
           alt="Escenario, público y detalles del Festival Mediterráneo"
           width="1200" height="750" loading="lazy">
    </picture>
    ```

    Con esta preferencia activada, el navegador muestra la foto fija en lugar de la animación. Un botón de pausa necesitaría JavaScript: lo veremos en la UP05.

- **Imágenes:** las de las tarjetas, con la clase `tarjeta-evento__imagen`, al principio de cada `<article>`. Todas con `alt` descriptivo y con `width` y `height` reales. Las que van después de la portada, con `loading="lazy"`.
- **Entrevista:** `<audio controls>` con la versión Opus y la MP3, y un enlace a la transcripción.
- **Tráiler:** `<video controls>` con `poster`, el MP4 y los subtítulos en `<track>`.
- **Pie:** un enlace a `assets/creditos.txt`.

## 7. Tarea posterior

### Tarjetas en varios tamaños

1. Exporta cada tarjeta también a `600 × 375 px`, por ejemplo `festival-escenario-tarjeta-600.webp`, y guárdala en `assets/img/eventos`.
2. Añade a cada `<img>` de las tarjetas los atributos `srcset` y `sizes` (apartado 7.5):

    ```html
    <img src="assets/img/eventos/festival-escenario-tarjeta.webp"
         srcset="assets/img/eventos/festival-escenario-tarjeta-600.webp 600w,
                 assets/img/eventos/festival-escenario-tarjeta.webp 1200w"
         sizes="(min-width: 64em) 33vw, 100vw"
         alt="…" width="1200" height="750" loading="lazy">
    ```

3. Añade las nuevas versiones a `creditos.txt` y vuelve a seleccionar la carpeta en el laboratorio.

### Revisión de la guía de estilo

En el bloque 4 del laboratorio, valora cada punto de la lista de coherencia del apartado 8.4 y justifícalo con ejemplos de tus archivos. Si algún punto no se cumple, corrígelo antes de entregar y explica qué has cambiado. Por ejemplo: aclarar una foto más oscura que las demás, o recortar otra vez una imagen en la que se cortaba al artista.

## 8. Entrega

Sube a la tarea de Aules:

1. El informe del laboratorio: `A04.03_Laboratorio_Nombre_Apellido.pdf`.
2. Tu carpeta comprimida: `A04.03_Nombre_Apellido.zip`, con la carpeta `festweb` dentro.

!!! warning "Antes de comprimir"

    Vuelve a seleccionar la carpeta en el laboratorio, ejecuta las comprobaciones de los bloques 2 y 3 y descarga el informe **al final**. El informe y el ZIP deben corresponder a la misma versión de tu trabajo.

## 9. Evaluación

Esta actividad evalúa cinco criterios de la unidad. El CE03-a, el CE03-b y el CE03-c se evalúan en el examen.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } | Cómo se valora { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Banner animado | CE03-f | Proporción de comprobaciones superadas en el reto 1.1. |
| Página de evento | CE03-g | Proporción de comprobaciones superadas en el reto 2.1. |
| Tarjetas en varios tamaños | CE03-d | Proporción de comprobaciones superadas en el reto 2.2. |
| Entrevista y tráiler | CE03-e | Revisión del profesorado de los archivos de audio y vídeo incluidos en el ZIP. |
| Entrega organizada y créditos | CE03-g | Proporción de comprobaciones superadas en el reto 3.1. |
| Revisión de la guía de estilo | CE03-h | Valoración del profesorado con la rúbrica de la actividad. |

El profesorado te facilitará la rúbrica antes de empezar la actividad.

!!! info "Comprobación de la entrega"

    El profesorado comprobará que el ZIP corresponde al informe: los archivos, sus pesos y el código de `evento.html` deben coincidir. Si no coinciden, los apartados afectados se valorarán a partir de los archivos entregados.

## 10. Errores que deben evitarse

- Escribir las rutas con barras invertidas (`assets\img\…`) o con mayúsculas que no coinciden con el nombre del archivo.
- Poner `loading="lazy"` en la portada: retrasa la imagen más importante.
- Indicar en `width` y `height` unas medidas distintas de las reales: la imagen se deforma.
- Usar `kind="captions"` sin que el archivo describa también los sonidos: para este tráiler son `subtitles`.
- Entregar la carpeta `originales` o archivos de proyecto dentro del ZIP.
- Olvidar añadir a `creditos.txt` los archivos nuevos (banner y versiones de 600 px).
