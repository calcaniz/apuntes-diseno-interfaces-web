---
title: UP06. Accesibilidad web y verificación WCAG
---

# UP06. Accesibilidad web y verificación WCAG

La ficha del Festival Mediterráneo ya tiene contenido, movimiento e interactividad. Funciona en nuestra pantalla y con nuestro ratón. ¿Y para quien no ve la pantalla, no puede usar el ratón, no oye el tráiler o se pierde con tantos elementos?

En esta unidad aprenderemos a detectar las barreras de una página, a corregirlas y a demostrar, con pruebas, qué nivel de accesibilidad cumple. Comprobaremos también que muchas de esas mejoras ayudan a que los buscadores la entiendan.

> **Pregunta de partida:**  
> ¿Cómo podemos saber, y demostrar, que cualquier persona puede usar FestWeb?

## ¿Qué aprenderemos?

A lo largo de esta unidad aprenderemos a:

- Reconocer las barreras de una web y a quién afectan.
- Interpretar las pautas WCAG: principios, criterios y niveles.
- Analizar la accesibilidad de páginas distintas y ordenar sus errores por prioridad.
- Corregir la estructura, los textos, los formularios y los elementos interactivos.
- Verificar el nivel alcanzado con herramientas automáticas y pruebas manuales.
- Comprobar la página con teclado, zoom, lectores de pantalla y varios navegadores.
- Mejorar la visibilidad de la web en los buscadores.

!!! info "Idea clave"

    La accesibilidad no es un añadido para unas pocas personas ni algo que se revisa al final. Es una parte de la **calidad** de la página, y casi siempre cuesta menos hacerla bien desde el principio que arreglarla después.

!!! salto-pagina-pdf ""

## Resultado de aprendizaje

**RA05. Desarrolla interfaces web accesibles, analizando las pautas establecidas y aplicando técnicas de verificación.**

En esta unidad se trabajarán los siguientes criterios de evaluación:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| **CE05-a** | Se ha reconocido la necesidad de diseñar webs accesibles. |
| **CE05-b** | Se ha analizado la accesibilidad de diferentes documentos web. |
| **CE05-c** | Se han analizado los principios y pautas de accesibilidad al contenido, así como los niveles de conformidad. |
| **CE05-d** | Se han analizado los posibles errores según los puntos de verificación de prioridad. |
| **CE05-e** | Se ha alcanzado el nivel de conformidad deseado. |
| **CE05-f** | Se han verificado los niveles alcanzados mediante el uso de test externos. |
| **CE05-g** | Se ha verificado la visualización del interfaz con diferentes navegadores y tecnologías. |
| **CE05-h** | Se han analizado y utilizado herramientas y estrategias que mejoren la visibilidad y la accesibilidad de los sitios y páginas web en los resultados de los buscadores. |

## Punto de partida

Para comenzar esta unidad deberás recordar los contenidos trabajados anteriormente:

- El contraste y los usos del color de FestWeb (UP01, apartado 7.4, y UP02, apartado 5.4).
- El diseño adaptable y `prefers-reduced-motion` (UP03).
- Los textos alternativos, la transcripción y los subtítulos (UP04).
- Los botones, `aria-pressed`, `role="status"` y la verificación en varios navegadores (UP05, apartados 8 y 9).

Trabajaremos sobre **tu repositorio `festweb-diw`**, con la versión `v0.5.0` de la UP05. Si no lo tienes, puedes usar el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }: contiene la ficha del festival sin las mejoras de esa unidad, y sirve para todas las prácticas guiadas.

Las actividades A06.01, A06.02 y A06.03 usan una web de práctica, `festweb-barreras`, que **no** forma parte de tu repositorio. Solo la A06.04 se hace en `festweb-diw`.

!!! tip "Las prácticas guiadas, en su propia rama"

    Algunas prácticas guiadas cambian tu `evento.html`, como el menú del apartado 6.5. Antes de la primera, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `up06-practicas`. Al terminar la unidad, finalízala si quieres conservar los cambios; si no, vuelve a `develop` y la A06.04 partirá de la ficha sin tocar.

!!! salto-pagina-pdf ""

## Organización de la unidad

La unidad se trabaja en **tres sesiones** a través del aula virtual. Cada sesión empieza con sus objetivos y termina con un resumen y una autoevaluación.

| Sesión { .table-full-container .table-cl-secundario .table-bg-principal } | Apartados { .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **S1. Reconocer y analizar** | 1. Por qué una web accesible · 2. Las pautas WCAG · 3. Errores y prioridades | CE05-a, CE05-b, CE05-c, CE05-d |
| **S2. Corregir** | 4. Estructura y contenido · 5. Formularios · 6. Teclado, foco y componentes | CE05-e |
| **S3. Verificar y posicionar** | 7. Herramientas de verificación · 8. Pruebas con personas y tecnologías · 9. Visibilidad en buscadores | CE05-e, CE05-f, CE05-g, CE05-h |

!!! tip "Cómo trabajar cada sesión"

    1. Lee los objetivos de la sesión.
    2. Estudia los apartados en orden. Los recuadros **Práctica guiada** se hacen con el ordenador delante: son cortos y preparan la actividad de la sesión.
    3. Repasa el resumen final.
    4. Responde la autoevaluación **antes** de abrir las soluciones. Si fallas una pregunta, vuelve al apartado indicado.

Todas las herramientas que se utilizan tienen una versión **gratuita** suficiente para la unidad.

!!! salto-pagina-pdf ""
