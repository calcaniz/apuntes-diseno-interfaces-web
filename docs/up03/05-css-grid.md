---
title: Composición con CSS Grid
---

# 4. Composición con CSS Grid

Flexbox coloca elementos en **una** dirección. Cuando necesitamos controlar **filas y columnas a la vez**, como en un listado de tarjetas o en la estructura de una página, la herramienta es **CSS Grid**.

Grid es adecuado para:

- Listados de tarjetas y galerías.
- La estructura general de una página: cabecera, contenido, lateral y pie.
- Cualquier composición en la que los elementos deben alinearse tanto en horizontal como en vertical.

## 4.1. Contenedor y elementos de la cuadrícula

Igual que con Flexbox, Grid se activa en el elemento padre:

```html
<section class="listado-eventos">
  <article class="tarjeta-evento">…</article>
  <article class="tarjeta-evento">…</article>
  <article class="tarjeta-evento">…</article>
</section>
```

```css
.listado-eventos {
  display: grid;
}
```

`.listado-eventos` es el **contenedor de la cuadrícula** y sus hijos directos, los **elementos de la cuadrícula**. Con solo `display: grid` todavía no se nota nada: hay una única columna. Hay que definirlas.

## 4.2. Columnas, filas y la unidad `fr`

Las columnas se definen con `grid-template-columns`, escribiendo una medida por columna:

```css
.listado-eventos {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}
```

La unidad **`fr`** (*fracción*) reparte el espacio disponible. Aquí hay tres columnas de `1fr`: el espacio se divide en tres partes iguales.

Las fracciones pueden ser distintas y combinarse con otras unidades:

| Definición { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado { .table-cl-secundario .table-bg-principal } |
|---|---|
| `1fr 1fr 1fr` | Tres columnas iguales. |
| `2fr 1fr` | Dos columnas: la primera es el doble de ancha que la segunda. |
| `15rem 1fr` | Una columna fija de `15rem` y otra que ocupa todo lo demás. |
| `1fr` | Una sola columna que ocupa toda la anchura. |

Para no repetir, se usa la función `repeat()`: `repeat(3, 1fr)` equivale a `1fr 1fr 1fr`.

Las filas se definen igual, con `grid-template-rows`, aunque normalmente no hace falta: Grid crea las filas que necesita y cada una mide lo que su contenido más alto. Por eso **todas las tarjetas de una fila tienen la misma altura**.

La separación entre filas y columnas, como en Flexbox, se escribe con `gap`:

```css
.listado-eventos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--espacio-lg);
}
```

!!! salto-pagina-pdf ""

## 4.3. Cuadrículas que se adaptan solas

Tres columnas fijas son demasiadas para un móvil: cada tarjeta mediría unos 110 píxeles. Podemos dejar que Grid **calcule cuántas columnas caben**:

```css
.listado-eventos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: var(--espacio-lg);
}
```

Se lee de dentro hacia fuera:

- `minmax(16rem, 1fr)`: cada columna mide **como mínimo** `16rem` y **como máximo** `1fr` (se estira para repartir el sobrante).
- `repeat(auto-fit, …)`: crea **tantas columnas como quepan** con ese mínimo.

| Anchura del listado { .table-full-container .table-cl-secundario .table-bg-principal } | Columnas de 16rem (256 px) que caben { .table-cl-secundario .table-bg-principal } |
|---|---|
| 358 px (móvil) | 1 |
| 736 px (tableta) | 2 |
| 1200 px (escritorio) | 4, aunque con tres tarjetas solo se usan tres |

¡Sin una sola *media query*! El listado pasa de una a varias columnas por sí mismo.

!!! warning "Un detalle para pantallas muy estrechas"

    Si el listado mide menos de `16rem` (un móvil pequeño con la letra ampliada), la columna sigue midiendo `16rem` y se sale. La versión segura es:

    ```css
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    ```

    `min(100%, 16rem)` hace que el mínimo nunca supere la anchura del listado. Es la que usaremos en FestWeb.

### `auto-fit` o `auto-fill`

Hay una palabra parecida, `auto-fill`. La diferencia solo se nota cuando **sobra sitio**: si hay espacio para cuatro columnas pero solo tres tarjetas…

- con `auto-fill`, Grid crea la cuarta columna aunque esté vacía, y las tarjetas mantienen su tamaño;
- con `auto-fit`, Grid elimina la columna vacía y las tres tarjetas se estiran para ocupar toda la fila.

Para un listado de eventos, `auto-fit` suele quedar mejor. Si prefieres que todas las tarjetas tengan siempre el mismo tamaño, aunque haya pocas, usa `auto-fill`.

## 4.4. Colocar elementos en la cuadrícula

Grid numera las **líneas** que separan las columnas (y las filas), empezando por 1. Con tres columnas hay cuatro líneas: 1, 2, 3 y 4.

Un elemento puede ocupar varias columnas indicando dónde empieza y dónde termina:

```css
.tarjeta-evento--destacada {
  grid-column: 1 / 3;  /* de la línea 1 a la 3: dos columnas */
}
```

O, más cómodo, indicando cuántas columnas ocupa desde donde le toque:

```css
.tarjeta-evento--destacada {
  grid-column: span 2;
}
```

`grid-row` funciona igual con las filas. Y `grid-column: 1 / -1` significa «de la primera línea a la última»: ocupa toda la fila, sea cual sea el número de columnas.

!!! warning "Cuidado en pantallas pequeñas"

    Si la cuadrícula solo tiene una columna y un elemento pide `span 2`, Grid crea una segunda columna para él y aparece desbordamiento. Los elementos que ocupan varias columnas se activan solo cuando hay espacio, con una *media query* (apartado 5).

!!! salto-pagina-pdf ""

## 4.5. Áreas con nombre: la estructura de una página

Para la estructura general de una página, lo más claro es **dibujar** la cuadrícula con nombres. La propiedad `grid-template-areas` lo permite: cada cadena de texto es una fila y cada palabra, una celda.

Esta es la plantilla **Ficha del evento** que diseñamos en la UP01:

![La misma página con áreas de Grid: en el móvil, cabecera, principal, lateral y pie apilados; en el escritorio, dos columnas 2fr 1fr con principal y lateral una al lado de la otra](../assets/up03/areas-grid.svg){ .imagen-contenido }

```html
<body class="ficha">
  <header class="ficha__cabecera">…</header>
  <main class="ficha__principal">…</main>
  <aside class="ficha__lateral">…</aside>
  <footer class="ficha__pie">…</footer>
</body>
```

Primero, damos un nombre de área a cada elemento con `grid-area`:

```css
.ficha__cabecera { grid-area: cabecera; }
.ficha__principal { grid-area: principal; }
.ficha__lateral { grid-area: lateral; }
.ficha__pie { grid-area: pie; }
```

Después, en el contenedor, «dibujamos» dónde va cada área. En el móvil, una columna:

```css
.ficha {
  display: grid;
  grid-template-areas:
    "cabecera"
    "principal"
    "lateral"
    "pie";
  gap: var(--espacio-lg);
}
```

En una pantalla ancha, dos columnas en proporción 2 a 1. La cabecera y el pie ocupan las dos celdas de su fila porque repetimos su nombre:

```css
.ficha {
  grid-template-columns: 2fr 1fr;
  grid-template-areas:
    "cabecera  cabecera"
    "principal lateral"
    "pie       pie";
}
```

Para pasar de una distribución a otra solo hay que cambiar `grid-template-columns` y `grid-template-areas`: el HTML no se toca. En el apartado 5 veremos cómo aplicar la segunda solo cuando la pantalla sea ancha.

!!! info "Reglas de las áreas"

    - Todas las filas deben tener el mismo número de celdas.
    - Un área debe ser un **rectángulo**: no puede tener forma de L.
    - Un punto (`.`) indica una celda vacía.
    - Los espacios extra entre palabras no importan: úsalos para alinear el «dibujo» y que se lea mejor.

## 4.6. Alinear dentro de las celdas

Por defecto, cada elemento se estira para llenar su celda. Se puede cambiar:

| Propiedad { .table-full-container .table-cl-secundario .table-bg-principal } | Dónde se escribe { .table-cl-secundario .table-bg-principal } | Qué hace { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `justify-items` | Contenedor | Alinea todos los elementos en horizontal dentro de su celda. |
| `align-items` | Contenedor | Alinea todos los elementos en vertical dentro de su celda. |
| `place-items` | Contenedor | Abreviatura de las dos anteriores: `place-items: center;` |
| `justify-self` / `align-self` | Elemento | Lo mismo, para un único elemento. |

En un listado de tarjetas casi nunca se cambian: queremos que las tarjetas se estiren y tengan la misma altura.

!!! salto-pagina-pdf ""

## 4.7. ¿Flexbox o Grid?

No compiten: se usan juntos, cada uno para lo que hace mejor.

| Pregunta { .table-full-container .table-cl-secundario .table-bg-principal } | Flexbox { .table-cl-secundario .table-bg-principal } | Grid { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| ¿Cuántas dimensiones? | Una: fila **o** columna. | Dos: filas **y** columnas. |
| ¿Quién decide el tamaño? | El **contenido**: cada elemento mide lo que necesita. | La **cuadrícula**: los elementos se ajustan a sus celdas. |
| ¿Se alinean entre filas? | No: cada línea se reparte por su cuenta. | Sí: las columnas están alineadas en todas las filas. |
| En FestWeb | Cabecera, menú, botones, interior de la tarjeta. | Listado de tarjetas, estructura de la página. |

```css
/* Grid reparte las tarjetas */
.listado-eventos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--espacio-lg);
}

/* Flexbox organiza los botones dentro de cada tarjeta */
.tarjeta-evento__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espacio-sm);
}
```

!!! tip "Una pregunta para decidir"

    «¿Quiero que los elementos se alineen **en columnas** aunque estén en filas distintas?». Si la respuesta es sí, Grid. Si solo quiero ponerlos uno junto a otro, Flexbox.

## 4.8. Errores frecuentes

| Síntoma { .table-full-container .table-cl-secundario .table-bg-principal } | Causa habitual { .table-cl-secundario .table-bg-principal } |
|---|---|
| `grid-template-columns` no hace nada. | Falta `display: grid` en ese elemento. |
| Las columnas desbordan en el móvil. | Columnas con medida fija (`repeat(3, 380px)`) o `minmax()` sin `min(100%, …)`. |
| Un elemento crea una columna de más. | Tiene `grid-column: span 2` y la cuadrícula solo tiene una columna. |
| Las áreas no funcionan. | Un nombre está mal escrito, una fila tiene distinto número de celdas o un área no es rectangular. |
| Las tarjetas tienen la misma altura, pero los botones no están alineados. | Falta el `margin-top: auto` de las acciones (apartado 3.7). |

!!! example "Práctica guiada · La ficha del evento con áreas"

    1. Crea `evento.html` en el proyecto de FestWeb con la estructura del apartado 4.5. Copia en la cabecera la de `index.html` y rellena el resto con este contenido:
        - Principal: un `<h1>` «Festival Mediterráneo», una imagen con la clase `tarjeta-evento__imagen` y dos párrafos de descripción.
        - Lateral: «14 de julio · Valencia», el precio y un botón **Comprar entradas**.
        - Pie: «© FestWeb».
    2. Añade a `estilos.css` las reglas de `grid-area` y la versión de **una columna** de `.ficha`. Comprueba que las áreas aparecen apiladas.
    3. Abre el inspector. Junto a `<body class="ficha">` aparece la insignia **grid**. Púlsala: el navegador dibuja la cuadrícula. En la pestaña **Diseño** (*Layout*), activa **Mostrar nombres de áreas**.
    4. Añade la versión de **dos columnas** después de la primera. Observa en el inspector las líneas numeradas y los nombres de las áreas.
    5. Cambia el orden de las palabras de `grid-template-areas` para poner el lateral a la izquierda. ¿Has tenido que tocar el HTML?
    6. Estrecha la ventana hasta `390px`. La distribución de dos columnas no tiene sentido en un móvil: en el apartado 5 haremos que solo se aplique en pantallas anchas. De momento, **comenta** la segunda regla con `/* … */` y guarda.

---

## Resumen de la sesión 2

- **Flexbox** distribuye elementos en una dimensión. Se activa con `display: flex` en el padre y afecta a sus hijos directos.
- `flex-direction` elige el **eje principal**. `justify-content` actúa en el eje principal y `align-items`, en el transversal.
- `gap` separa los elementos y `flex-wrap: wrap` les permite pasar a otra línea en lugar de salirse.
- `flex: crecer encoger base` decide el tamaño de cada elemento. `margin-top: auto` empuja un elemento al final de un contenedor en columna.
- `order` cambia el orden visual, pero no el del HTML: úsalo con cuidado.
- **Grid** organiza filas y columnas. `fr` reparte el espacio, `repeat()` evita repetir y `gap` separa.
- `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` crea un listado que cambia de número de columnas sin *media queries*.
- `grid-template-areas` dibuja la estructura de una página con nombres; para reorganizarla no hace falta tocar el HTML.
- Flexbox para los componentes y su interior; Grid para los listados y la estructura de la página.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. Has puesto `display: flex` en el `<nav>`, pero los enlaces del menú, que están en `<ul><li><a>…</a></li>…</ul>`, siguen uno debajo de otro. ¿Por qué?"

    Porque Flexbox solo organiza los hijos directos del contenedor. El único hijo del `<nav>` es el `<ul>`. Hay que poner `display: flex` en el `<ul>`, que es el padre directo de los `<li>` (apartado 3.1).

??? question "2. Una columna flexible (`flex-direction: column`) tiene `justify-content: center` y `align-items: flex-end`. ¿Dónde quedan los elementos?"

    Centrados en vertical, porque con `column` el eje principal es vertical, y pegados a la derecha, porque `align-items` actúa en el eje transversal, que ahora es horizontal (apartados 3.2 y 3.3).

??? question "3. ¿Por qué es mejor `gap` que poner `margin-right` a cada enlace del menú?"

    Porque `gap` solo separa los elementos entre sí: no deja un margen sobrante después del último ni hay que anularlo. Además, funciona también entre líneas cuando los elementos pasan a otra línea (apartado 3.4).

??? question "4. ¿Qué significa `flex: 1 1 10rem` en un botón?"

    Que el botón parte de `10rem` de ancho, que puede crecer para ocupar el espacio sobrante y que puede encogerse si falta espacio (apartado 3.5).

??? question "5. En un listado, los botones de las tarjetas quedan a alturas distintas porque las descripciones tienen longitudes diferentes. ¿Cómo lo arreglas?"

    Convirtiendo la tarjeta y su contenido en contenedores flexibles en columna y dando `margin-top: auto` al grupo de acciones, que se queda con el espacio libre y baja al fondo (apartado 3.7).

??? question "6. ¿Cuántas columnas tendrá `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` en un listado de 600 píxeles? ¿Y en uno de 300?"

    Con letra de 16 px, `16rem` son 256 px. En 600 px caben dos columnas (512 px más la separación), y cada una se estira hasta unos 288 px (600 menos la separación de 24, entre dos). En 300 px cabe una sola (apartado 4.3).

??? question "7. ¿Qué diferencia hay entre `auto-fit` y `auto-fill` cuando hay sitio para cuatro columnas y solo tres tarjetas?"

    `auto-fill` mantiene la cuarta columna vacía y las tarjetas conservan su tamaño. `auto-fit` la elimina y las tres tarjetas se estiran para ocupar toda la fila (apartado 4.3).

??? question "8. Escribe `grid-template-areas` para una página con la cabecera arriba, el lateral a la izquierda y el principal a la derecha, y el pie abajo, con dos columnas."

    ```css
    grid-template-areas:
      "cabecera cabecera"
      "lateral  principal"
      "pie      pie";
    ```

    La cabecera y el pie repiten su nombre para ocupar las dos columnas (apartado 4.5).

??? question "9. ¿Usarías Flexbox o Grid para el menú de navegación? ¿Y para el listado de eventos?"

    Flexbox para el menú, porque es una sola fila de elementos que miden lo que su contenido. Grid para el listado, porque las tarjetas deben alinearse en filas y columnas (apartado 4.7).

!!! salto-pagina-pdf ""
