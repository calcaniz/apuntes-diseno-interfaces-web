---
title: Errores frecuentes y prioridades
---

# 3. Errores frecuentes y prioridades

Conocer las pautas no basta: hay que saber **mirar** una página y decidir por dónde empezar.

## 3.1. Los seis errores que más se repiten

Cada año, la organización WebAIM analiza de forma automática un millón de páginas de inicio. En 2026 encontró errores en el **95,9 %**. Seis tipos suman el 96 % de los errores detectados:

| Error { .table-full-container .table-cl-secundario .table-bg-principal } | Páginas { .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } | Cómo se arregla { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|---|
| Texto con poco contraste | 83,9 % | 1.4.3 (AA) | Usar las combinaciones de la guía de estilo. |
| Imágenes sin texto alternativo | 53,1 % | 1.1.1 (A) | Escribir `alt`, también cuando va vacío. |
| Campos sin etiqueta | 51 % | 1.3.1 y 4.1.2 (A) | Un `<label>` para cada campo. |
| Enlaces vacíos | 46,3 % | 2.4.4 y 4.1.2 (A) | Texto o `alt` dentro del enlace. |
| Botones vacíos | 30,6 % | 4.1.2 (A) | Un nombre para los botones con icono. |
| Idioma sin indicar | 13,5 % | 3.1.1 (A) | `<html lang="es">`. |

Son errores sencillos. La mayoría se corrige con una línea de HTML o un color de la paleta.

*Fuente: [The WebAIM Million 2026](https://webaim.org/projects/million/).*

## 3.2. Analizar una página paso a paso

Una primera revisión se hace en unos diez minutos, sin instalar nada:

1. **Título.** ¿La pestaña del navegador dice qué página es?
2. **Encabezados.** ¿Hay un `h1`? ¿Forman un índice que se entiende?
3. **Imágenes.** ¿El texto alternativo aporta lo mismo que la imagen?
4. **Teclado.** ¿Se llega a todo? ¿Se ve el foco? ¿Se puede salir?
5. **Contraste.** ¿Se lee el texto, también sobre las fotografías?
6. **Zoom.** Al 200 % y al 400 %, ¿se pierde algo?
7. **Formularios.** ¿Cada campo dice qué se escribe? ¿Se entienden los errores?
8. **Multimedia y movimiento.** ¿Hay subtítulos? ¿Se puede pausar?

Para cada problema se anota **qué** falla, **dónde**, **a quién** afecta y **qué criterio** incumple.

!!! tip "Documentos distintos, problemas distintos"

    En una portada suelen fallar el contraste, los carruseles y los enlaces con imagen. En un formulario, las etiquetas y los errores. En un artículo largo, los encabezados. En un PDF, casi siempre falta la estructura completa. Por eso se revisa **una página de cada tipo**, y no cinco iguales.

## 3.3. Ordenar por prioridad

Una revisión puede dar cincuenta errores. No todos importan lo mismo. Para ordenarlos se combinan tres preguntas:

| Pregunta { .table-full-container .table-cl-secundario .table-bg-principal } | Más urgente { .table-cl-secundario .table-bg-principal } | Menos urgente { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **¿Qué nivel incumple?** | A | AAA |
| **¿Impide una tarea importante?** | Comprar la entrada. | Leer una curiosidad. |
| **¿En cuántas páginas está?** | En la cabecera, que se repite en todas. | En una sola ficha. |

Con las respuestas se clasifica cada error:

- **Crítico:** alguien no puede completar la tarea. Se corrige antes de publicar.
- **Importante:** puede, pero con mucha dificultad. Se corrige cuanto antes.
- **Menor:** molesta, pero no impide. Se planifica.

### Un ejemplo en FestWeb

| Error { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } | A quién afecta { .table-cl-secundario .table-bg-principal } | Prioridad { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|---|
| «Comprar entrada» es un `<div>` y no recibe el foco. | 2.1.1 (A) | Teclado, lector de pantalla, control por voz. | **Crítico** |
| El texto de las tarjetas tiene un contraste de 3,2:1. | 1.4.3 (AA) | Baja visión, móvil al sol. | **Importante** |
| La fotografía de un patrocinador repite el texto de al lado. | 1.1.1 (A) | Lector de pantalla: oye lo mismo dos veces. | **Menor** |

El tercero es de nivel A y aun así es menor: el nivel **orienta**, pero la decisión depende de lo que le ocurre a la persona.

!!! warning "Corregir en el origen"

    Si diez tarjetas tienen el mismo fallo, no hay diez errores: hay **uno**, en la plantilla o en el CSS del componente. Corregirlo allí arregla las diez.

!!! example "Práctica guiada · Comparar dos versiones de una página"

    El W3C mantiene una [demostración con la misma web en dos versiones](https://www.w3.org/WAI/demos/bad/): una con barreras (*inaccessible*) y otra corregida (*accessible*).

    1. Abre la **página de inicio con barreras** y sigue los ocho pasos del apartado 3.2.
    2. Anota al menos **cinco** problemas en una tabla con estas columnas: error, criterio, a quién afecta y prioridad.
    3. Abre la versión **corregida**. ¿Cómo ha resuelto cada uno?
    4. Analiza ahora otro tipo de página de la misma demostración, la **encuesta** (*Survey*). ¿Qué errores son distintos de los de la portada?
    5. Elige los dos errores que corregirías primero y justifícalo.

---

## Resumen de la sesión 1

- La barrera la crea el **diseño**, no la persona. Las mismas soluciones ayudan en situaciones permanentes, temporales y situacionales.
- En España, el **RD 1112/2018** obliga al sector público y la **Ley 11/2023**, a determinados servicios privados, como el comercio electrónico.
- Las **WCAG 2.2** tienen 4 principios (perceptible, operable, comprensible y robusto), 13 pautas y 86 criterios.
- Los niveles son **A**, **AA** y **AAA**, y se suman. Las normas piden **AA**: 55 criterios.
- **Seis errores** sencillos suman casi todos los que detectan las herramientas.
- Los errores se ordenan por su nivel, por la tarea que impiden y por las páginas a las que afectan. Se corrigen en el **origen**.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. Una persona con el brazo escayolado no puede arrastrar un mapa con el ratón. ¿Es un problema de accesibilidad?"

    Sí. Es una limitación **temporal**, y la solución (poder moverlo con botones) ayuda también a quien la tiene de forma permanente (apartados 1.2 y 2.5).

??? question "2. ¿Qué norma obliga a la web de un ayuntamiento? ¿Y a una tienda en línea con cien trabajadores?"

    Al ayuntamiento, el **RD 1112/2018**. A la tienda, la **Ley 11/2023** (apartado 1.4).

??? question "3. ¿Qué indica cada cifra del criterio 2.4.7?"

    El principio (2, operable), la pauta (2.4, navegable) y el criterio (7, foco visible) (apartado 2.1).

??? question "4. Una web cumple todos los criterios AA, pero falla uno de nivel A. ¿Qué nivel puede declarar?"

    **Ninguno.** Los niveles se suman: sin todos los A no se alcanza ni el A ni el AA (apartado 2.3).

??? question "5. Un informe antiguo habla de «errores de prioridad 2». ¿A qué equivale?"

    A lo que hoy pediríamos para el nivel **AA**. Es el vocabulario de las WCAG 1.0 (apartado 2.3).

??? question "6. ¿Por qué no tiene sentido decir que una web es «accesible al 90 %»?"

    Porque cada criterio se cumple o no se cumple, y hay que cumplirlos todos. Se indica la versión, el nivel y los criterios que fallan (apartado 2.4).

??? question "7. El menú, que está en todas las páginas, no funciona con teclado. La foto de una noticia no tiene `alt`. ¿Qué corriges primero?"

    El **menú**: impide navegar y está en todas las páginas. Los dos incumplen un criterio A, pero la consecuencia es muy distinta (apartado 3.3).

??? question "8. Una herramienta señala treinta errores de contraste iguales. ¿Cuántos arreglos hay que hacer?"

    Probablemente **uno**, en el CSS del componente que se repite (apartado 3.3).

!!! salto-pagina-pdf ""
