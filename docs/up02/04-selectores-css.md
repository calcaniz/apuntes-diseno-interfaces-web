---
title: Selectores CSS
---

# 3. Selectores CSS

!!! abstract "Sesión 2 · Seleccionar y resolver conflictos"

    **Apartados:** 3. Selectores CSS · 4. Cascada, herencia y especificidad

    **Al terminar la sesión serás capaz de:**

    - Seleccionar elementos por etiqueta, clase, identificador y atributo.
    - Usar combinadores para seleccionar elementos según su posición en el DOM.
    - Aplicar estilos a estados con pseudoclases y a partes de un elemento con pseudoelementos.
    - Leer un selector complejo y sustituirlo por uno más sencillo.
    - Predecir qué regla gana cuando varias afectan al mismo elemento.
    - Calcular la especificidad de un selector y comprobarla en el inspector.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada, más la actividad A02.01.

Antes de aplicar un estilo, el navegador necesita saber **a qué elementos** aplicarlo. Esa es la función del **selector**: un patrón que localiza elementos dentro del árbol del DOM (apartado 1.4).

Usaremos esta tarjeta de FestWeb como referencia en todo el apartado:

```html
<section class="lista-eventos">
  <article class="tarjeta-evento tarjeta-evento--destacada">
    <span class="etiqueta etiqueta--musica">Música</span>
    <h2 class="tarjeta-evento__titulo">Festival Mediterráneo</h2>
    <p class="tarjeta-evento__datos">14 de julio · Valencia</p>
    <a class="boton boton--principal" href="evento.html" data-tipo="destacado">
      Ver evento
    </a>
  </article>
</section>
```

## 3.1. Selectores básicos

| Selector { .table-full-container .table-cl-secundario .table-bg-principal } | Sintaxis { .table-cl-secundario .table-bg-principal } | Selecciona… { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Universal** | `*` | Todos los elementos. |
| **De etiqueta** o de tipo | `p` | Todos los elementos de ese tipo. |
| **De clase** | `.tarjeta-evento` | Todos los elementos que tienen esa clase. |
| **De identificador** | `#cabecera` | El elemento con ese `id`, que es único en la página. |

### Universal

Se usa para ajustes que deben afectar realmente a **todo**, como la forma de calcular el tamaño de las cajas (apartado 6):

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Usarlo para colores o bordes es mala idea: afectaría a elementos que no pretendíamos cambiar.

### De etiqueta

Sirve para los **estilos base** de la página, los que deben tener todos los elementos de un tipo:

```css
body {
  color: #213fc2;
  background-color: #c6d8ff;
}

img {
  max-width: 100%;
}
```

Cuidado con las etiquetas muy comunes: `a { background-color: #50c9e9; }` pintaría **todos** los enlaces de la web, los del menú, los de las tarjetas y los del pie.

### De clase

Es el selector más importante, porque permite reutilizar estilos: todos los elementos con la misma clase reciben las mismas reglas.

```css
.tarjeta-evento {
  padding: 1.5rem;
  border: 2px solid #50c9e9;
}
```

Un elemento puede tener **varias clases**, separadas por espacios. Así se combina una clase base con una **variante**:

```css
.tarjeta-evento--destacada {
  border-color: #213fc2;
}
```

La tarjeta destacada recibe las reglas de `.tarjeta-evento` **y además** las de `.tarjeta-evento--destacada`.

### De identificador

```css
#cabecera {
  background-color: #ffffff;
}
```

Un `id` debe ser **único** en la página. Tiene usos muy útiles: enlazar a una sección (`href="#eventos-destacados"`), relacionar un `<label>` con su campo (`for="correo"`) o localizar un elemento desde JavaScript. Pero **evitaremos usarlo para dar estilo**, porque no se puede reutilizar y su especificidad es tan alta que luego es muy difícil de modificar (apartado 4.4).

## 3.2. Agrupar selectores

Si varios selectores comparten los mismos estilos, se separan con **comas** y se escriben una sola vez:

```css
h1,
h2,
h3 {
  line-height: 1.2;
}
```

Agrupa solo lo que comparte realmente el mismo aspecto. Si después tienes que deshacer la agrupación, ganas poco.

## 3.3. Selectores de atributo

Seleccionan elementos según sus **atributos**. Se escriben entre corchetes:

| Selector { .table-full-container .table-cl-secundario .table-bg-principal } | Selecciona elementos… { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `[required]` | que tienen el atributo | Campos obligatorios de un formulario. |
| `[type="email"]` | cuyo atributo vale exactamente eso | `input[type="email"]` |
| `[href^="https"]` | cuyo valor **empieza** por… | Enlaces externos. |
| `[href$=".pdf"]` | cuyo valor **termina** en… | Enlaces a un PDF. |
| `[class*="tarjeta"]` | cuyo valor **contiene**… | Cualquier clase con «tarjeta». Úsalo con cuidado. |

Son muy útiles con los atributos personalizados `data-`, que podemos inventar para guardar información en el HTML:

```css
[data-tipo="destacado"]::after {
  content: " →";
}
```

## 3.4. Selectores compuestos

Si escribimos varios selectores **juntos, sin espacio**, el elemento tiene que cumplirlos **todos a la vez**:

```css
a.boton {
  text-decoration: none;
}
```

Selecciona los `<a>` que **además** tienen la clase `boton`. Un `<button class="boton">` no cumpliría la condición.

!!! warning "El espacio cambia el significado"

    - `.tarjeta-evento.tarjeta-evento--destacada` (sin espacio): un elemento que tiene **las dos clases**.
    - `.tarjeta-evento .tarjeta-evento--destacada` (con espacio): un elemento con la segunda clase que está **dentro** de otro con la primera.

## 3.5. Combinadores

Los **combinadores** seleccionan elementos según su **relación** con otros en el árbol del DOM:

| Combinador { .table-full-container .table-cl-secundario .table-bg-principal } | Relación { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } | Selecciona… { .table-cl-secundario .table-bg-principal } |
|:---:|---|---|---|
| espacio | **Descendiente** | `.tarjeta-evento a` | Los enlaces que están en cualquier nivel dentro de una tarjeta. |
| `>` | **Hijo directo** | `.tarjeta-evento > h2` | Los `<h2>` que cuelgan directamente de la tarjeta, no los que estén dentro de otro contenedor. |
| `+` | **Hermano siguiente** | `h2 + p` | El `<p>` que va justo después de un `<h2>`, con el mismo padre. |
| `~` | **Hermanos posteriores** | `h2 ~ p` | Todos los `<p>` que van después de un `<h2>`, con el mismo padre. |

En la tarjeta de referencia, `.tarjeta-evento__titulo + .tarjeta-evento__datos` selecciona los datos porque van justo después del título.

## 3.6. Pseudoclases

Una **pseudoclase** selecciona un elemento cuando está en un **estado** o cumple una **condición**. Se escribe con **dos puntos** (`:`).

### Estados de interacción

| Pseudoclase { .table-full-container .table-cl-secundario .table-bg-principal } | Se aplica cuando… { .table-cl-secundario .table-bg-principal } |
|---|---|
| `:hover` | El puntero está sobre el elemento. |
| `:focus` | El elemento tiene el foco: se ha llegado con `Tab` o se ha hecho clic en él. |
| `:focus-visible` | El elemento tiene el foco **y** el navegador considera que debe verse, normalmente al navegar con el teclado. |
| `:active` | El elemento se está pulsando. |
| `:visited` | El enlace ya se ha visitado. Por privacidad, solo permite cambiar unas pocas propiedades, como el color. |

```css
.boton:hover {
  background-color: #c6d8ff;
}

.boton:focus-visible {
  outline: 3px solid #213fc2;
  outline-offset: 3px;
}

.boton:active {
  transform: translateY(1px);
}
```

!!! warning "Nunca quites el foco sin alternativa"

    `outline: none` en `:focus` deja sin orientación a quien navega con el teclado: no sabrá en qué elemento está. Si no te gusta el contorno del navegador, sustitúyelo por otro igual de visible, como en el ejemplo. Y recuerda que `:hover` no existe en las pantallas táctiles: no escondas información que solo aparezca al pasar el ratón.

### Estados de formulario

`:required`, `:disabled`, `:checked`, `:valid` e `:invalid` permiten dar estilo a los campos según su estado sin añadir clases:

```css
input:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

input:invalid {
  border-color: #e8b718;
}
```

El color por sí solo no basta para señalar un error (UP01, apartado 7.3): acompáñalo siempre de un mensaje de texto.

### Posición entre hermanos

| Pseudoclase { .table-full-container .table-cl-secundario .table-bg-principal } | Selecciona… { .table-cl-secundario .table-bg-principal } |
|---|---|
| `:first-child` | El elemento que es el primer hijo de su padre. |
| `:last-child` | El que es el último hijo. |
| `:nth-child(2)` | El segundo hijo. |
| `:nth-child(odd)` / `:nth-child(even)` | Los hijos impares / pares. |
| `:nth-child(3n)` | Uno de cada tres: el 3.º, el 6.º, el 9.º… |

```css
.lista-eventos > .tarjeta-evento:last-child {
  margin-bottom: 0;
}
```

### Negación: `:not()`

Selecciona los elementos que **no** cumplen el selector del paréntesis, que va sin espacio:

```css
.navegacion a:not(.boton) {
  text-decoration: underline;
}
```

## 3.7. Pseudoelementos

Un **pseudoelemento** selecciona **una parte** de un elemento, o crea una caja que no existe en el HTML. Se escribe con **dos pares de dos puntos** (`::`).

| Pseudoelemento { .table-full-container .table-cl-secundario .table-bg-principal } | Selecciona o crea… { .table-cl-secundario .table-bg-principal } |
|---|---|
| `::before` / `::after` | Una caja al principio / al final del contenido. Necesitan la propiedad `content`. |
| `::first-letter` | La primera letra de un bloque de texto. |
| `::placeholder` | El texto de ayuda de un campo de formulario. |
| `::selection` | El texto que la persona selecciona con el ratón. |

```css
.tarjeta-evento__datos::before {
  content: "📅 ";
}
```

!!! warning "El contenido importante va en el HTML"

    Lo que se añade con `::before` y `::after` es decorativo: no se puede seleccionar ni copiar, y algunos lectores de pantalla no lo leen. Si un dato es importante, como «Entradas agotadas», debe estar en el HTML.

### Pseudoclase o pseudoelemento

| Característica { .table-full-container .table-cl-secundario .table-bg-principal } | Pseudoclase { .table-cl-secundario .table-bg-principal } | Pseudoelemento { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Se escribe con** | `:` | `::` |
| **Selecciona** | El elemento entero, en un estado o situación | Una parte del elemento, o una caja nueva |
| **Ejemplo** | `.boton:hover` | `.boton::after` |

Se pueden combinar: `.boton:hover::after` crea una caja después del botón solo mientras el puntero está encima.

## 3.8. Leer y simplificar selectores

Los selectores largos se leen **de derecha a izquierda**, empezando por el elemento que se selecciona:

```css
.tarjeta-evento > .tarjeta-evento__contenido a.boton:hover
```

1. Un elemento con la clase `boton`…
2. …que es un enlace `<a>`…
3. …mientras el puntero está encima…
4. …que está dentro de `.tarjeta-evento__contenido`…
5. …que es hijo directo de `.tarjeta-evento`.

Que CSS lo permita no significa que sea buena idea. Un selector como `main section article div a` **depende de la estructura del HTML**: si alguien añade o quita un contenedor, deja de funcionar. Además, cuanto más largo, más difícil de modificar después (apartado 4.4).

La regla de oro: **una clase que diga qué es el elemento**, y como mucho un nivel de contexto.

```css
/* Frágil */
main section article div a { … }

/* Robusto */
.boton--principal { … }
```

!!! example "Práctica guiada · Probar selectores en la consola"

    Trabaja con el proyecto que creaste en la sesión 1.

    1. Sustituye la tarjeta de `index.html` por la tarjeta de referencia de este apartado, dentro de su `<section>`. Duplica el `<article>` para tener dos tarjetas y quita a la segunda la clase `tarjeta-evento--destacada`.
    2. Abre la página, pulsa `F12` y ve a la pestaña **Consola**.
    3. Escribe `document.querySelectorAll(".tarjeta-evento")` y pulsa `Intro`. La consola muestra cuántos elementos coinciden. Despliega el resultado y pasa el ratón por cada elemento: se resaltará en la página.
    4. Antes de probar cada uno de estos selectores, **predice** cuántos elementos seleccionará. Después compruébalo:
        - `.tarjeta-evento.tarjeta-evento--destacada`
        - `.tarjeta-evento .tarjeta-evento--destacada`
        - `.tarjeta-evento__titulo + p`
        - `.lista-eventos > .tarjeta-evento:first-child`
        - `[data-tipo="destacado"]`
        - `.tarjeta-evento:not(.tarjeta-evento--destacada)`
    5. Anota los selectores en los que tu predicción falló y explica por qué.
