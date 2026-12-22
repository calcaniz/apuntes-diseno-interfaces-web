---
title: UP03. Diseño responsive, frameworks CSS y preprocesadores
---

# UP03. Diseño responsive, frameworks CSS y preprocesadores

Al terminar la UP02, FestWeb ya tiene una hoja de estilos ordenada, una paleta guardada en propiedades personalizadas y componentes reutilizables. Pero la hemos probado en una pantalla de ordenador. ¿Qué pasa si la abrimos en un móvil?

Lo más probable es que aparezca una barra de desplazamiento horizontal, que las tarjetas queden aplastadas y que los enlaces del menú se amontonen. Y más de la mitad de las visitas a una web de eventos llegan desde un teléfono.

En esta unidad haremos que FestWeb funcione bien en **cualquier anchura**: desde un móvil de 360 píxeles hasta un monitor de 1920. No crearemos una página distinta para cada dispositivo: escribiremos **una sola página** que reorganiza su contenido según el espacio que tiene.

> **Pregunta de partida:**  
> ¿Cómo conseguimos que una misma página se vea y se use bien en un móvil, una tableta y un ordenador, sin crear una versión para cada dispositivo?

## ¿Qué aprenderemos?

A lo largo de esta unidad aprenderemos a:

- Reconocer los problemas de una interfaz rígida y configurar el *viewport*.
- Crear contenedores, imágenes y textos que se adaptan al espacio disponible.
- Distribuir elementos en una dimensión con **Flexbox** y en dos dimensiones con **CSS Grid**.
- Aplicar la estrategia **mobile first** con *media queries* y elegir los puntos de ruptura a partir del contenido.
- Comprobar una interfaz en distintas anchuras con las herramientas del navegador.
- Construir una interfaz responsive con el framework **Bootstrap** y personalizarlo con la identidad de FestWeb.
- Organizar los estilos con el preprocesador **Sass** y compilarlos a CSS estándar.

!!! info "Idea clave"

    Una interfaz responsive no se limita a **encoger** los elementos: los **reorganiza**. Una tarjeta que en el ordenador comparte fila con otras dos, en el móvil ocupa toda la anchura. El contenido es el mismo; lo que cambia es su distribución.

!!! salto-pagina-pdf ""

## Resultado de aprendizaje

**RA02. Crea interfaces web homogéneas definiendo y aplicando estilos.**

En esta unidad se trabajarán los siguientes criterios de evaluación:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| **CE02-i** | Se han analizado y utilizado tecnologías y frameworks para la creación de interfaces web con un diseño responsive. |
| **CE02-j** | Se han analizado y utilizado preprocesadores de estilos para traducir estilos comunes a un código estándar y reconocible por los navegadores. |

Los criterios CE02-a a CE02-h, del mismo resultado de aprendizaje, se trabajaron en la UP02.

## Punto de partida

Para comenzar esta unidad deberás recordar de la UP02:

- Cómo enlazar una hoja de estilos externa y organizarla por secciones (apartado 2).
- Los selectores de clase, las pseudoclases y la nomenclatura BEM (apartados 3 y 7).
- La cascada: cuando dos reglas empatan en especificidad, gana la última (apartado 4).
- Las unidades `rem`, `%` y `px`, y las propiedades personalizadas de FestWeb (apartado 5).
- El modelo de caja y `box-sizing: border-box` (apartado 6).
- El inspector del navegador (apartado 8).

Trabajarás en tu repositorio `festweb-diw`, con la versión `v0.2.0` de la UP02, y la cerrarás con la versión `v0.3.0`.

## Organización de la unidad

La unidad se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos y termina con un resumen y una autoevaluación. Las sesiones 2, 3 y 4 acaban con una actividad práctica, y cada actividad parte del resultado de la anterior: al final de la unidad tendremos la portada de FestWeb completamente responsive.

| Sesión { .table-full-container .table-cl-secundario .table-bg-principal } | Apartados { .table-cl-secundario .table-bg-principal } | Actividad { .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **S1. De la interfaz rígida a la fluida** | 1. Fundamentos del diseño responsive · 2. Contenedores, recursos y textos adaptables | — | CE02-i |
| **S2. Composición con Flexbox y Grid** | 3. Flexbox · 4. CSS Grid | A03.01. De la interfaz rígida a la composición flexible | CE02-i |
| **S3. Mobile first** | 5. Mobile first, media queries y comprobación | A03.02. FestWeb mobile first | CE02-i |
| **S4. Frameworks y preprocesadores** | 6. Bootstrap · 7. Sass | A03.03. FestWeb con Bootstrap y Sass | CE02-i, CE02-j |

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Escribe los ejemplos y **cambia la anchura de la ventana** para ver qué hacen: el diseño responsive solo se entiende viéndolo moverse.
    3. Haz los recuadros **Práctica guiada** con el ordenador delante: son cortos y preparan la actividad de la sesión.
    4. Repasa el resumen y responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.

Necesitarás [Visual Studio Code](https://code.visualstudio.com/), un navegador actual (Chrome, Edge o Firefox) y, en la sesión 4, [Node.js](https://nodejs.org/) para instalar Sass. Todo es gratuito.

!!! salto-pagina-pdf ""
