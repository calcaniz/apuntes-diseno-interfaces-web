---
title: UP02. CSS, selectores y estilos homogéneos
---

# UP02. CSS, selectores y estilos homogéneos

En la UP01 diseñamos FestWeb: decidimos su estructura, su paleta de colores, su tipografía y sus componentes, y lo dibujamos en wireframes y prototipos. Pero una guía de estilo es un documento: el navegador no puede leerla. Para que esas decisiones aparezcan en la pantalla necesitamos un lenguaje que el navegador entienda.

Ese lenguaje es **CSS**. Con él controlaremos los colores, las tipografías, los tamaños y los espacios de cada elemento. Y, sobre todo, aprenderemos a escribir las reglas **una sola vez** para que todas las páginas de FestWeb compartan la misma apariencia.

> **Pregunta de partida:**  
> ¿Cómo convertimos la guía de estilo de FestWeb en reglas que el navegador aplique igual en todas sus páginas?

## ¿Qué aprenderemos?

A lo largo de esta unidad aprenderemos a:

- Explicar la función de CSS y cómo lo usa el navegador para dibujar una página.
- Incorporar estilos en línea, en una hoja interna y en una hoja externa.
- Seleccionar elementos con selectores, combinadores, pseudoclases y pseudoelementos.
- Resolver conflictos entre reglas con la cascada, la herencia y la especificidad.
- Aplicar unidades, colores y propiedades tipográficas.
- Controlar el tamaño y los espacios de cada elemento con el modelo de caja.
- Crear componentes reutilizables y guardar la guía de estilo en propiedades personalizadas.
- Inspeccionar los estilos con el navegador y validar una hoja de estilos.

!!! info "Idea clave"

    En una web bien construida no se da estilo a los elementos uno a uno: se escriben **reglas reutilizables** que convierten cada decisión de la guía de estilo en código. Si una decisión cambia, se cambia en un solo sitio.

!!! salto-pagina-pdf ""

## Resultado de aprendizaje

**RA02. Crea interfaces web homogéneas definiendo y aplicando estilos.**

En esta unidad se trabajarán los siguientes criterios de evaluación:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| **CE02-a** | Se han reconocido las posibilidades de modificar las etiquetas HTML. |
| **CE02-b** | Se han definido estilos de forma directa. |
| **CE02-c** | Se han definido y asociado estilos globales en hojas externas. |
| **CE02-d** | Se han definido hojas de estilos alternativas. |
| **CE02-e** | Se han redefinido estilos. |
| **CE02-f** | Se han identificado las distintas propiedades de cada elemento. |
| **CE02-g** | Se han creado clases de estilos. |
| **CE02-h** | Se han utilizado herramientas de validación de hojas de estilos. |

Los criterios CE02-i y CE02-j, del mismo resultado de aprendizaje, se trabajan en la UP03.

## Punto de partida

Para comenzar esta unidad deberás recordar:

- La guía de estilo de FestWeb: paleta, tipografía, espaciados y componentes (UP01, apartados 7 y 9).
- La estructura de un documento HTML y sus etiquetas semánticas.
- Cómo abrir las herramientas de desarrollo del navegador (`F12`).
- Cómo trabajar con SourceTree y Git Flow, como en Desarrollo Web en Entorno Cliente. En la A02.01 crearás el repositorio `festweb-diw`, que ampliarás hasta el final del curso.

## Organización de la unidad

La unidad tiene una duración de **19 horas** y se trabaja en **cuatro sesiones**. Cada sesión empieza con sus objetivos y termina con un resumen y una autoevaluación. Tres de ellas acaban con una actividad práctica.

| Sesión { .table-full-container .table-cl-secundario .table-bg-principal } | Apartados { .table-cl-secundario .table-bg-principal } | Actividad { .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **S1. Primeros pasos con CSS** | 1. Introducción a CSS · 2. Incorporación y organización de estilos | — | CE02-a, CE02-b, CE02-c, CE02-d |
| **S2. Seleccionar y resolver conflictos** | 3. Selectores CSS · 4. Cascada, herencia y especificidad | A02.01. Laboratorio CSS | CE02-a, CE02-e, CE02-g |
| **S3. De la guía de estilo al componente** | 5. Unidades, color y tipografía · 6. Modelo de caja · 7. Componentes reutilizables | A02.02. De la guía de estilo al componente | CE02-e, CE02-f, CE02-g |
| **S4. Control de calidad** | 8. Inspección y validación | A02.03. Sistema de estilos y control de calidad | CE02-h |

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Escribe y prueba los ejemplos de código: el CSS se aprende escribiéndolo.
    3. Haz los recuadros **Práctica guiada** con el ordenador delante: son cortos y preparan la actividad de la sesión.
    4. Repasa el resumen y responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.

Necesitarás [Visual Studio Code](https://code.visualstudio.com/), un navegador actual y el [validador CSS del W3C](https://jigsaw.w3.org/css-validator/). Todo es gratuito.

!!! salto-pagina-pdf ""
