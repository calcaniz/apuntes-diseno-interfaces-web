---
title: UP01. Diseño centrado en el usuario
---

# UP01. Diseño centrado en el usuario: arquitectura, identidad visual y prototipado

Vamos a desarrollar **FestWeb**, un portal web para consultar eventos de música, deporte y cultura y comprar entradas. Antes de escribir una sola línea de HTML o CSS necesitamos responder a muchas preguntas: ¿quién va a usar FestWeb?, ¿qué quiere hacer?, ¿qué secciones tendrá?, ¿cómo pasará de una a otra?, ¿qué colores y tipografías transmiten el tono del festival?

Cuando estas decisiones se toman sobre la marcha, mientras se programa, el resultado suele ser una web desordenada que hay que rehacer varias veces. En esta unidad aprenderemos a **planificar** la interfaz: primero entender a las personas usuarias, después organizar la información y, por último, definir el aspecto visual y dibujarlo antes de programarlo.

> **Pregunta de partida:**  
> ¿Qué decisiones hay que tomar antes de programar una web para que resulte clara, coherente y fácil de usar?

## ¿Qué aprenderemos?

A lo largo de esta unidad aprenderemos a:

- Reconocer la interfaz como un medio de comunicación entre el sistema y las personas.
- Identificar las zonas y los componentes habituales de una interfaz web.
- Definir los objetivos de una web y los perfiles de sus usuarios.
- Organizar los contenidos con un inventario, un card sorting, un diagrama jerárquico y un mapa de navegación.
- Aplicar los principios de composición y jerarquía visual.
- Elegir colores y tipografías legibles y accesibles en pantalla.
- Crear wireframes y prototipos con herramientas de diseño.
- Definir una guía de estilo, plantillas y componentes reutilizables.

!!! info "Idea clave"

    Una buena interfaz no empieza en el código: empieza **entendiendo a las personas** que la van a usar. Cada decisión de diseño, desde el orden del menú hasta el color de un botón, debe poder justificarse pensando en ellas.

!!! salto-pagina-pdf ""

## Resultado de aprendizaje

**RA01. Planifica la creación de una interfaz web valorando y aplicando especificaciones de diseño.**

En esta unidad se trabajarán los siguientes criterios de evaluación:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| **CE01-a** | Se ha reconocido la importancia de la comunicación visual y sus principios básicos. |
| **CE01-b** | Se han analizado y seleccionado los colores y tipografías adecuados para su visualización en pantalla. |
| **CE01-c** | Se han analizado alternativas para la presentación de la información en documentos web. |
| **CE01-d** | Se ha valorado la importancia de definir y aplicar la guía de estilo en el desarrollo de una aplicación web. |
| **CE01-e** | Se han utilizado y valorado distintas tecnologías para el diseño de documentos web. |
| **CE01-f** | Se han creado y utilizado plantillas de diseño. |

## Punto de partida

Esta es la primera unidad del módulo, así que no necesitas conocimientos previos de diseño. Sí conviene que recuerdes de primer curso:

- La estructura básica de un documento HTML.
- Las etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<aside>` y `<footer>`.
- Cómo abrir las herramientas de desarrollo del navegador (`F12`).

## Organización de la unidad

La unidad tiene una duración de **28 horas** y se trabaja en **cuatro sesiones** a través del aula virtual. Cada sesión empieza con sus objetivos y termina con un resumen y una autoevaluación.

| Sesión { .table-full-container .table-cl-secundario .table-bg-principal } | Apartados { .table-cl-secundario .table-bg-principal } | Actividad { .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **S1. La interfaz web** | 1. La interfaz web · 2. Estructura y componentes | — | CE01-a, CE01-c |
| **S2. El usuario y la información** | 3. Diseño centrado en el usuario · 4. Arquitectura de la información · 5. Diagrama jerárquico y mapa de navegación | A01.01. Usuarios y arquitectura | CE01-c, CE01-e |
| **S3. Diseño visual** | 6. Fundamentos del diseño visual · 7. Color y tipografía | A01.02. Color y tipografía | CE01-a, CE01-b |
| **S4. Prototipado y guía de estilo** | 8. Wireframes y prototipos · 9. Guía de estilo, plantillas y componentes | A01.03. Guía de estilo y plantillas | CE01-d, CE01-e, CE01-f |

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan las actividades de la unidad.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.
    5. Realiza la actividad de la sesión en su laboratorio.

!!! info "Actividades encadenadas"

    Las tres actividades construyen un mismo proyecto. Cada laboratorio recoge el trabajo del anterior, desde el navegador o desde el **archivo del proyecto** (`FestWeb_UP01_Nombre_Apellido.json`) que se descarga al terminar cada actividad. Guarda siempre la última versión de ese archivo. Si te falta una actividad, puedes continuar con la versión del profesorado: el informe lo indicará.

Todas las herramientas que se utilizan son **gratuitas** y funcionan en el navegador: [diagrams.net](https://app.diagrams.net/), [Penpot](https://penpot.app/) y el [verificador de contraste de WebAIM](https://webaim.org/resources/contrastchecker/). Penpot solo necesita crear una cuenta.

!!! salto-pagina-pdf ""
