---
title: El modelo de caja
---

# 6. El modelo de caja

Para el navegador, **cada elemento de la página es una caja rectangular**: un título, un párrafo, un enlace, una tarjeta. Entender cómo se calcula el tamaño de esas cajas y el espacio que hay entre ellas es la base de toda la maquetación.

> **Pregunta de partida:**  
> Le damos a una tarjeta una anchura de 300 píxeles. ¿Por qué acaba ocupando más?

## 6.1. Las cuatro capas de una caja

Toda caja tiene cuatro capas, de dentro hacia fuera:

1. **Contenido** (*content*): el texto, la imagen o los elementos que contiene.
2. **Relleno** (`padding`): el espacio **interior** entre el contenido y el borde. Tiene el mismo fondo que la caja.
3. **Borde** (`border`): la línea que rodea el contenido y el relleno.
4. **Margen** (`margin`): el espacio **exterior** que separa la caja de las demás. Es siempre transparente.

![Modelo de caja: el contenido en el centro, rodeado por el relleno, el borde y el margen](../assets/up02/modelo-caja.svg){ .imagen-contenido }

!!! tip "¿`padding` o `margin`?"

    Pregúntate si el espacio debe estar **dentro** o **fuera** del borde. Para separar el texto del borde de una tarjeta, `padding`. Para separar una tarjeta de la siguiente, `margin`.

## 6.2. Anchura y altura

`width` y `height` fijan el tamaño de la caja. Pero dar una **altura fija** a una caja con texto es peligroso: si el texto crece, por ejemplo porque la persona aumenta el tamaño de letra, se saldrá de la caja. Es mejor dejar que la altura dependa del contenido y, si hace falta, poner límites:

| Propiedad { .table-full-container .table-cl-secundario .table-bg-principal } | Función { .table-cl-secundario .table-bg-principal } |
|---|---|
| `width` / `height` | Anchura / altura |
| `min-width` / `min-height` | Anchura / altura mínima |
| `max-width` / `max-height` | Anchura / altura máxima |

Una combinación que usaremos constantemente es una anchura flexible con un máximo, centrada:

```css
.contenedor {
  width: 90%;
  max-width: 75rem;
  margin: 0 auto;
}
```

En una pantalla estrecha ocupa el 90 % del ancho; en una muy ancha, no pasa de `75rem`. Y `margin: 0 auto` reparte el espacio sobrante a izquierda y derecha, así que la caja queda centrada.

## 6.3. Relleno, borde y margen

### Escribir los cuatro lados

`padding` y `margin` admiten uno, dos, tres o cuatro valores. Se leen **en el sentido de las agujas del reloj**, empezando por arriba:

| Declaración { .table-full-container .table-cl-secundario .table-bg-principal } | Arriba { .table-cl-secundario .table-bg-principal } | Derecha { .table-cl-secundario .table-bg-principal } | Abajo { .table-cl-secundario .table-bg-principal } | Izquierda { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|:---:|:---:|
| `padding: 1rem;` | 1rem | 1rem | 1rem | 1rem |
| `padding: 1rem 2rem;` | 1rem | 2rem | 1rem | 2rem |
| `padding: 1rem 2rem 0.5rem;` | 1rem | 2rem | 0.5rem | 2rem |
| `padding: 1rem 2rem 0.5rem 0;` | 1rem | 2rem | 0.5rem | 0 |

También se puede escribir cada lado por separado: `padding-top`, `padding-right`, `padding-bottom`, `padding-left`, y lo mismo con `margin`.

### Bordes

Un borde necesita **grosor, estilo y color**:

```css
.tarjeta-evento {
  border: 2px solid var(--color-secundario);
  border-radius: var(--radio-md);
}
```

`border-radius` redondea las esquinas. Los estilos más usados son `solid` (continuo), `dashed` (discontinuo) y `dotted` (de puntos).

### Los márgenes verticales se fusionan

Cuando el margen inferior de una caja toca el margen superior de la siguiente, **no se suman**: se queda solo el mayor. Si un párrafo tiene `margin-bottom: 1rem` y el siguiente `margin-top: 1.5rem`, la separación es de `1.5rem`, no de `2.5rem`. Pasa solo con los márgenes verticales, nunca con los horizontales ni con el relleno.

## 6.4. ¿Cuánto mide de verdad una caja? `box-sizing`

Por defecto, CSS aplica `box-sizing: content-box`: `width` es solo la anchura del **contenido**, y el relleno y el borde se **suman** por fuera.

```css
.caja {
  width: 300px;
  padding: 20px;
  border: 5px solid #213fc2;
}
```

```text
5 + 20 + 300 + 20 + 5 = 350 px de ancho total
```

Por eso la tarjeta de la pregunta de partida ocupa más de lo previsto. Con `box-sizing: border-box`, en cambio, `width` incluye el relleno y el borde: la caja mide **exactamente 300 px** y el contenido se ajusta dentro.

Es tan cómodo que se aplica a todos los elementos al principio de cualquier hoja de estilos, en la sección de configuración global:

```css
/* 2. Configuración global */

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
}
```

La regla de `body` elimina el margen que le pone el navegador por defecto (apartado 1.3).

## 6.5. Cajas en bloque y en línea

No todas las cajas se comportan igual. La propiedad `display` decide cómo se colocan:

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo se comporta { .table-cl-secundario .table-bg-principal } | Elementos que lo tienen por defecto { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `block` | Empieza en una línea nueva y ocupa todo el ancho disponible. Acepta `width`, `height`, márgenes y rellenos. | `<div>`, `<p>`, `<h1>`…`<h6>`, `<article>`, `<section>` |
| `inline` | Se coloca en la misma línea que el texto y ocupa solo lo que mide su contenido. **Ignora** `width`, `height` y los márgenes verticales. | `<a>`, `<span>`, `<strong>`, `<em>` |
| `inline-block` | Se coloca en línea, como `inline`, pero acepta tamaños y espacios, como `block`. | `<button>`, `<input>` |
| `none` | No se muestra ni ocupa espacio. | — |

Esto explica un problema muy frecuente: le pones `padding` vertical a un enlace `<a>` para que parezca un botón y el relleno **se monta sobre las líneas de alrededor**, porque es `inline`. La solución es `display: inline-block`, y por eso la clase `.boton` siempre lo incluye.

En la UP03 aprenderemos dos valores más, `flex` y `grid`, para colocar varias cajas a la vez.

## 6.6. Contenido que no cabe: `overflow`

Si el contenido no cabe en la caja, se **desborda**. La propiedad `overflow` decide qué hacer:

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Comportamiento { .table-cl-secundario .table-bg-principal } |
|---|---|
| `visible` | El contenido se sale de la caja. Es el valor por defecto. |
| `hidden` | Lo que no cabe se oculta. |
| `auto` | Aparece una barra de desplazamiento solo si hace falta. |
| `scroll` | Siempre hay barra de desplazamiento. |

Usa `hidden` con mucho cuidado: el texto oculto **desaparece para la persona usuaria**, que no tiene forma de leerlo.

## 6.7. La tarjeta de FestWeb

```css
.tarjeta-evento {
  max-width: 22rem;
  margin-bottom: var(--espacio-lg);
  padding: var(--espacio-lg);
  background-color: var(--color-superficie);
  border: 1px solid var(--color-secundario);
  border-radius: var(--radio-md);
}

.tarjeta-evento__imagen {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radio-sm);
}
```

- `max-width` impide que la tarjeta crezca demasiado en pantallas anchas.
- `padding` separa el contenido del borde; `margin-bottom`, la tarjeta de la siguiente.
- La imagen ocupa todo el ancho disponible y su altura se calcula sola para no deformarla. `display: block` elimina el pequeño hueco que deja debajo una imagen `inline`.
- Todos los valores salen de la guía de estilo, a través de las variables.

!!! example "Práctica guiada · Medir una tarjeta en el inspector"

    1. Añade a tu hoja la configuración global del apartado 6.4 y las reglas de la tarjeta del apartado 6.7.
    2. Inspecciona la tarjeta y ve a la pestaña **Calculado** (o **Diseño**, según el navegador). Verás el diagrama del modelo de caja con el contenido, el relleno, el borde y el margen.
    3. Pasa el ratón por cada capa del diagrama: se resaltará en la página. Anota cuánto mide la tarjeta en total.
    4. Desactiva la regla de `box-sizing` desmarcando su casilla en el panel **Estilos**. ¿Cuánto mide ahora? Explica la diferencia con el apartado 6.4.
    5. Vuelve a activarla. Haz doble clic en el valor del `padding` en el diagrama y cámbialo para ver el efecto en directo.
    6. Inspecciona el botón «Ver evento» y comprueba qué valor de `display` tiene en **Calculado**.
