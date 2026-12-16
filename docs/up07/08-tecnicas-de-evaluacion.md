---
title: Técnicas para evaluar la usabilidad
---

# 7. Técnicas para evaluar la usabilidad

!!! abstract "Sesión 3 · Probar"

    **Apartados:** 7. Técnicas para evaluar · 8. La prueba con personas · 9. Periféricos, navegadores y tecnologías

    **Al terminar la sesión serás capaz de:**

    - Comparar técnicas de evaluación y elegir la adecuada.
    - Preparar una prueba con tareas bien escritas.
    - Moderar una prueba sin influir en el resultado.
    - Medir el éxito, el tiempo y la satisfacción.
    - Verificar la navegación con ratón, teclado, dedo y otros periféricos, en distintos navegadores.

    **Tiempo orientativo:** 1 h 45 min de lectura y práctica guiada.

No hay una técnica mejor que las demás. Cada una responde a **una pregunta distinta**.

## 7.1. Sin personas usuarias

| Técnica { .table-full-container .table-cl-secundario .table-bg-principal } | En qué consiste { .table-cl-secundario .table-bg-principal } | Cuándo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Evaluación heurística** (apartado 3) | Se revisa la web con los diez principios. | Al principio, para quitar lo evidente. |
| **Recorrido cognitivo** | Se hace una tarea paso a paso y se pregunta en cada uno: ¿sabría qué hacer?, ¿sabría que va bien? | Para una tarea nueva o complicada. |
| **Análisis de la competencia** | Se compara cómo lo resuelven otras webs. | Antes de diseñar. |
| **Herramientas automáticas** | Miden velocidad, HTML, accesibilidad. | Siempre, pero no miden si se entiende. |

Son rápidas y baratas. Encuentran problemas **probables**.

## 7.2. Con personas

| Técnica { .table-full-container .table-cl-secundario .table-bg-principal } | Qué averigua { .table-cl-secundario .table-bg-principal } | Personas { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|
| **Prueba con tareas** | Dónde se atascan y por qué. | 5 por grupo |
| **Prueba de cinco segundos** | Qué se entiende a primera vista. | 10 o más |
| ***Card sorting*** (UP01, apartado 4.3) | Cómo agrupan los contenidos. | 15 o más |
| **Prueba de árbol** (*tree testing*) | Si encuentran algo en el menú, sin diseño. | 30 o más |
| **Cuestionario** (SUS) | Cómo valoran la facilidad de uso. | 10 o más |
| **Entrevista** | Qué necesitan y qué les frustra. | 5 o más |

Los números son orientativos: para descubrir problemas bastan pocas personas; para comparar cifras hacen falta más.

!!! salto-pagina-pdf ""

## 7.3. Con datos de uso

Cuando la web ya está publicada, sus datos cuentan lo que hace la gente **de verdad**:

- **Analítica web:** qué páginas se visitan, en cuál se abandona, qué se busca y no se encuentra.
- **Mapas de calor:** dónde se pulsa y hasta dónde se baja.
- **Prueba A/B:** la mitad de las visitas ve una versión y la otra mitad, otra. Se queda la que funciona mejor. Necesita **muchas** visitas.

Los datos dicen **qué** ocurre, pero no **por qué**. Si el 60 % abandona en el formulario, hay que ver a alguien rellenarlo para entenderlo.

!!! warning "Medir también tiene normas"

    La analítica y los mapas de calor tratan datos de las personas. Muchas de estas herramientas necesitan **consentimiento** antes de activarse, y rechazar debe ser tan fácil como aceptar. Graba solo lo imprescindible y no recojas lo que se escribe en los formularios.

## 7.4. Cómo elegir

| Quiero saber… { .table-full-container .table-cl-secundario .table-bg-principal } | Técnica { .table-cl-secundario .table-bg-principal } |
|---|---|
| …si los nombres del menú se entienden, antes de programar. | Prueba de árbol. |
| …qué piensa la gente al ver la portada. | Cinco segundos. |
| …por qué nadie termina la compra. | Prueba con tareas. |
| …si la versión nueva gusta más que la anterior. | Cuestionario SUS en las dos. |
| …cuál de dos botones consigue más ventas. | Prueba A/B. |
| …si hay errores evidentes, hoy y sin presupuesto. | Evaluación heurística. |

Lo habitual es **combinar**: una evaluación heurística para limpiar lo evidente y, después, una prueba con personas para descubrir lo que no habíamos imaginado.

!!! example "Práctica guiada · El árbol de FestWeb"

    1. Escribe en un papel solo los nombres de tu menú, sin diseño ni logotipo.
    2. Pregunta a tres personas, una por una: «¿dónde mirarías para saber si se puede ir con perro?».
    3. Anota qué eligen y si dudan. No les digas si han acertado.
    4. Si dos o más se equivocan, cambia el nombre, no la pregunta.
    5. Compruébalo con una cuarta persona.

!!! salto-pagina-pdf ""
