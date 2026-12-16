---
title: Evaluación heurística
---

# 3. Evaluación heurística

Una **heurística** es una regla general que suele funcionar. En una **evaluación heurística**, varias personas con conocimientos de diseño revisan una web y anotan qué principios incumple. Es rápida, barata y no necesita usuarios.

## 3.1. Los diez principios de Nielsen

Los publicó Jakob Nielsen en 1994 y siguen siendo los más utilizados, porque no hablan de tecnología, sino de personas.

| Principio { .table-full-container .table-cl-secundario .table-bg-principal } | Qué pide { .table-cl-secundario .table-bg-principal } | Cómo falla en una web de entradas { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **1. Visibilidad del estado** | Que siempre se sepa qué está pasando. | Pulsas «Comprar» y no ocurre nada durante tres segundos. |
| **2. Relación con el mundo real** | Palabras y conceptos que la gente usa. | Un menú con «Universo» y «Experiencias 360». |
| **3. Control y libertad** | Salir, deshacer y volver atrás. | No se puede quitar un filtro sin recargar. |
| **4. Consistencia y estándares** | Lo mismo, siempre igual, y como en otras webs. | Fechas en tres formatos distintos. |
| **5. Prevención de errores** | Evitar el fallo antes de que ocurra. | Una fecha que se escribe a mano, sin decir el formato. |

!!! salto-pagina-pdf ""

| Principio { .table-full-container .table-cl-secundario .table-bg-principal } | Qué pide { .table-cl-secundario .table-bg-principal } | Cómo falla en una web de entradas { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **6. Reconocer antes que recordar** | No obligar a memorizar. | «Escribe el código que viste en la portada». |
| **7. Flexibilidad y eficiencia** | Que sirva a quien empieza y a quien tiene prisa. | Hay que pasar por cinco pantallas para repetir una compra. |
| **8. Diseño sencillo** | Solo lo necesario, con lo importante destacado. | Tres anuncios antes del primer evento. |
| **9. Ayudar con los errores** | Decir qué ha pasado y cómo se arregla. | «Se ha producido un error». |
| **10. Ayuda y documentación** | Ayuda breve, fácil de encontrar, donde hace falta. | Nadie explica qué es una «entrada de acompañante». |

!!! tip "Cinco preguntas para recordarlos"

    ¿Sé qué está pasando? (1) · ¿Lo entiendo? (2, 4, 8) · ¿Puedo arrepentirme? (3) · ¿Me ayuda a no equivocarme? (5, 6) · ¿Y si me equivoco o me pierdo? (9, 10). El 7 pregunta si es rápida para quien ya la conoce.

## 3.2. Cómo se hace

1. **Se fija el alcance:** qué páginas, qué tareas y para qué persona.
2. **Se recorre la web dos veces.** La primera, para entenderla completa. La segunda, con los diez principios delante.
3. **Cada persona trabaja sola.** Nielsen Norman Group recomienda entre **tres y cinco** evaluadores independientes: cada uno ve problemas que los demás no ven.
4. **Se ponen en común,** se eliminan los repetidos y se valora su gravedad.

Cada problema se anota con cuatro datos: **dónde** está, **qué** ocurre, **qué principio** incumple y **qué gravedad** tiene.

!!! salto-pagina-pdf ""

## 3.3. La gravedad

Nielsen propone una escala de 0 a 4:

| Nivel { .table-full-container .table-cl-secundario .table-bg-principal } | Significado { .table-cl-secundario .table-bg-principal } | Qué se hace { .table-cl-secundario .table-bg-principal } |
|:---:|---|---|
| **0** | No es un problema. | Nada. |
| **1** | Estético. | Se arregla si sobra tiempo. |
| **2** | Menor. | Prioridad baja. |
| **3** | Grave. | Prioridad alta. |
| **4** | Catástrofe. | Se arregla **antes** de publicar. |

Para decidir el número se combinan tres factores: la **frecuencia** (¿a cuántas personas les pasa?), el **impacto** (¿pueden superarlo?) y la **persistencia** (¿les molesta una vez o siempre?).

> **Principio 1 · Gravedad 4.** En `compra.html`, al pulsar «Pagar» no cambia nada durante tres segundos. Quien duda vuelve a pulsar y **compra dos veces**. **Propuesta:** desactivar el botón, mostrar «Procesando el pago…» y confirmar al terminar.

!!! salto-pagina-pdf ""

## 3.4. Cada documento, sus problemas

| Tipo de página { .table-full-container .table-cl-secundario .table-bg-principal } | Lo primero que hay que mirar { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Portada** | ¿Se entiende en cinco segundos qué ofrece y por dónde se empieza? |
| **Listado** | ¿Se puede filtrar, ordenar y comparar? ¿Qué pasa si no hay resultados? |
| **Ficha** | ¿Están a la vista los datos que deciden la compra? |
| **Formulario o compra** | ¿Pide solo lo necesario? ¿Previene y explica los errores? |
| **Artículo** | ¿Se puede ojear? ¿Los títulos resumen? |

## 3.5. Lo que no puede hacer

La evaluación heurística encuentra problemas **probables**. Quien evalúa conoce la web y sabe de diseño, así que puede señalar cosas que a nadie le molestan y pasar por alto las que sí. Por eso se completa con pruebas con personas (apartado 8).

!!! example "Práctica guiada · Primera evaluación"

    1. Elige la página de **un evento** de una web real y define la tarea: saber cuánto cuesta ir con dos niños.
    2. Recórrela una vez sin anotar nada.
    3. Vuelve a empezar con la tabla del apartado 3.1 y anota **cuatro** problemas, con sus cuatro datos.
    4. Busca también **dos aciertos**: principios que cumple bien.
    5. Compara tu lista con la de otra persona. ¿Cuántos problemas coinciden? ¿Cuántos solo ha visto una?

---

!!! salto-pagina-pdf ""

## Resumen de la sesión 1

- La usabilidad se mide con **eficacia, eficiencia y satisfacción**, para unas personas, un objetivo y un contexto concretos.
- La **accesibilidad** pregunta si cualquiera puede; la **usabilidad**, si es fácil; la **experiencia de usuario**, cómo es todo el recorrido.
- Los **estándares** hacen que la web funcione igual en todas partes y durante años. Las **convenciones** hacen que no haya que aprenderla.
- La gente espera que tu web funcione como las que ya conoce: es la **ley de Jakob**.
- La **evaluación heurística** usa los diez principios de Nielsen y una escala de gravedad de 0 a 4.
- Encuentra problemas probables. No sustituye a las pruebas con personas.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. Todas las personas consiguen comprar, pero tardan ocho minutos. ¿Qué parte de la usabilidad falla?"

    La **eficiencia**. La eficacia es buena, porque todas terminan (apartado 1.1).

??? question "2. Una web cumple el nivel AA de las WCAG. ¿Significa que es fácil de usar?"

    No. Significa que cualquier persona **puede** usarla. Puede seguir teniendo un menú confuso o demasiados pasos (apartado 1.2).

??? question "3. ¿Cómo se sirve a la vez a quien entra por primera vez y a quien entra cada día?"

    Mostrando lo básico y dejando lo avanzado a un paso: la **revelación progresiva** (apartado 1.3).

??? question "4. ¿Es obligatorio que el logotipo lleve al inicio?"

    No es un estándar, sino una **convención**. Conviene respetarla porque la gente lo espera (apartado 2.2).

??? question "5. ¿Por qué es mejor usar `<input type=date>` que un calendario propio?"

    Porque es un **estándar**: ya funciona con teclado, en el móvil y con lectores de pantalla, y cada persona ve el calendario que conoce (apartado 2.1).

??? question "6. El botón de compra se llama «Comprar», «Adquirir» y «Conseguir» en tres páginas. ¿Qué principio incumple?"

    El 4, **consistencia y estándares** (apartados 2.3 y 3.1).

??? question "7. Una persona no puede quitar un filtro sin recargar la página. ¿Qué principio falla?"

    El 3, **control y libertad** (apartado 3.1).

??? question "8. Un problema afecta a pocas personas, pero les cobra dos veces. ¿Qué gravedad tiene?"

    Un **4**. La frecuencia es baja, pero el **impacto** es enorme: se arregla antes de publicar (apartado 3.3).

??? question "9. ¿Por qué cada persona evalúa sola antes de la puesta en común?"

    Para que no se influyan. Cada una ve problemas que las demás no ven (apartado 3.2).

!!! salto-pagina-pdf ""
