---
title: Guía de estilo, plantillas y componentes
---

# 9. Guía de estilo, plantillas y componentes

Imagina que tres personas diseñan y programan FestWeb a la vez, sin ponerse de acuerdo. Al final, cada página tiene botones con esquinas distintas, cada una usa un azul ligeramente diferente y los títulos cambian de tamaño de una sección a otra. La web parece hecha a trozos, y lo está.

Para evitarlo, el diseño de interfaces usa tres herramientas: la **guía de estilo**, que fija las reglas; los **componentes**, que son las piezas que se repiten; y las **plantillas**, que organizan esas piezas en cada tipo de página.

## 9.1. La guía de estilo

La **guía de estilo** es el documento que recoge todas las decisiones visuales y de comportamiento de una web, para que todo el equipo las aplique igual. Funciona como un **contrato**: si está en la guía, se hace así.

Sus ventajas son:

- **Coherencia:** todas las páginas parecen parte de la misma web, aunque las hagan personas diferentes.
- **Mantenimiento:** si se cambia un color en la guía, se cambia en toda la web.
- **Rapidez:** quien programa no tiene que preguntar qué tamaño tiene un título o qué color lleva un botón: está escrito.

### Los tokens de diseño

La base de la guía son los **tokens de diseño**: valores con nombre que guardan cada decisión visual. En CSS se convierten en **variables**, como veremos en la UP02.

| Tipo de token { .table-full-container .table-cl-secundario .table-bg-principal } | Qué guarda { .table-cl-secundario .table-bg-principal } | En FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Color** | Los colores de la paleta, con su función (apartado 7.3). | `--color-principal: #50c9e9;` |
| **Tipografía** | Familias, tamaños, pesos e interlineados de la escala (apartado 7.5). | `font-family: "Poppins", Arial, sans-serif;` |
| **Espaciado** | Una serie fija de separaciones. Suelen ser múltiplos de `4 px` o `8 px`. | `--espacio-sm: 0.5rem;` (8 px), `--espacio-md: 1rem;` (16 px) |
| **Bordes** | El redondeo de las esquinas. | `--radio-md: 0.75rem;` |
| **Sombras** | Unos pocos niveles de elevación para tarjetas y ventanas. | Una sombra suave para las tarjetas de eventos. |

Usar una serie fija de espaciados (4, 8, 16, 24, 32 px…) en lugar de valores al azar hace que todas las separaciones encajen entre sí y que la página parezca ordenada.

La guía también define la **iconografía**: todos los iconos con el mismo estilo (de línea o rellenos), el mismo grosor y el mismo tamaño de caja.

### Componentes: variantes y estados

Documentar solo el aspecto de un componente no basta: hay que documentar también **cómo se comporta**. La guía describe cada componente con sus **variantes** (versiones para usos distintos) y sus **estados** (cómo cambia al interactuar).

!!! example "Componente botón de FestWeb"

    **Variantes**

    - **Principal:** la acción más importante de la pantalla. Relleno de color. Ejemplo: «Comprar entradas».
    - **Secundario:** acciones de apoyo. Solo con borde. Ejemplo: «Ver programa».
    - **Peligro:** acciones destructivas. Ejemplo: «Cancelar reserva».

    **Estados**

    - **Reposo:** el aspecto normal.
    - **Hover:** el puntero está encima. Cambia ligeramente de color.
    - **Foco:** se ha llegado con el teclado (`Tab`). Muestra un contorno bien visible: es imprescindible para quien navega sin ratón.
    - **Activo:** en el momento de pulsarlo.
    - **Desactivado:** la acción no está disponible. Aspecto apagado.
    - **Cargando:** la acción se está procesando. Muestra un indicador de espera.

### Normas de uso

Para que nadie interprete la guía a su manera, se añaden normas explícitas de **qué hacer** y **qué no hacer**:

- ✅ **Sí:** un solo botón principal en cada bloque o formulario, para que quede claro cuál es la acción importante.
- ❌ **No:** cambiar el color del texto de un botón para «que quede mejor» sin comprobar su contraste.

## 9.2. Componentes reutilizables

Un **componente** es una pieza de interfaz que se diseña una vez y se reutiliza en muchos sitios: un botón, una tarjeta de evento, la cabecera, el pie.

Las herramientas de diseño trabajan con un **componente principal** y sus **copias**. Si se modifica el principal, todas las copias se actualizan solas. Es la misma idea que, en código, aplicar una clase CSS a muchos elementos: se cambia la clase y cambian todos. Los componentes de diseño se convierten en componentes de código en la UP02 (apartado 7) y con Bootstrap en la UP03.

## 9.3. Plantillas

Una **plantilla** es la estructura común de un **tipo de página**: dónde van la cabecera, el contenido principal, la barra lateral y el pie, y qué componentes se usan en cada zona. Todas las páginas del mismo tipo comparten plantilla y solo cambia su contenido.

En FestWeb tendremos tres plantillas:

| Plantilla { .table-full-container .table-cl-secundario .table-bg-principal } | Objetivo { .table-cl-secundario .table-bg-principal } | Componentes principales { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Portada** | Descubrir eventos. | Imagen principal (*hero*), carruseles de eventos destacados y accesos a las categorías. |
| **Catálogo** | Buscar y comparar eventos. | Barra lateral de filtros (`<aside>`) y rejilla de tarjetas de eventos. |
| **Ficha del evento** | Comprar la entrada. | Galería, datos prácticos (fecha, lugar, precio) y llamada a la acción. |

Con solo tres plantillas se pueden construir cientos de páginas: una ficha por cada evento y un catálogo por cada categoría.

!!! example "Práctica guiada · Crear el componente botón en Penpot"

    Trabaja en el archivo de Penpot de la práctica anterior.

    1. Crea un rectángulo de unos `160 × 48 px` con el color `#213FC2` y esquinas redondeadas de `12 px` (en el panel derecho, **Radio**).
    2. Escribe encima el texto «Comprar entradas» en **Poppins**, `16 px`, peso `600` y color blanco. Centra el texto en el rectángulo.
    3. Selecciona los dos elementos y conviértelos en un **componente** con `Ctrl + K` (`Cmd + K` en Mac). Llámalo *Botón principal*.
    4. Coloca tres copias del componente en distintos tableros: arrástralo desde la pestaña **Recursos** del panel izquierdo.
    5. Vuelve al componente principal y cambia el radio a `24 px`. Comprueba que todas las copias se actualizan.
    6. Crea un segundo componente, *Botón secundario*, con fondo blanco, borde de `2 px` en `#213FC2` y texto en `#213FC2`.
    7. Comprueba con el verificador de contraste (apartado 7.4) que los dos botones cumplen el nivel AA.

---

## Resumen de la sesión 4

- Las pantallas se dibujan antes de programarlas, de menos a más detalle: **boceto, wireframe, mockup y prototipo**.
- Cada fase resuelve sus preguntas: primero la **estructura** en grises; después, el **aspecto visual**.
- El **prototipo interactivo** permite probar la navegación con personas reales antes de escribir código.
- **Penpot** es libre y gratuito; **Figma** es el más extendido en las empresas; **diagrams.net** sirve para diagramas, no para diseñar pantallas.
- La **guía de estilo** reúne los **tokens** (color, tipografía, espaciado, bordes, sombras), los **componentes** con sus variantes y estados, y las normas de uso.
- Los **componentes** son piezas reutilizables; las **plantillas** organizan esas piezas en cada tipo de página.

## Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. Quieres comprobar con cinco personas si encuentran el botón de compra. ¿Qué necesitas: un mockup o un prototipo interactivo?"

    Un prototipo interactivo, porque permite hacer clic y pasar de una pantalla a otra como en la web real. El mockup es una imagen estática (apartados 8.1 y 8.3).

??? question "2. ¿Por qué un wireframe de media fidelidad se hace en escala de grises?"

    Para centrarse en la estructura y la jerarquía sin que los colores distraigan, y porque así se cambia rápido si la estructura falla (apartados 8.1 y 8.2).

??? question "3. Tienes que dibujar el mapa de navegación de FestWeb y después diseñar sus pantallas. ¿Qué herramienta usarías para cada tarea?"

    diagrams.net para el mapa de navegación, porque está pensada para diagramas, y Penpot (o Figma) para las pantallas (apartado 8.4).

??? question "4. ¿Qué es un token de diseño? Pon un ejemplo de FestWeb."

    Un valor con nombre que guarda una decisión visual y que se reutiliza en toda la web. Por ejemplo, `--color-principal: #50c9e9;` o `--espacio-md: 1rem;` (apartado 9.1).

??? question "5. ¿Por qué es imprescindible documentar el estado de foco de un botón?"

    Porque es lo que indica dónde está el cursor a las personas que navegan con el teclado. Sin un foco visible no saben qué elemento van a activar (apartado 9.1).

??? question "6. ¿Qué ventaja tiene usar un componente en lugar de copiar y pegar el mismo botón en todas las pantallas?"

    Que al cambiar el componente principal se actualizan todas sus copias. Con copias sueltas habría que cambiarlas una por una y es fácil olvidarse alguna (apartado 9.2).

??? question "7. ¿Qué plantilla de FestWeb usaría la página «Conciertos de julio»? ¿Y la página del Festival Mediterráneo?"

    «Conciertos de julio» es un listado de eventos, así que usaría la plantilla de catálogo. El Festival Mediterráneo es un evento concreto, así que usaría la plantilla de ficha del evento (apartado 9.3).
