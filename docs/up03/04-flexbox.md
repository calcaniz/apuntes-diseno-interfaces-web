---
title: Composición con Flexbox
---

# 3. Composición con Flexbox

!!! abstract "Sesión 2 · Composición con Flexbox y Grid"

    **Apartados:** 3. Flexbox · 4. CSS Grid

    **Al terminar la sesión serás capaz de:**

    - Distinguir el contenedor flexible de sus elementos y el eje principal del transversal.
    - Distribuir y alinear elementos en una fila o una columna con Flexbox.
    - Controlar cuánto crece, se encoge y mide inicialmente cada elemento con `flex`.
    - Crear cuadrículas de filas y columnas con CSS Grid y colocar elementos en ellas.
    - Construir listados que cambian de número de columnas sin *media queries*.
    - Elegir entre Flexbox y Grid según el problema.
    - Inspeccionar contenedores Flexbox y Grid con las herramientas del navegador.

    **Tiempo orientativo:** 2 h 30 min de lectura y práctica guiada, más la actividad A03.01.

En la sesión anterior conseguimos que nada se saliera de la pantalla, pero todos los elementos siguen uno debajo de otro. Ahora toca **distribuirlos**: poner el menú en fila, alinear el logotipo con los enlaces, repartir los botones de una tarjeta…

**Flexbox** es el sistema de CSS para distribuir y alinear elementos **en una dimensión**: en una fila o en una columna. Es la herramienta adecuada para:

- Cabeceras y menús de navegación.
- Grupos de botones.
- Un icono junto a un texto.
- El interior de un componente, como una tarjeta.

## 3.1. Contenedor y elementos flexibles

Flexbox se activa con `display: flex` en el **elemento padre**:

```html
<nav class="navegacion" aria-label="Navegación principal">
  <a href="index.html">Inicio</a>
  <a href="eventos.html">Eventos</a>
  <a href="categorias.html">Categorías</a>
  <a href="contacto.html">Contacto</a>
</nav>
```

```css
.navegacion {
  display: flex;
}
```

`.navegacion` pasa a ser el **contenedor flexible** y sus cuatro enlaces, los **elementos flexibles**. Solo con esta línea, los enlaces se colocan en fila.

!!! warning "Solo afecta a los hijos directos"

    Flexbox organiza los hijos directos del contenedor. Si un enlace estuviera dentro de un `<li>` dentro de un `<ul>`, los elementos flexibles del `<nav>` serían el `<ul>`, no los enlaces. En ese caso, el contenedor flexible tendría que ser el `<ul>`.

## 3.2. Los dos ejes

Flexbox trabaja con dos ejes perpendiculares:

- **Eje principal**: la dirección en la que se colocan los elementos, uno tras otro.
- **Eje transversal**: la dirección perpendicular.

La propiedad `flex-direction` decide cuál es el eje principal:

![Dos contenedores flexibles: con row los elementos van en fila y el eje principal es horizontal; con column van en columna y el eje principal es vertical](../assets/up03/ejes-flexbox.svg){ .imagen-contenido }

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Eje principal { .table-cl-secundario .table-bg-principal } | Los elementos se colocan… { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `row` (por defecto) | Horizontal | De izquierda a derecha. |
| `column` | Vertical | De arriba abajo. |
| `row-reverse` | Horizontal | De derecha a izquierda. |
| `column-reverse` | Vertical | De abajo arriba. |

Entender los ejes es la clave de Flexbox, porque las propiedades de alineación no dicen «horizontal» o «vertical»: dicen **eje principal** o **eje transversal**. Si cambias `flex-direction`, cambia también lo que hacen.

!!! salto-pagina-pdf ""

## 3.3. Distribuir y alinear

Estas propiedades se escriben en el **contenedor**:

| Propiedad { .table-full-container .table-cl-secundario .table-bg-principal } | Qué hace { .table-cl-secundario .table-bg-principal } |
|---|---|
| `flex-direction` | Elige el eje principal. |
| `justify-content` | Reparte los elementos y el espacio sobrante **en el eje principal**. |
| `align-items` | Alinea los elementos **en el eje transversal**. |
| `flex-wrap` | Permite que los elementos pasen a otra línea. |
| `gap` | Separa los elementos. |

### `justify-content`: el eje principal

```css
.cabecera__contenido {
  display: flex;
  justify-content: space-between;
}
```

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado { .table-cl-secundario .table-bg-principal } |
|---|---|
| `flex-start` (por defecto) | Todos juntos al principio del eje. |
| `center` | Todos juntos en el centro. |
| `flex-end` | Todos juntos al final. |
| `space-between` | El primero al principio, el último al final y el espacio sobrante repartido entre ellos. |
| `space-evenly` | El mismo espacio entre todos los elementos y en los dos extremos. |

### `align-items`: el eje transversal

```css
.cabecera__contenido {
  display: flex;
  align-items: center;
}
```

Si el logotipo es más alto que los enlaces, `align-items: center` los centra verticalmente. Durante años, **centrar en vertical** fue uno de los problemas más complicados de CSS; con Flexbox son dos líneas.

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado { .table-cl-secundario .table-bg-principal } |
|---|---|
| `stretch` (por defecto) | Los elementos se estiran para ocupar todo el eje transversal. |
| `flex-start` / `flex-end` | Se pegan al principio o al final del eje transversal. |
| `center` | Se centran en el eje transversal. |
| `baseline` | Se alinean por la línea base del texto. Útil con textos de tamaños distintos. |

!!! info "Truco para recordarlo"

    **J**ustify va con el eje **principal**, el que marca la dirección. **A**lign va con el eje **transversal**. Si dudas, cambia el valor en el inspector y observa hacia dónde se mueven los elementos.

## 3.4. Separación y salto de línea

`gap` separa los elementos **solo entre ellos**, sin añadir espacio antes del primero ni después del último. Por eso es mejor que poner márgenes a cada elemento.

```css
.navegacion {
  display: flex;
  gap: var(--espacio-md);
}
```

Por defecto, Flexbox mete todos los elementos **en una sola línea** aunque no quepan: los encoge y, si no puede más, se salen del contenedor. Con `flex-wrap: wrap` pasan a la línea siguiente:

```css
.navegacion {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espacio-sm) var(--espacio-md);
}
```

Cuando `gap` tiene dos valores, el primero es la separación entre líneas y el segundo, entre elementos de la misma línea.

!!! salto-pagina-pdf ""

## 3.5. Cuánto mide cada elemento: `flex`

Las propiedades anteriores se escriben en el contenedor. La propiedad `flex` se escribe en los **elementos** y decide su tamaño. Combina tres valores:

```css
.tarjeta-evento__acciones .boton {
  flex: 1 1 10rem;
}
```

| Posición { .table-full-container .table-cl-secundario .table-bg-principal } | Propiedad { .table-cl-secundario .table-bg-principal } | Significado { .table-cl-secundario .table-bg-principal } | En el ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| 1.º | `flex-grow` | ¿Puede **crecer** para ocupar el espacio sobrante? `0` = no; `1` o más = sí, en esa proporción. | Sí. |
| 2.º | `flex-shrink` | ¿Puede **encogerse** si falta espacio? `0` = no; `1` = sí. | Sí. |
| 3.º | `flex-basis` | Su **tamaño de partida**, antes de crecer o encogerse. | `10rem`. |

Se lee: «cada botón parte de `10rem` y crece o se encoge según el espacio». Combinado con `flex-wrap: wrap`, si los dos botones no caben a `10rem`, el segundo baja a otra línea y ocupa toda la anchura.

Tres valores aparecen tanto que conviene reconocerlos:

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Significado { .table-cl-secundario .table-bg-principal } | Uso típico { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `flex: 1` | Crece y se encoge, partiendo de 0: todos los elementos con `flex: 1` miden lo mismo. | Columnas o botones iguales. |
| `flex: 0 0 auto` | Ni crece ni se encoge: mide lo que su contenido. | El logotipo de una cabecera. |
| `flex: 1 1 10rem` | Parte de un tamaño y se adapta. | Elementos que pasan de fila a columna según el espacio. |

Otras dos propiedades se escriben en un elemento concreto: `align-self`, que cambia la alineación transversal solo de ese elemento, y `order`, que cambia su posición visual.

!!! warning "`order` y la accesibilidad"

    `order` cambia el orden **visual**, pero no el del HTML. Quien navega con el teclado o con un lector de pantalla sigue el orden del HTML, así que puede saltar de un sitio a otro de forma desconcertante. Si el orden importa, cámbialo en el HTML.

## 3.6. La cabecera de FestWeb

```html
<header class="cabecera">
  <div class="contenedor cabecera__contenido">
    <a class="logotipo" href="index.html">FestWeb</a>

    <nav class="navegacion" aria-label="Navegación principal">
      <a href="index.html">Inicio</a>
      <a href="eventos.html">Eventos</a>
      <a href="categorias.html">Categorías</a>
      <a href="contacto.html">Contacto</a>
    </nav>

    <a class="boton boton--principal" href="acceso.html">Acceder</a>
  </div>
</header>
```

```css
.cabecera {
  background-color: var(--color-superficie);
  border-bottom: 2px solid var(--color-principal);
}

.cabecera__contenido {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--espacio-md);
  padding-block: var(--espacio-md);
}

.logotipo {
  flex: 0 0 auto;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-texto);
  text-decoration: none;
}

.navegacion {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espacio-sm) var(--espacio-md);
}

.navegacion a {
  padding: var(--espacio-sm);
  color: var(--color-texto);
}
```

Fíjate en que hay **dos contenedores flexibles anidados**: `.cabecera__contenido` reparte sus tres bloques (logotipo, navegación y botón), y `.navegacion` reparte sus cuatro enlaces. Un elemento puede ser a la vez elemento flexible de su padre y contenedor flexible de sus hijos.

El relleno de los enlaces (`var(--espacio-sm)`) amplía la zona que se puede pulsar: en un móvil, una zona de pulsación pequeña hace que se toque el enlace equivocado.

!!! salto-pagina-pdf ""

## 3.7. Tarjetas con los botones abajo

En un listado, unas tarjetas tienen descripciones más largas que otras, y los botones quedan a alturas distintas. Flexbox lo resuelve en columna:

```css
.tarjeta-evento {
  display: flex;
  flex-direction: column;
}

.tarjeta-evento__contenido {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.tarjeta-evento__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espacio-sm);
  margin-top: auto;
}

.tarjeta-evento__acciones .boton {
  flex: 1 1 10rem;
}
```

- La tarjeta y su contenido se organizan en columna.
- `flex: 1` hace que el contenido ocupe toda la altura disponible de la tarjeta.
- `margin-top: auto` en las acciones se queda con todo el espacio libre que hay encima, así que empuja los botones al fondo.

Cuando las tarjetas estén en una cuadrícula (apartado 4), todas las de una fila tendrán la misma altura y sus botones quedarán alineados.

## 3.8. Errores frecuentes

| Síntoma { .table-full-container .table-cl-secundario .table-bg-principal } | Causa habitual { .table-cl-secundario .table-bg-principal } |
|---|---|
| `justify-content` no hace nada. | Está en un elemento que no tiene `display: flex`, o no hay espacio sobrante que repartir. |
| Quería centrar en vertical y se ha centrado en horizontal. | He confundido los ejes: con `flex-direction: column`, `justify-content` actúa en vertical. |
| Los elementos se salen del contenedor. | Falta `flex-wrap: wrap`, o tienen una anchura fija. |
| Hay un hueco antes del primer elemento. | He usado márgenes en lugar de `gap`. |
| Los enlaces de un `<ul>` no se ponen en fila. | `display: flex` está en el `<nav>`, pero los enlaces no son sus hijos directos. |

!!! example "Práctica guiada · Maquetar la cabecera con Flexbox"

    Trabaja en el proyecto de FestWeb.

    1. Copia el HTML de la cabecera del apartado 3.6 en `index.html`, justo después de `<body>`, y añade las reglas a la sección de componentes de `estilos.css`.
    2. Abre la página y pulsa `F12`. En la pestaña **Elementos**, junto a `<div class="contenedor cabecera__contenido">` aparece la insignia **flex**. Púlsala: el navegador dibuja los elementos flexibles y el espacio entre ellos.
    3. En el panel **Estilos**, junto a `display: flex` hay un icono con cuadrados. Ábrelo: es el **editor de Flexbox**. Prueba los valores de `justify-content` y `align-items` y observa el resultado. Después, vuelve a dejarlos como estaban.
    4. Cambia `flex-direction` a `column` desde el editor. ¿Hacia dónde actúa ahora `justify-content`? ¿Y `align-items`?
    5. Activa el modo dispositivo y estrecha la página poco a poco. ¿Qué bloque baja primero a otra línea? ¿Por qué?
    6. Desmarca `flex-wrap: wrap` en el panel **Estilos** y repite. ¿Qué ocurre ahora a `360px`?
    7. Vuelve a marcarlo. Guarda los cambios: la cabecera es la base de la actividad A03.01.

!!! salto-pagina-pdf ""
