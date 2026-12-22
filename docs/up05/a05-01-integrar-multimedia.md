---
title: A05.01. Integrar multimedia en FestWeb
---

# A05.01. Integrar multimedia en FestWeb

**Duración:** 50 minutos  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 1  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE04-a, CE04-b y CE04-e

## 1. Objetivo

La ficha del Festival Mediterráneo ya tiene sus recursos, pero le falta contexto: no explica cómo llegar ni enseña cómo fue la edición anterior. En esta actividad añadiremos esos contenidos, propios y externos, y valoraremos si compensa lo que cuestan.

Al finalizar deberemos haber:

- Elegido la tecnología más sencilla para distintas necesidades.
- Averiguado qué formatos admite nuestro navegador y diagnosticado fallos habituales.
- Presentado el tráiler con su contexto, su pista de texto y una alternativa.
- Integrado un mapa y un vídeo externo sin perjudicar la carga ni la privacidad.
- Comprobado que la página se adapta al móvil y medido el coste del mapa.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con la versión `v0.4.0` de la UP04. Si no lo tienes, descarga el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }. Antes de empezar, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a05-01-integrar-multimedia`, y deja Sass compilando con `npx sass scss/estilos.scss assets/css/estilos.css --watch`.

!!! info "Si trabajas con tu propio repositorio"

    Para el reto 3.3 necesitas una imagen que represente el vídeo. Copia `resumen-edicion-anterior.webp` del proyecto base en `assets/img/eventos`, o utiliza una de tus tarjetas.

Herramientas: Visual Studio Code con **Live Server**, y Chrome, Edge o Firefox.

Al terminar, tu repositorio tendrá un archivo nuevo:

```text
festweb-diw/
├── evento.html                  ← lo amplías en esta actividad
├── scss/
│   ├── estilos.scss             ← con @use "multimedia";
│   └── _multimedia.scss         ← nuevo
└── assets/
    ├── css/estilos.css          ← la vuelve a generar Sass
    ├── img/
    ├── audio/
    ├── video/
    └── creditos.txt
```

## 3. Organización de la sesión

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 4 min | Presentación y preparación del repositorio. |
| 5 min | Bloque 1. ¿Qué tecnología? |
| 9 min | Bloque 2. Interroga al navegador. |
| 24 min | Bloque 3. Integra en la ficha. |
| 8 min | Bloque 4. ¿Compensa? y descarga del informe. |

El reto 3.5 «Subtítulos para personas sordas» es de **ampliación**: hazlo si terminas antes de tiempo.

## 4. Laboratorio

El laboratorio lee tu carpeta, muestra la página con tus archivos y comprueba cada reto. Los archivos no se envían a ningún sitio.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up05/laboratorio-a0501.html){ .md-button target="_blank" }

<iframe src="../../assets/up05/laboratorio-a0501.html"
        title="Laboratorio de integración multimedia"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. ¿Qué tecnología? | Elegir la opción adecuada para ocho necesidades de FestWeb. |
| 2. Interroga al navegador | Preguntarle qué formatos admite y encontrar la causa de seis incidencias. |
| 3. Integra en la ficha | Añadir el tráiler con su contexto, el mapa y la fachada, y adaptarlos a la pantalla. |
| 4. ¿Compensa? | Decidir entre contenido propio, incrustado o ninguno, y medir el coste del mapa. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. En el bloque 3 puedes trabajar de dos formas:
    - **En Visual Studio Code** (recomendada): guarda los cambios y vuelve a seleccionar la carpeta en el laboratorio.
    - **En el editor del laboratorio:** al terminar, descarga `evento.html` y `_multimedia.scss` y guárdalos en tu repositorio.

    En los dos casos, el laboratorio lee tu `scss/estilos.scss` y lo compila con tu parcial para montar la página. No hace falta que hayas compilado antes, pero sí que `estilos.scss` cargue el parcial.
3. Tras dos intentos fallidos podrás pedir una pista.
4. El progreso y el código se guardan en el navegador, pero los archivos no: si recargas la página, vuelve a seleccionar la carpeta.

## 5. Interroga al navegador

1. Abre el laboratorio **en una pestaña nueva** y, en ella, las herramientas de desarrollo (`F12`). Entra en la **Consola**.
2. Copia y ejecuta cada línea de la tabla del reto 2.1.
3. Anota la respuesta: `"probably"`, `"maybe"` o una cadena vacía (apartado 2.1).

No hay una respuesta única: depende del navegador y del ordenador. Por eso el laboratorio compara lo que escribes con lo que contesta el tuyo.

## 6. Integra en la ficha

### El tráiler con su contexto

Sustituye el `<video>` de tu página por un `<figure>` como el del apartado 3.1: pie con la **duración**, subtítulos y un enlace al archivo para los navegadores que no conocen la etiqueta.

### Cómo llegar

1. Crea una `<section>` al final de `<main>`, con un título `<h2>` «Cómo llegar».
2. En [OpenStreetMap](https://www.openstreetmap.org/), busca un recinto de tu localidad. Pulsa **Compartir**, elige **HTML** y copia el código.
3. Ajústalo: quita `style` y añade `title`, `loading="lazy"` y la clase `incrustado`.
4. Debajo, escribe la dirección y un enlace para abrir el mapa.

### La edición anterior, con fachada

1. Busca en YouTube el resumen de un festival o de un concierto **publicado en su canal oficial**.
2. Copia su identificador: los once caracteres que siguen a `v=` en la dirección.
3. Añade, antes de «Cómo llegar», una sección con la fachada del apartado 3.6. La imagen debe ser tuya o del proyecto base, no la miniatura de YouTube.

Por ahora, la fachada abre el vídeo en YouTube. En la sesión 3 haremos que se reproduzca dentro de la página.

### Adaptación a la pantalla

Crea el parcial `scss/_multimedia.scss`, cárgalo en `scss/estilos.scss` con `@use "multimedia";`, debajo de los otros `@use`, y escribe en él las reglas de los apartados 3.2 y 3.5. La página no necesita ningún `<link>` nuevo: Sass las incluye en `assets/css/estilos.css`. La fachada la diseñas tú: piensa en cómo se entiende que es un vídeo y en que se vea el foco.

El laboratorio abre tu página a `360 px` y a `1280 px` y **mide** el tráiler y el mapa.

## 7. ¿Compensa el mapa?

Con la página abierta en **Live Server**:

1. Abre el panel **Red** (*Network*) y marca **Inhabilitar caché**.
2. Recarga **sin desplazarte** y anota lo transferido, en la parte inferior del panel.
3. Baja hasta el mapa, espera a que se cargue y vuelve a anotarlo.
4. Activa la columna **Dominio** y cuenta a cuántos dominios distintos del tuyo se ha conectado.
5. Escribe tu conclusión con las preguntas del apartado 1.4.

!!! tip "Unidades y resultados"

    El laboratorio pide las cifras en MB: `850 kB` son `0,85`. Si el mapa se descarga sin desplazarte, la sección está cerca de la parte visible: el navegador se adelanta un poco para que no tengas que esperar. Explícalo en tu conclusión.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que:

- `evento.html` y `_multimedia.scss` están guardados en tu repositorio, con la misma versión que has comprobado en el laboratorio, y Sass ha vuelto a generar `assets/css/estilos.css`.
- El tráiler se reproduce con Live Server y muestra los subtítulos.
- El mapa tiene la dirección escrita debajo.
- El enlace de la fachada abre el vídeo correcto.
- Si has añadido alguna imagen, tiene su línea en `creditos.txt`.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A05.01_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### Guardar el trabajo

1. En SourceTree, confirma los cambios con un mensaje que explique lo que has hecho, por ejemplo «Integrar el tráiler, el mapa y la fachada».
2. Pulsa **Git Flow → Finalizar funcionalidad**.

En las próximas actividades añadiremos animaciones e interactividad a esta misma página.

## 9. Errores que deben evitarse

- Incrustar directamente el `<iframe>` de YouTube: se carga aunque nadie lo pida.
- Dejar un `<iframe>` sin `title`: un lector de pantalla no puede decir qué contiene.
- Enseñar el mapa sin escribir la dirección: si no carga, se pierde la información.
- Repetir en el `alt` de la fachada lo que ya dice el texto del enlace.
- Enlazar un vídeo subido por alguien que no tiene los derechos.
- Probar la página con doble clic en lugar de con Live Server.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Ha contestado lo mismo `canPlayType()` en todos los navegadores? ¿Qué formato cambia?
- ¿Cuánto ha aumentado lo transferido al aparecer el mapa? ¿A cuántos dominios se conecta?
- ¿Qué contenido externo habéis decidido no incluir en FestWeb, y por qué?

!!! salto-pagina-pdf ""
