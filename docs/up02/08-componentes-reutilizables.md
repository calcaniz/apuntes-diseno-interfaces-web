---
title: Componentes reutilizables
---

# 7. Componentes reutilizables

FestWeb repite los mismos elementos en todas sus páginas: botones, etiquetas de categoría, tarjetas de eventos. Si escribimos los estilos de cada uno por separado, acabaremos con cincuenta botones casi iguales y ninguno idéntico.

La solución es la que vimos en la UP01 (apartado 9.2): diseñar cada pieza **una sola vez** como **componente** y reutilizarla. En CSS, un componente es un conjunto de clases con nombres organizados.

## 7.1. ¿Qué es un componente?

Un **componente** es una pieza de interfaz con una **estructura** (su HTML), una **apariencia** (su CSS) y una **función** propias, que se puede repetir en cualquier página. Esta es la tarjeta de un evento como componente:

```html
<article class="tarjeta-evento">
  <img class="tarjeta-evento__imagen" src="imagenes/evento-musica.svg" alt="Escenario del Festival Mediterráneo">
  <div class="tarjeta-evento__contenido">
    <span class="etiqueta etiqueta--musica">Música</span>
    <h3 class="tarjeta-evento__titulo">Festival Mediterráneo</h3>
    <p class="tarjeta-evento__datos">14 de julio · Valencia</p>
    <a class="boton boton--principal" href="evento.html">Ver evento</a>
  </div>
</article>
```

Para mostrar otro evento se copia la estructura y **solo cambia el contenido**: las clases, y por tanto el aspecto, son las mismas. Fíjate en que dentro de la tarjeta hay otros dos componentes, la **etiqueta** y el **botón**, que también se usan fuera de ella.

## 7.2. Poner nombre a las piezas: BEM

Para que los nombres de las clases expliquen cómo se relacionan las piezas, usaremos la convención **BEM** (*Bloque, Elemento, Modificador*):

| Parte { .table-full-container .table-cl-secundario .table-bg-principal } | Qué es { .table-cl-secundario .table-bg-principal } | Cómo se escribe { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **Bloque** | El componente | `bloque` | `.tarjeta-evento` |
| **Elemento** | Una parte del componente que no tiene sentido fuera de él | `bloque__elemento` (dos guiones bajos) | `.tarjeta-evento__titulo` |
| **Modificador** | Una variante del bloque o del elemento | `bloque--modificador` (dos guiones) | `.tarjeta-evento--destacada` |

Con solo leer `.tarjeta-evento__datos` sabemos que son los datos de una tarjeta de evento. Y con `.boton--principal`, que es una variante del botón.

BEM no es obligatorio, pero sí lo es **elegir una convención y mantenerla** en todo el proyecto.

## 7.3. Clase base y variantes

Un componente tiene una **clase base** con todo lo que comparten sus versiones y **modificadores** con lo que cambia. El botón de FestWeb:

```css
/* 4. Componentes: botón */

.boton {
  display: inline-block;
  padding: var(--espacio-sm) var(--espacio-md);
  border: 2px solid transparent;
  border-radius: var(--radio-sm);
  font: inherit;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
}

.boton--principal {
  color: var(--color-superficie);
  background-color: var(--color-texto);
  border-color: var(--color-texto);
}

.boton--secundario {
  color: var(--color-texto);
  background-color: var(--color-superficie);
  border-color: var(--color-texto);
}
```

En el HTML se ponen **las dos clases**:

```html
<a class="boton boton--principal" href="evento.html">Comprar entradas</a>
<a class="boton boton--secundario" href="eventos.html">Volver al listado</a>
```

Algunos detalles:

- `display: inline-block` permite que el relleno funcione también en un enlace `<a>` (apartado 6.5).
- `font: inherit` hace que un `<button>` use la tipografía de la página, porque el navegador le pone la suya.
- Los colores cumplen las reglas de contraste del apartado 5.4: texto blanco sobre azul oscuro (8,22:1) y azul oscuro sobre blanco (8,22:1).
- El borde `transparent` de la base hace que todas las variantes midan lo mismo, tengan borde visible o no.

!!! tip "Si se repite, va a la base"

    Si dos variantes repiten las mismas declaraciones, esas declaraciones pertenecen a la clase base. Las variantes solo deben contener **lo que las diferencia**.

## 7.4. Los estados del componente

En la UP01 (apartado 9.1) definimos los estados del botón. Ahora los programamos con pseudoclases:

```css
.boton:hover:not(:disabled) {
  color: var(--color-texto);
  background-color: var(--color-fondo);
  border-color: var(--color-texto);
}

.boton:focus-visible {
  outline: 3px solid var(--color-texto);
  outline-offset: 3px;
}

.boton:active:not(:disabled) {
  transform: translateY(2px);
}

.boton:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
```

| Estado { .table-full-container .table-cl-secundario .table-bg-principal } | Pseudoclase { .table-cl-secundario .table-bg-principal } | Qué comunica { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Hover | `:hover` | «Esto se puede pulsar». |
| Foco | `:focus-visible` | «Estás aquí» a quien navega con el teclado. |
| Activo | `:active` | «Lo estás pulsando». |
| Desactivado | `:disabled` | «Ahora no está disponible». |

`:not(:disabled)` evita que un botón desactivado reaccione al ratón. Y el estado de hover también cumple el contraste: azul oscuro sobre azul claro, 5,74:1.

!!! warning "Un enlace no se puede desactivar"

    El atributo `disabled` solo funciona en controles de formulario como `<button>`. Un `<a>` con aspecto apagado se sigue pudiendo pulsar. Si una acción no está disponible, usa un `<button disabled>`.

## 7.5. Los elementos del componente

La tarjeta combina su bloque, sus elementos y sus modificadores:

```css
/* 4. Componentes: tarjeta de evento */

.tarjeta-evento {
  max-width: 22rem;
  background-color: var(--color-superficie);
  border: 1px solid var(--color-secundario);
  border-radius: var(--radio-md);
}

.tarjeta-evento__contenido {
  padding: var(--espacio-lg);
}

.tarjeta-evento__titulo {
  margin: var(--espacio-sm) 0;
  font-size: 1.25rem;
}

.tarjeta-evento__datos {
  margin-bottom: var(--espacio-md);
  font-size: 0.875rem;
}

.tarjeta-evento--destacada {
  border: 3px solid var(--color-acento);
}
```

A diferencia del apartado 6.7, el relleno está ahora en `.tarjeta-evento__contenido` y no en la tarjeta: así la imagen llega hasta el borde y solo el texto queda separado de él.

Y la etiqueta de categoría, con una variante por categoría:

```css
/* 4. Componentes: etiqueta */

.etiqueta {
  display: inline-block;
  padding: var(--espacio-xs) var(--espacio-sm);
  border: 2px solid transparent;
  border-radius: var(--radio-sm);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.etiqueta--musica {
  color: var(--color-texto);
  background-color: var(--color-fondo);
}

.etiqueta--deporte {
  color: var(--color-superficie);
  background-color: var(--color-texto);
}

.etiqueta--cultura {
  color: var(--color-texto);
  background-color: var(--color-superficie);
  border-color: var(--color-acento);
}
```

El color de acento aparece solo en **bordes**, nunca como fondo de texto, como dicen las reglas de color de FestWeb (apartado 5.4).

## 7.6. Clases en lugar de rutas

Podríamos dar estilo al botón describiendo dónde está:

```css
main section article div a {
  color: var(--color-superficie);
  background-color: var(--color-texto);
}
```

Pero ese estilo depende de la estructura: si el botón se mueve a otro sitio, o alguien añade un contenedor, deja de funcionar. Y no se puede reutilizar fuera de ahí. Con una clase, el estilo depende de **qué es** el elemento y no de **dónde está**:

```css
.boton--principal { … }
```

Es la idea más importante de los componentes: **un componente se ve igual esté donde esté**.

## 7.7. La hoja de estilos completa

Con todo lo visto, la hoja de FestWeb queda organizada en las secciones del apartado 2.5:

```css
/* 1. Propiedades personalizadas */
:root { … }

/* 2. Configuración global */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; … }

/* 3. Tipografía */
.titulo-pagina { … }
.titulo-seccion { … }

/* 4. Componentes */
.boton { … }
.etiqueta { … }
.tarjeta-evento { … }

/* 5. Utilidades */
.texto-centrado { text-align: center; }
```

Cuando el proyecto crece, cada sección o cada componente puede pasar a su propio archivo. En la UP03 veremos cómo lo organiza Sass.

!!! example "Práctica guiada · Extraer una clase base"

    Un compañero ha escrito estos dos botones. Funcionan, pero repiten casi todo:

    ```css
    .boton-comprar {
      display: inline-block;
      padding: 0.5rem 1rem;
      border: 2px solid #213fc2;
      border-radius: 0.375rem;
      font-weight: 600;
      text-decoration: none;
      color: #ffffff;
      background-color: #213fc2;
    }

    .boton-favoritos {
      display: inline-block;
      padding: 0.5rem 1rem;
      border: 2px solid #213fc2;
      border-radius: 0.375rem;
      font-weight: 600;
      text-decoration: none;
      color: #213fc2;
      background-color: #ffffff;
    }
    ```

    1. Marca en cada regla las declaraciones que son idénticas y las que cambian.
    2. Reescríbelas como una clase base `.boton` y dos modificadores `.boton--principal` y `.boton--secundario`, siguiendo BEM.
    3. Sustituye todos los valores por las variables de `:root` del apartado 5.3.
    4. Añade los estados de hover y foco del apartado 7.4.
    5. Cambia el HTML para que cada botón use dos clases y comprueba en el navegador que se ven igual que antes.
    6. Cuenta las líneas de antes y de después. ¿Qué tendrías que cambiar en cada versión para que todos los botones tuvieran esquinas más redondeadas?

---

## Resumen de la sesión 3

- **`rem`** para textos y espacios, **`%`** para anchuras flexibles y **`px`** para bordes y detalles. Nunca se fija el tamaño de letra del documento en píxeles.
- La guía de estilo se guarda en **propiedades personalizadas** dentro de `:root` y se usa con `var()`. Cambiar un valor ahí lo cambia en toda la web.
- En FestWeb, el **texto** va en `--color-texto` sobre blanco o `--color-fondo`, o en blanco sobre `--color-texto`. El resto de colores, solo para bordes y detalles.
- La tipografía se enlaza desde Google Fonts y se aplica con `font-family` y alternativas. El interlineado se escribe **sin unidad**.
- Toda caja tiene **contenido, relleno, borde y margen**. Con `box-sizing: border-box`, `width` incluye el relleno y el borde. Los elementos `inline` ignoran el ancho y los márgenes verticales.
- Un **componente** tiene una **clase base**, **modificadores** y **estados**, con nombres **BEM**. Se le da estilo por lo que es, no por dónde está.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué unidad usarías para el tamaño de un título? ¿Y para el grosor de un borde?"

    `rem` para el título, porque crece si la persona aumenta el tamaño de letra del navegador. `px` para el borde, porque es un detalle pequeño que no necesita cambiar (apartado 5.1).

??? question "2. ¿Por qué no debes escribir `html { font-size: 16px; }`?"

    Porque anula el tamaño de letra que la persona haya configurado en su navegador, y toda la web dejará de respetar su preferencia (apartado 5.1).

??? question "3. ¿Qué ventaja tiene escribir `color: var(--color-texto)` en lugar de `color: #213fc2`?"

    Que el valor está definido en un solo sitio, `:root`. Si cambia la guía de estilo, se cambia una línea y se actualiza toda la web. Además, el nombre explica la función del color (apartado 5.3).

??? question "4. Un compañero quiere poner texto blanco sobre el color principal (`#50c9e9`) en un botón. ¿Qué le dices?"

    Que no cumple el contraste: 1,93:1, muy lejos del 4,5:1 necesario. En FestWeb, el texto blanco solo va sobre `--color-texto` (apartado 5.4).

??? question "5. Una caja tiene `width: 20rem`, `padding: 1rem` y `border: 2px solid`. Sin `box-sizing: border-box`, ¿cuánto mide de ancho?"

    20rem de contenido más 1rem de relleno a cada lado y 2px de borde a cada lado: 22rem + 4px, que son 356px con el tamaño de letra por defecto (apartado 6.4).

??? question "6. Le pones `padding: 1rem` a un `<a>` y el relleno vertical se monta sobre el texto de alrededor. ¿Por qué? ¿Cómo lo solucionas?"

    Porque `<a>` es `inline` y sus espacios verticales no apartan a los demás elementos. Se soluciona con `display: inline-block` (apartado 6.5).

??? question "7. En BEM, ¿qué indica cada parte de `.tarjeta-evento__titulo` y de `.boton--secundario`?"

    `.tarjeta-evento__titulo` es el elemento *título* del bloque *tarjeta-evento*. `.boton--secundario` es el modificador *secundario* del bloque *boton* (apartado 7.2).

??? question "8. ¿Por qué `.boton--principal` es mejor selector que `main section article div a`?"

    Porque no depende de la estructura del HTML: el botón se ve igual esté donde esté, se puede reutilizar y no deja de funcionar si cambia la estructura. Además, tiene menos especificidad y es más fácil de modificar (apartado 7.6).
