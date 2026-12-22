---
title: Teclado, foco y componentes
---

# 6. Teclado, foco y componentes

Si una página funciona con teclado, funcionará también con muchas tecnologías de apoyo, porque casi todas imitan sus pulsaciones.

## 6.1. Orden lógico

El tabulador recorre los elementos en el **orden del HTML**. Si el CSS los recoloca, el foco salta de un lado a otro de la pantalla.

| `tabindex` { .table-full-container .table-cl-secundario .table-bg-principal } | Efecto { .table-cl-secundario .table-bg-principal } | Cuándo usarlo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Sin atributo | Enlaces, botones y campos ya reciben el foco. | Casi siempre. |
| `0` | Añade el elemento al recorrido, en su sitio. | Una zona con desplazamiento propio. |
| `-1` | Puede recibir el foco desde un enlace o JavaScript, pero no con el tabulador. | El destino de «Saltar al contenido». |
| `1` o más | Lo adelanta a todos los demás. | **Nunca:** rompe el orden. |

## 6.2. Un foco que se vea

`outline: none` sin nada a cambio deja a la persona sin cursor. FestWeb define su propio foco:

```css
:focus-visible {
  outline: 3px solid var(--color-texto);
  outline-offset: 3px;
}

html {
  scroll-padding-top: 6rem;
}
```

- `:focus-visible` se aplica cuando el navegador considera que hace falta verlo, por ejemplo al usar el teclado.
- El contorno necesita un contraste de **3:1** con lo que tiene alrededor. Sobre el pie azul oscuro debe ser blanco.
- `scroll-padding-top` deja un margen para que una **cabecera fija** no tape el elemento con el foco (criterio 2.4.11).

## 6.3. Tamaño y gestos

Lo que se pulsa debe medir al menos `24 × 24 px` (criterio 2.5.8). Para un dedo es más cómodo acercarse a `44 × 44 px`:

```css
.boton-icono {
  min-width: 2.75rem;
  min-height: 2.75rem;
}
```

Si algo se hace **arrastrando** o con **dos dedos**, debe poder hacerse también pulsando: un mapa, con los botones `+` y `−`; una galería, con «Anterior» y «Siguiente».

## 6.4. Primero HTML, después ARIA

**ARIA** es un conjunto de atributos que completan la información del árbol de accesibilidad. No cambia el aspecto ni añade comportamiento: `role="button"` en un `<div>` hace que se **anuncie** como botón, pero no que funcione con Intro.

| Atributo { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `aria-label` | Da nombre cuando no hay texto visible. | `<button aria-label="Cerrar">✕</button>` |
| `aria-labelledby` | Toma el nombre de otro elemento. | `<section aria-labelledby="titulo-programa">` |
| `aria-describedby` | Añade una explicación. | La ayuda de un campo. |
| `aria-expanded` | Indica si algo está desplegado. | El botón del menú. |
| `aria-pressed` | Indica si un botón está activado. | El filtro y el favorito. |
| `aria-current="page"` | Marca la página actual. | Un enlace del menú. |
| `aria-hidden="true"` | Oculta un adorno a las tecnologías de apoyo. | Un icono junto a su texto. |
| `role="status"` | Anuncia un cambio sin mover el foco. | «3 eventos encontrados». |

!!! warning "Sin ARIA es mejor que con ARIA mal puesto"

    En el estudio de WebAIM, las páginas con ARIA tienen de media **más** errores que las que no lo usan. Si hay una etiqueta HTML que ya hace el trabajo, úsala.

    Dos errores graves: poner `aria-hidden="true"` a algo que recibe el foco, y que el `aria-label` **no incluya el texto visible**. Quien usa el control por voz dice lo que lee en el botón.

## 6.5. Un componente completo: el menú en el móvil

```html
<nav aria-label="Principal">
  <button class="menu__boton" type="button" aria-expanded="true" aria-controls="menu">
    Menú
  </button>
  <ul id="menu" class="menu__lista">
    <li><a href="index.html">Eventos</a></li>
    <li><a href="evento.html" aria-current="page">Festival Mediterráneo</a></li>
  </ul>
</nav>
```

```css
@media (max-width: 47.99em) {
  .menu__boton[aria-expanded="false"] + .menu__lista {
    display: none;
  }
}

@media (min-width: 48em) {
  .menu__boton {
    display: none;
  }
}
```

```js
const botonMenu = document.querySelector(".menu__boton");
const menu = botonMenu.closest("nav");

function abrirMenu(abierto) {
  botonMenu.setAttribute("aria-expanded", String(abierto));
}

botonMenu.addEventListener("click", () => {
  abrirMenu(botonMenu.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("keydown", (evento) => {
  const abierto = botonMenu.getAttribute("aria-expanded") === "true";
  if (evento.key === "Escape" && abierto) {
    abrirMenu(false);
    botonMenu.focus();
  }
});

abrirMenu(false);   // El menú empieza cerrado solo si hay JavaScript
```

Cumple lo que pedimos a cualquier componente:

- **Nombre:** «Menú», visible.
- **Función:** es un `<button>`.
- **Estado:** `aria-expanded` cambia al abrir y cerrar, y CSS lo usa para el aspecto.
- **Teclado:** se abre con Intro y Espacio, y se cierra con Escape, que devuelve el foco al botón.
- **Al cerrarse,** sus enlaces desaparecen también del recorrido, gracias a `display: none`.

Para otros componentes, como pestañas o menús con submenús, la [guía de patrones de ARIA](https://www.w3.org/WAI/ARIA/apg/) del W3C indica qué teclas y qué atributos necesita cada uno.

## 6.6. Ocultar sin equivocarse

| Queremos ocultarlo… { .table-full-container .table-cl-secundario .table-bg-principal } | Solución { .table-cl-secundario .table-bg-principal } |
|---|---|
| **a todo el mundo** | `hidden` o `display: none` |
| **solo a las tecnologías de apoyo** (adornos) | `aria-hidden="true"` |
| **solo a la vista** (textos de apoyo) | Una clase `.solo-lectores` |

```css
.solo-lectores {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

```html
<a href="taller.html">Leer más <span class="solo-lectores">sobre el taller de guitarra</span></a>
```

!!! example "Práctica guiada · El menú de FestWeb"

    1. Sustituye la navegación de la cabecera de `evento.html` por el menú del apartado 6.5, con tres enlaces. Escribe el CSS en un parcial nuevo, `scss/_menu.scss`, cargado con `@use "menu";`, y el JavaScript en `assets/js/menu.js`, enlazado con `defer`.
    2. Reduce la ventana a `360 px`. Ábrelo y ciérralo con **Intro**, **Espacio** y **Escape**.
    3. Comprueba que, cerrado, el tabulador no pasa por sus enlaces.
    4. Haz que la cabecera sea fija (`position: sticky`) y recorre la página hacia atrás con **Mayús + Tabulador**. ¿Queda algún elemento tapado? Corrígelo.
    5. Mide el botón en las herramientas de desarrollo. ¿Llega a `24 × 24 px`?

---

## Resumen de la sesión 2

- El navegador crea un **árbol de accesibilidad** con la función, el nombre y el estado de cada elemento. Un buen HTML lo completa casi todo.
- La página necesita idioma, título, regiones, un enlace para saltar al contenido y encabezados ordenados.
- El `alt` depende de **para qué** está la imagen. Si adorna, va vacío.
- Cada campo tiene su `<label>`. Las ayudas y los errores se unen con `aria-describedby`.
- Un error dice qué pasa y cómo arreglarlo, sin depender del color.
- Todo funciona con **teclado**, en orden lógico y con el **foco visible**.
- **Primero HTML, después ARIA.** ARIA informa, pero no añade comportamiento.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. Un lector de pantalla lee un texto en castellano con acento inglés. ¿Qué falta?"

    El idioma de la página: `<html lang="es">` (apartado 4.1).

??? question "2. Una fotografía de adorno acompaña a un texto que ya lo explica todo. ¿Qué `alt` pones?"

    `alt=""`, vacío. No se omite el atributo (apartado 4.4).

??? question "3. ¿Por qué es mala idea elegir un `<h4>` porque «queda del tamaño justo»?"

    Porque el nivel indica la estructura, no el tamaño. El tamaño se cambia con CSS (apartado 4.3).

??? question "4. Un campo solo tiene un `placeholder` que dice «Tu correo», sin `<label>`. ¿Qué problemas causa?"

    El texto desaparece al escribir, suele tener poco contraste y no sustituye a la etiqueta (apartado 5.1).

??? question "5. Al enviar un formulario, el campo equivocado se pone rojo. ¿Es suficiente?"

    No. Hace falta un **texto** que explique el error, unido al campo con `aria-describedby` (apartado 5.4).

??? question "6. ¿Qué diferencia hay entre un `tabindex` de `0` y uno de `-1`?"

    Con `0` el elemento entra en el recorrido del tabulador. Con `-1` solo recibe el foco desde un enlace o desde JavaScript (apartado 6.1).

??? question "7. Un compañero añade `role` con el valor `button` a un `<div>`. ¿Ya es accesible?"

    No. Se anuncia como botón, pero no recibe el foco ni responde a Intro y Espacio. Es mejor un `<button>` (apartado 6.4).

??? question "8. Un botón muestra el texto «Comprar», pero su `aria-label` dice «Adquirir entrada». ¿A quién perjudica?"

    A quien usa el **control por voz**: dice «clic en Comprar» y el nombre del botón es otro (apartado 6.4).

??? question "9. ¿Cómo ocultas un texto a la vista, pero no al lector de pantalla?"

    Con una clase como `.solo-lectores`. `display: none` lo ocultaría a todo el mundo (apartado 6.6).

!!! salto-pagina-pdf ""
