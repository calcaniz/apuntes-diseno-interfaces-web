---
title: A04.03. Ficha de evento de FestWeb
---

# A04.03. Ficha de evento de FestWeb

**Duración:** 50 minutos en clase y una tarea posterior  
**Modalidad:** Actividad **calificable**  
**Realización:** Sesión síncrona, después de la sesión 3, y tarea posterior individual  
**Entrega:** Informe PDF del laboratorio, ZIP del repositorio `festweb-diw` y captura de su historial, en Aules, en la fecha indicada en la tarea  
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

Trabaja en tu repositorio `festweb-diw`, con los archivos que guardaste en la A04.01 y la A04.02:

| Actividad { .table-full-container .table-cl-secundario .table-bg-principal } | Archivos que reutilizas { .table-cl-secundario .table-bg-principal } |
|---|---|
| A04.01 | Tres imágenes de tarjeta, la portada, el logotipo SVG y `creditos.txt`. |
| A04.02 | La entrevista en Opus y MP3, su transcripción, el tráiler, sus subtítulos y su póster. |

Si te falta algún archivo, prepáralo antes de empezar: el laboratorio de la actividad correspondiente sigue disponible.

Pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a04-03-ficha-evento`.

### La plantilla de la ficha

Descarga la plantilla y descomprímela fuera del repositorio:

[Descargar la plantilla de la ficha](../assets/up04/festweb-plantilla-a0403.zip){ .md-button .md-button--primary download }

Contiene dos archivos con el mismo sistema que la portada de la A03.03: Bootstrap como base y estilos propios en Sass.

| Archivo { .table-full-container .table-cl-secundario .table-bg-principal } | Qué es { .table-cl-secundario .table-bg-principal } |
|---|---|
| `evento.html` | La ficha del Festival Mediterráneo, con la cabecera de FestWeb, los textos, las tarjetas del programa y comentarios numerados del 1 al 6 donde van tus recursos. |
| `scss/_ficha.scss` | Los estilos propios de la ficha: portada, banner, audio, vídeo, datos y aviso. Usa tus variables y tu mixin de foco de la A03.03. |

Incorpóralos a tu repositorio:

1. Copia `evento.html` en la raíz de `festweb-diw` y `_ficha.scss` en la carpeta `scss`.
2. En `scss/estilos.scss`, añade `@use "ficha";` debajo de `@use "componentes";`.
3. Compila con `npx sass scss/estilos.scss assets/css/estilos.css --watch` y abre `evento.html` con Live Server.
4. Confirma los cambios con el mensaje «Incorporar la plantilla de la ficha de evento».

No necesitas cambiar los estilos, pero sí usar sus clases en los recursos que añadas: `portada`, `banner__imagen` y `tarjeta-evento__imagen card-img-top`.

!!! tip "Relación intermodular con DWEC"

    FestWeb es el mismo proyecto que trabajas en Desarrollo Web en Entorno Cliente, aunque cada asignatura tiene **su propio repositorio**:

    - En **DWEC** es la aplicación de Vue `festweb-vue`, con TypeScript, donde programas su comportamiento.
    - En **DIW** es `festweb-diw`, con HTML, Bootstrap y Sass, donde diseñas la interfaz y preparas sus recursos.

    No mezcles los dos repositorios: cada laboratorio espera su propia estructura. Lo que comparten es el festival, la guía de estilo y los recursos. Si quieres usar en DWEC las imágenes, el audio o el vídeo que prepares aquí, **cópialos** a la carpeta `public` de `festweb-vue`, por ejemplo en `public/imagenes`.

Al terminar, tu repositorio tendrá esta estructura (apartado 7.3):

```text
festweb-diw/
├── index.html                          ← la portada (UP02 y UP03)
├── componentes.html
├── evento.html                         ← la completas en esta actividad
├── package.json
├── scss/
│   ├── …
│   └── _ficha.scss                     ← viene en la plantilla
└── assets/
    ├── css/                            ← estilos.css, generada por Sass
    ├── img/
    │   ├── eventos/                    ← las tres tarjetas
    │   ├── portadas/                   ← la portada (WebP y AVIF o JPEG) y el banner
    │   └── iconos/                     ← logo-festweb.svg
    ├── audio/                          ← entrevista (.opus, .mp3) y transcripción (.txt)
    ├── video/                          ← tráiler (.mp4), subtítulos (.vtt) y póster (.webp)
    └── creditos.txt
```

!!! warning "Los originales no se guardan en el repositorio"

    `festweb-diw` contiene solo lo que se publicaría en la web y su código. Los originales y los proyectos de GIMP o Audacity se quedan en las carpetas `a0401`, `a0402` y `a0403`, fuera del repositorio.

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Presentación, descarga de la plantilla e incorporación al repositorio. |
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
3. Selecciona la carpeta de tu repositorio, `festweb-diw`. El laboratorio no lee `node_modules` ni las carpetas ocultas, como `.git`. El progreso y el código de la página se guardan en el navegador; los archivos no. Si recargas, vuelve a seleccionar la carpeta.
4. Si ya tienes un `evento.html` en tu carpeta, como el de la plantilla, el editor lo carga al seleccionarla. Al terminar, descarga el código con **Descargar evento.html** y guárdalo en `festweb-diw`. La vista previa usa tu `assets/css/estilos.css`: compila Sass antes de seleccionar la carpeta.

## 5. Banner animado

Sigue la práctica guiada del apartado 6.3:

1. Abre las tres tarjetas como capas en GIMP.
2. Da a cada capa una duración de `2000 ms` añadiendo `(2000ms)` al nombre.
3. Si quieres, genera fundidos con **Filtros › Animación › Mezclar**.
4. Exporta como `festival-mediterraneo-banner.webp`, marcando **Como animación** y **Bucle infinito**.
5. Guárdalo en `assets/img/portadas`. El proyecto de GIMP (`.xcf`) se queda en una carpeta `a0403`, fuera del repositorio.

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

- **Imágenes:** las de las tarjetas, con las clases `tarjeta-evento__imagen card-img-top`, al principio de cada `<article>`. Todas con `alt` descriptivo y con `width` y `height` reales. Las que van después de la portada, con `loading="lazy"`.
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

Antes de entregar, cierra la unidad en tu repositorio:

1. Confirma los últimos cambios y pulsa **Git Flow → Finalizar funcionalidad**.
2. Pulsa **Git Flow → Iniciar nueva versión** con el nombre `up04`, comprueba `index.html` y `evento.html` con Live Server y pulsa **Git Flow → Finalizar versión** con la etiqueta `v0.4.0`.
3. Haz una captura del gráfico de SourceTree en la que se vean las ramas de la UP04 y las etiquetas de las tres versiones.

Sube a la tarea de Aules:

1. El informe del laboratorio: `A04.03_Laboratorio_Nombre_Apellido.pdf`.
2. Tu repositorio comprimido: `A04.03_Nombre_Apellido.zip`, con la carpeta `festweb-diw` dentro. **Borra antes `node_modules`**: pesa mucho y se recupera con `npm install`.
3. La captura del historial.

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
- Entregar la carpeta `originales`, archivos de proyecto o `node_modules` dentro del ZIP.
- Modificar `assets/css/estilos.css` a mano: Sass lo sobrescribe en la siguiente compilación. Los cambios van en `scss/_ficha.scss`.
- Comprobar en el laboratorio sin haber compilado Sass: la vista previa usa el `estilos.css` generado.
- Olvidar añadir a `creditos.txt` los archivos nuevos (banner y versiones de 600 px).
