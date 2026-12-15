---
title: Integración de contenido multimedia
---

# 3. Integración de contenido multimedia

En la UP04 vimos las etiquetas que incorporan los recursos (apartado 7.5). Ahora las integraremos en el diseño de la página: que se adapten a la pantalla, que tengan contexto y que convivan con contenidos de otras webs.

## 3.1. Un recurso con su contexto: `<figure>`

`<figure>` agrupa un recurso con su explicación, y `<figcaption>` es el pie:

```html
<figure class="recurso">
  <video class="recurso__video" controls width="1280" height="720" preload="metadata"
         poster="assets/video/festival-mediterraneo-trailer-poster.webp">
    <source src="assets/video/festival-mediterraneo-trailer.mp4" type="video/mp4">
    <track kind="subtitles" src="assets/video/festival-mediterraneo-trailer.vtt"
           srclang="es" label="Español" default>
    <a href="assets/video/festival-mediterraneo-trailer.mp4">Descargar el tráiler</a>
  </video>
  <figcaption>Tráiler del Festival Mediterráneo (30 segundos).</figcaption>
</figure>
```

- El pie indica la **duración**: así se sabe qué se va a encontrar antes de pulsar.
- El enlace de dentro de `<video>` solo lo ven los navegadores que no conocen la etiqueta.
- El pie no sustituye al `alt` de una imagen: el `alt` describe lo que se ve y el pie añade información para todo el mundo.

## 3.2. Vídeo adaptable

El vídeo se adapta igual que una imagen:

```css
.recurso {
  margin: 0;
}

.recurso__video {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radio-md);
}
```

Los atributos `width` y `height` del HTML dan la proporción, y el navegador reserva el hueco antes de descargar nada. Así la página no salta.

!!! salto-pagina-pdf ""

## 3.3. Las pistas de texto

`<track>` no sirve solo para traducir. El atributo `kind` indica qué contiene el archivo `.vtt`:

| `kind` { .table-full-container .table-cl-secundario .table-bg-principal } | Contenido { .table-cl-secundario .table-bg-principal } | Para quién { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `subtitles` | Los diálogos. | Quien oye, pero no entiende el idioma o ve el vídeo sin sonido. |
| `captions` | Los diálogos y los sonidos importantes: `[aplausos]`, `[música suave]`. | Personas sordas o con dificultades auditivas. |
| `chapters` | Los títulos de cada parte del vídeo. | Quien quiere ir directamente a una parte. |

Se pueden incluir varias pistas, por ejemplo en castellano, valenciano e inglés, con un `srclang` y un `label` distintos. Solo una lleva `default`.

## 3.4. Vídeo de fondo

Un vídeo corto y sin sonido puede sustituir a la fotografía de la portada:

```html
<video class="portada__video" autoplay muted loop playsinline
       poster="assets/img/portadas/festival-mediterraneo-portada.webp">
  <source src="assets/video/portada-ambiente.mp4" type="video/mp4">
</video>
```

Es vistoso, pero también el recurso más caro de la página. Antes de usarlo, comprueba que:

- [ ] Dura pocos segundos y pesa menos de 2 o 3 MB.
- [ ] No tiene pista de audio: se elimina al exportarlo.
- [ ] El `poster` funciona como portada por sí solo.
- [ ] Hay un **botón de pausa**, porque se mueve sin que nadie lo haya pedido (UP04, apartado 6.5). Lo programaremos en el apartado 8.4.
- [ ] El texto de encima tiene contraste suficiente en **todos** los fotogramas.

## 3.5. Contenido de otras webs: `<iframe>`

Un `<iframe>` muestra una página dentro de otra. Es la forma habitual de incluir vídeos de YouTube o Vimeo, mapas y reproductores de música.

### Un vídeo de YouTube

```html
<iframe class="incrustado"
        src="https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO"
        title="Resumen de la edición anterior del Festival Mediterráneo"
        width="1280" height="720"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture"
        allowfullscreen></iframe>
```

| Atributo { .table-full-container .table-cl-secundario .table-bg-principal } | Función { .table-cl-secundario .table-bg-principal } |
|---|---|
| `title` | Nombre del contenido. Es lo que anuncia un lector de pantalla: **obligatorio**. |
| `loading="lazy"` | Retrasa la carga hasta que se acerca a la zona visible. |
| `allow` | Permisos que le damos a la otra página. Concede solo los necesarios. |
| `allowfullscreen` | Permite verlo a pantalla completa. |
| `referrerpolicy` | Qué información de nuestra página recibe la otra. YouTube necesita conocer el origen para reproducir el vídeo. |

El dominio `youtube-nocookie.com` es el modo de **privacidad mejorada** de YouTube.

!!! salto-pagina-pdf ""

### Un mapa

En [OpenStreetMap](https://www.openstreetmap.org/), el botón **Compartir** genera el código de un mapa con licencia abierta:

```html
<iframe class="incrustado"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.3560%2C39.4500%2C-0.3360%2C39.4620&amp;layer=mapnik&amp;marker=39.4560%2C-0.3460"
        title="Mapa de situación del Festival Mediterráneo"
        width="800" height="450" loading="lazy"></iframe>
<p>
  Recinto del festival, Valencia.
  <a href="https://www.openstreetmap.org/?mlat=39.4560&amp;mlon=-0.3460#map=16/39.4560/-0.3460">Abrir el mapa en OpenStreetMap</a>
</p>
```

La dirección escrita y el enlace siguen ahí si el mapa no carga.

### Adaptarlo a la pantalla

Un `<iframe>` no conoce la proporción de su contenido, así que se la indicamos:

```css
.incrustado {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
  border-radius: var(--radio-md);
}
```

!!! salto-pagina-pdf ""

## 3.6. ¿Archivo propio o contenido incrustado?

| Aspecto { .table-full-container .table-cl-secundario .table-bg-principal } | Archivo propio con `<video>` { .table-cl-secundario .table-bg-principal } | Incrustado con `<iframe>` { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Preparación** | La hacemos nosotros: formatos, peso, subtítulos. | La hace la plataforma, que ofrece varias calidades. |
| **Apariencia** | Encaja con nuestra guía de estilo. | La de la plataforma, con su logotipo y sus recomendaciones. |
| **Privacidad** | No interviene nadie más. | La plataforma recibe datos de quien visita la página. |
| **Dependencia** | Ninguna. | Si se borra el vídeo o cambia el servicio, lo perdemos. |
| **Uso recomendado** | Vídeos cortos: tráileres, demostraciones. | Vídeos largos o ya publicados en la plataforma. |

!!! warning "Privacidad y licencias"

    Al cargar un `<iframe>` externo, la otra web conoce la dirección IP de la persona y puede guardar cookies. La normativa europea obliga a **informar** y, si se guardan cookies que no son imprescindibles, a **pedir permiso antes** de cargarlo.

    Además, que una plataforma permita incrustar un vídeo no demuestra que quien lo subió tuviera los derechos. Incrusta solo contenido de canales oficiales (UP04, apartado 2).

### La fachada: cargar solo si se pide

Un reproductor incrustado descarga mucho código aunque nadie lo pulse. La solución es mostrar primero una **fachada**: una imagen que parece el vídeo y enlaza con él.

```html
<a class="fachada" href="https://www.youtube.com/watch?v=ID_DEL_VIDEO"
   data-video="ID_DEL_VIDEO">
  <img src="assets/img/eventos/resumen-edicion-anterior.webp" alt=""
       width="1280" height="720" loading="lazy">
  <span class="fachada__texto">Ver el resumen de la edición anterior en YouTube</span>
</a>
```

Sin nada más, ya funciona: abre el vídeo en YouTube. En el apartado 8.6 haremos que, al pulsarla, el vídeo se cargue dentro de la página. Es un ejemplo de mejora progresiva (apartado 2.5).

!!! example "Práctica guiada · Cómo llegar al festival"

    Añade a tu `evento.html` una sección «Cómo llegar»:

    1. En OpenStreetMap, busca un recinto de tu localidad y centra el mapa.
    2. Pulsa **Compartir**, elige **HTML** y copia el código.
    3. Pégalo en la página. Elimina el atributo `style` que trae y añade `title`, `loading="lazy"` y la clase `incrustado`.
    4. Escribe debajo la dirección y el enlace para abrir el mapa.
    5. Comprueba que se adapta a `360 px` de anchura.
    6. En la pestaña **Red**, recarga sin desplazarte. ¿Se ha descargado el mapa? Baja hasta la sección y observa qué ocurre.

---

## Resumen de la sesión 1

- HTML aporta el contenido y controles que ya funcionan, CSS el aspecto y el movimiento, y JavaScript el comportamiento. Se elige **la opción más sencilla que resuelva la necesidad**.
- Un contenido multimedia se justifica si ayuda a entender, decidir o hacer algo.
- Lo que el navegador debe entender es el **códec**. La última `<source>` es siempre MP4 con H.264.
- Un vídeo solo puede empezar automáticamente si está **silenciado**, y nunca está garantizado.
- El servidor debe enviar el **tipo MIME** correcto. Las páginas se prueban con Live Server, no con doble clic.
- Un `<iframe>` necesita `title`, carga diferida y proporción. Tiene un coste en peso y **privacidad** que la fachada reduce.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. Queremos un plano del recinto en el que se pulse cada escenario. ¿SVG o Canvas? ¿Por qué?"

    **SVG.** Cada escenario es un elemento de la página: se le aplican CSS y eventos, puede recibir el foco del teclado y tener un nombre accesible. En Canvas solo hay píxeles (apartado 1.1).

??? question "2. Un compañero quiere usar una biblioteca de JavaScript para hacer un desplegable de preguntas frecuentes. ¿Qué le dirías?"

    Que HTML ya tiene `<details>` y `<summary>`, que hacen lo mismo sin descargar nada y funcionan con teclado. Se empieza por la opción más sencilla (apartado 1.3).

??? question "3. Un vídeo grabado con el móvil se ve en Safari y se queda en negro en otro navegador. ¿Cuál es la causa más probable y cómo se arregla?"

    Está comprimido con **H.265**, que no todos los navegadores y dispositivos admiten. Se arregla convirtiéndolo a MP4 con H.264 (apartado 2.1).

??? question "4. `canPlayType()` devuelve una cadena vacía. ¿Qué significa?"

    Que el navegador **no puede** reproducir ese formato (apartado 2.1).

??? question "5. Un vídeo tiene `autoplay`, pero no empieza solo. ¿Qué le falta probablemente?"

    El atributo `muted`: los navegadores bloquean la reproducción automática con sonido. También puede impedirla una preferencia de la persona usuaria o el ahorro de batería (apartado 2.2).

??? question "6. Los subtítulos no aparecen al abrir la página con doble clic, pero sí con Live Server. ¿Por qué?"

    Con doble clic la página se abre con `file://`, sin servidor, y el navegador bloquea la carga de la pista de texto (apartado 2.4).

??? question "7. ¿Qué atributo no puede faltar nunca en un `<iframe>` y para qué sirve?"

    `title`: es el nombre que anuncia un lector de pantalla para saber qué contiene (apartado 3.5).

??? question "8. ¿Qué ventajas tiene usar una fachada en lugar de incrustar directamente el vídeo?"

    La página carga más rápido y la plataforma externa no recibe datos hasta que la persona decide ver el vídeo. Y si falla JavaScript, el enlace sigue funcionando (apartado 3.6).

??? question "9. ¿Qué diferencia hay entre `subtitles` y `captions`?"

    `subtitles` contiene solo los diálogos. `captions` incluye también los sonidos importantes, para las personas que no pueden oírlos (apartado 3.3).

!!! salto-pagina-pdf ""
