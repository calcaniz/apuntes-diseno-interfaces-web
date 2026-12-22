---
title: UP05. Integración multimedia e interactividad web
---

# UP05. Integración multimedia e interactividad web

En la UP04 preparamos los recursos de FestWeb y los colocamos en la ficha del Festival Mediterráneo: portada, banner animado, tarjetas, entrevista y tráiler. La página ya tiene contenido, pero casi no responde: no se puede pausar el banner, ampliar una fotografía ni filtrar los eventos por categoría.

En esta unidad haremos que la interfaz se mueva y responda a la persona que la utiliza. También aprenderemos a decidir cuándo merece la pena hacerlo y a comprobar que funciona en navegadores distintos del nuestro.

> **Pregunta de partida:**  
> ¿Cómo podemos añadir vídeo, animación e interactividad a FestWeb para que aporten algo a quien la visita y funcionen en cualquier navegador?

## ¿Qué aprenderemos?

A lo largo de esta unidad aprenderemos a:

- Reconocer las tecnologías que permiten incluir contenido multimedia e interactivo, y elegir la adecuada.
- Identificar lo que necesita un navegador para reproducir ese contenido.
- Integrar vídeos, mapas y otros contenidos propios y externos en una página adaptable.
- Crear transiciones y animaciones con CSS.
- Utilizar herramientas gráficas para crear contenido animado e interactivo.
- Analizar y limpiar el código que generan esas herramientas.
- Añadir interactividad con HTML, CSS y un poco de JavaScript.
- Verificar el resultado en distintos navegadores y dispositivos.

!!! info "Idea clave"

    El movimiento y la interactividad son útiles cuando **ayudan a entender o a hacer algo**. Si solo decoran, cuestan peso, batería y atención. La página debe seguir sirviendo cuando no funcionan.

!!! salto-pagina-pdf ""

## Resultado de aprendizaje

**RA04. Integra contenido multimedia en documentos web valorando su aportación y seleccionando adecuadamente los elementos interactivos.**

En esta unidad se trabajarán los siguientes criterios de evaluación:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| **CE04-a** | Se han reconocido y analizado las tecnologías relacionadas con la inclusión de contenido multimedia e interactivo. |
| **CE04-b** | Se han identificado las necesidades específicas de configuración de los navegadores web para soportar contenido multimedia e interactivo. |
| **CE04-c** | Se han utilizado herramientas gráficas para el desarrollo de contenido multimedia interactivo. |
| **CE04-d** | Se ha analizado el código generado por las herramientas de desarrollo de contenido interactivo. |
| **CE04-e** | Se han agregado elementos multimedia a documentos web. |
| **CE04-f** | Se ha añadido interactividad a elementos de un documento web. |
| **CE04-g** | Se ha verificado el funcionamiento de los elementos multimedia e interactivos en distintos navegadores y dispositivos. |

## Punto de partida

Para comenzar esta unidad deberás recordar los contenidos trabajados anteriormente:

- Los componentes y sus estados: `:hover`, `:focus-visible` y `:active` (UP02).
- Las imágenes adaptables, las *media queries* y `prefers-reduced-motion` (UP03).
- Los códecs y contenedores, y las etiquetas `<picture>`, `<audio>` y `<video>` (UP04, apartados 5.2 y 7.5).
- La ficha `evento.html` que montaste en la A04.03: será la base de los ejemplos y las prácticas guiadas.

### Si no tienes la ficha de la UP04

Trabaja siempre que puedas con **tu propio** repositorio `festweb-diw`, con la versión `v0.4.0`. Si no lo tienes o está incompleto, descarga el proyecto base: es el repositorio tal como debería quedar al terminar la UP04, con la portada, el catálogo, la ficha del festival y todos sus recursos.

[Descargar el proyecto base de la UP05 (ZIP, 5 MB)](../assets/up05/festweb-base-up05.zip){ .md-button download="" }

1. Descomprime el ZIP. Dentro están la carpeta `festweb-diw` y un archivo `LEEME.txt`.
2. En SourceTree, crea un repositorio local sobre `festweb-diw`, confirma todos los archivos e inicializa Git Flow (UP02, A02.01).
3. Abre una terminal en `festweb-diw`, ejecuta `npm install` y deja Sass compilando: `npx sass scss/estilos.scss assets/css/estilos.css --watch`.
4. Abre `evento.html` con **Live Server**, no con doble clic.

```text
festweb-diw/
├── index.html, componentes.html
├── evento.html
├── scss/                   ← estilos propios en Sass: aquí añadirás los parciales de la unidad
└── assets/
    ├── css/estilos.css     ← generada por Sass: no se edita a mano
    ├── img/                ← tarjetas, portada, banner y logotipo
    ├── audio/              ← entrevista y transcripción
    ├── video/              ← tráiler, subtítulos, póster y vídeo de fondo
    └── creditos.txt
```

Incluye también dos recursos nuevos que aparecen en los ejemplos de esta unidad: el vídeo de fondo `portada-ambiente.mp4` (apartado 3.4) y la imagen `resumen-edicion-anterior.webp` (apartado 3.6). Si trabajas con tu propio repositorio, puedes copiarlos de aquí.

!!! warning "No sirve como entrega de la UP04"

    El proyecto base es un punto de partida para esta unidad. Las actividades de la UP04 se entregan con los archivos que has preparado tú.

### Cómo se trabaja en esta unidad

Como desde la A03.03, FestWeb usa **Bootstrap como base y estilos propios en Sass**. Los estilos nuevos de cada actividad van en su propio **parcial** de `scss/` (`_multimedia.scss`, `_animaciones.scss`, `_interaccion.scss` y `_plano.scss`), que se carga en `scss/estilos.scss` con `@use`. Los ejemplos de los apuntes están escritos en CSS: sirven tal cual dentro de un parcial.

Cada actividad empieza con una rama `feature/` en SourceTree y termina integrándose en `develop`. La unidad se cierra con la versión `v0.5.0` en la A05.04.

### Sobre el JavaScript

El JavaScript que usaremos es breve y se explica paso a paso. El lenguaje se estudia a fondo en Desarrollo Web en Entorno Cliente; aquí nos interesa **para qué** se usa en una interfaz.

## Organización de la unidad

La unidad se trabaja en **tres sesiones**, una por semana, a través del aula virtual. Cada sesión empieza con sus objetivos y termina con un resumen y una autoevaluación.

| Sesión { .table-full-container .table-cl-secundario .table-bg-principal } | Apartados { .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **S1. Integrar multimedia** | 1. Tecnologías · 2. El navegador · 3. Integración | CE04-a, CE04-b, CE04-e |
| **S2. Animar y analizar** | 4. Animaciones con CSS · 5. Herramientas gráficas · 6. Código generado | CE04-c, CE04-d, CE04-f |
| **S3. Interactuar y verificar** | 7. Interactividad con HTML y CSS · 8. Interactividad con JavaScript · 9. Verificación | CE04-f, CE04-g |

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad de la sesión.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.

Todas las herramientas que se utilizan son **gratuitas**. Algunas funcionan en el navegador y otras necesitan instalación: cada apartado lo indica.

!!! salto-pagina-pdf ""
