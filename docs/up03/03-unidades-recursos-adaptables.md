---
title: Contenedores, recursos y textos adaptables
---

# 2. Contenedores, recursos y textos adaptables

En el apartado anterior vimos que casi todos los problemas de una interfaz rígida tienen el mismo origen: **anchuras fijas en píxeles**. En este apartado aprenderemos a sustituirlas por medidas que se adaptan al espacio disponible, pero con **límites**, para que nada quede ni demasiado pequeño ni demasiado grande.

## 2.1. Qué unidad usar en una interfaz flexible

Las unidades ya las conocemos de la UP02 (apartado 5.1). En una interfaz responsive, la regla práctica se completa así:

| Para… { .table-full-container .table-cl-secundario .table-bg-principal } | Usa… { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Anchuras de contenedores y columnas | `%` (o Flexbox y Grid, que veremos después) | `width: 100%;` |
| Anchura máxima de un contenedor | `rem` | `max-width: 75rem;` |
| Anchura máxima de un párrafo | `ch` (anchura de un carácter `0`) | `max-width: 65ch;` |
| Textos y espacios | `rem` | `padding: 1.5rem;` |
| Títulos que crecen con la ventana | `rem` + `vw` dentro de `clamp()` | apartado 2.5 |
| Bordes, sombras y detalles pequeños | `px` | `border: 2px solid …;` |

!!! warning "Evita las alturas fijas"

    Un `height: 300px` en una tarjeta funciona hasta que el título ocupa tres líneas en un móvil: entonces el texto se sale de la caja. Deja que la altura dependa del contenido. Si necesitas una altura mínima, usa `min-height`.

### Tres funciones para poner límites

CSS tiene tres funciones que eligen un valor entre varios. Son la herramienta básica del diseño responsive:

| Función { .table-full-container .table-cl-secundario .table-bg-principal } | Qué devuelve { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } | Se lee… { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| `min(a, b)` | El **menor** de los valores. | `width: min(100%, 40rem);` | «Ocupa todo, pero nunca más de 40rem». |
| `max(a, b)` | El **mayor** de los valores. | `padding: max(1rem, 3vw);` | «Crece con la ventana, pero nunca menos de 1rem». |
| `clamp(mín, ideal, máx)` | El valor ideal, **acotado** entre un mínimo y un máximo. | `font-size: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);` | «Crece con la ventana entre 2rem y 3.5rem». |

Dentro de estas funciones se pueden hacer sumas y restas sin escribir `calc()`: `min(100% - 2rem, 75rem)`.

!!! salto-pagina-pdf ""

## 2.2. Contenedores fluidos

El contenedor principal de FestWeb tenía `width: 1200px`. Lo sustituimos por una anchura relativa con un límite:

```css
.contenedor {
  width: 90%;
  max-width: 75rem;
  margin-inline: auto;
}
```

- `width: 90%`: ocupa el 90 % de la anchura disponible.
- `max-width: 75rem`: nunca pasa de `75rem` (1200 píxeles con la letra por defecto).
- `margin-inline: auto`: reparte el espacio sobrante a izquierda y derecha, así que el contenedor queda centrado.

`width` dice cuánto **querría** medir el elemento; `max-width` le impide **seguir creciendo**. Si coinciden, gana siempre `max-width`.

Hay un detalle: en un móvil de 360 píxeles, el 10 % de margen son solo 36 píxeles, y en un monitor de 1920 es mucho más de lo necesario. Muchas veces preferimos un **margen fijo a los lados**. Con `min()` se escribe en una sola línea:

```css
.contenedor {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}
```

El contenedor mide «todo menos `2rem`» (dejando `1rem` a cada lado) o `75rem`, lo que sea **menor**. Esta es la versión que usaremos en FestWeb.

!!! info "Recuerda `box-sizing`"

    Para que el relleno y el borde no se sumen a la anchura y provoquen desbordamientos, la hoja de FestWeb empieza con `*, *::before, *::after { box-sizing: border-box; }` (UP02, apartado 6.4). Sin esta regla, una tarjeta con `width: 100%` y `padding: 1rem` mide `100% + 2rem` y se sale de su contenedor.

### La longitud de las líneas

Un párrafo que ocupa los 1200 píxeles del contenedor tiene líneas de más de 150 caracteres. Al terminar una, el ojo se pierde buscando el principio de la siguiente. Lo cómodo son **entre 45 y 75 caracteres**. La unidad `ch` lo expresa directamente:

```css
.presentacion__descripcion {
  max-width: 65ch;
}
```

## 2.3. Imágenes y vídeos adaptables

Una imagen se muestra a su tamaño real: una foto de 1600 píxeles de ancho medirá 1600 píxeles en cualquier pantalla. Esta regla, que va en la configuración global de la hoja, lo impide:

```css
img,
video {
  display: block;
  max-width: 100%;
  height: auto;
}
```

- `max-width: 100%`: la imagen se reduce si su contenedor es más estrecho, pero **nunca se amplía** por encima de su tamaño real (se vería pixelada).
- `height: auto`: la altura se recalcula para mantener la proporción. Sin esta línea, la imagen se deformaría.
- `display: block`: elimina el pequeño hueco que el navegador deja debajo de las imágenes porque, por defecto, son elementos en línea y se colocan sobre la línea base del texto.

!!! tip "Escribe siempre `width` y `height` en el HTML"

    ```html
    <img src="imagenes/evento-musica.webp" alt="Escenario del Festival Mediterráneo" width="800" height="450">
    ```

    Con esos atributos, el navegador conoce la **proporción** de la imagen antes de descargarla y le reserva su hueco. Así el texto no «salta» hacia abajo cuando la imagen termina de cargar. La regla `height: auto` de la hoja se encarga de que el tamaño final se adapte.

### Imágenes con la misma proporción

Las fotos de los eventos tienen tamaños distintos. Para que todas las tarjetas tengan una imagen igual de alta, fijamos una proporción y dejamos que la foto **recorte** lo que sobra:

```css
.tarjeta-evento__imagen {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

- `aspect-ratio: 16 / 9`: la caja de la imagen será 16 partes de ancho por 9 de alto.
- `object-fit: cover`: la foto llena la caja sin deformarse; lo que no cabe se recorta. Con `contain` se vería entera, pero dejaría franjas vacías.

### Vídeos incrustados

Un vídeo de YouTube o Vimeo se inserta con un `<iframe>`, que no se adapta solo. Con `aspect-ratio` se resuelve igual:

```css
.video-evento {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
}
```

!!! salto-pagina-pdf ""

## 2.4. Contenido que no cabe

Aunque los contenedores sean flexibles, hay contenidos que no se pueden estrechar.

**Palabras muy largas.** Una dirección web o un correo electrónico no se cortan, porque no tienen espacios:

```css
.tarjeta-evento__datos {
  overflow-wrap: anywhere;
}
```

`overflow-wrap: anywhere` permite partirlas por cualquier punto cuando no caben en la línea.

**Tablas.** Una tabla de horarios con seis columnas no cabe en un móvil, y no tiene sentido aplastarla. En ese caso, el desplazamiento horizontal sí es aceptable, pero **solo en la tabla**, no en toda la página:

```html
<div class="tabla-desplazable">
  <table>
    <!-- Horarios del festival -->
  </table>
</div>
```

```css
.tabla-desplazable {
  overflow-x: auto;
}
```

La página no se mueve; la tabla se puede desplazar dentro de su caja.

## 2.5. Textos adaptables con `clamp()`

Un título de `3.5rem` (56 píxeles) queda bien en un ordenador, pero en un móvil una sola palabra puede ocupar media pantalla. Queremos que el tamaño **crezca con la ventana**, pero con límites. Para eso está `clamp()`:

```css
.titulo-pagina {
  font-size: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);
}
```

- **Mínimo**, `2rem`: el título nunca será menor de 32 píxeles.
- **Ideal**, `1.5rem + 2.5vw`: una parte fija más una parte que crece con la anchura de la ventana.
- **Máximo**, `3.5rem`: nunca pasará de 56 píxeles.

| Anchura de la ventana { .table-full-container .table-cl-secundario .table-bg-principal } | Valor ideal { .table-cl-secundario .table-bg-principal } | Tamaño final { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| 360 px | 24 + 9 = 33 px | 33 px |
| 768 px | 24 + 19,2 = 43,2 px | 43,2 px |
| 1280 px | 24 + 32 = 56 px | 56 px (el máximo) |
| 1920 px | 24 + 48 = 72 px | 56 px (el máximo) |

!!! warning "¿Por qué no escribir solo `5vw`?"

    `font-size: 5vw` tiene dos problemas. Sin límites, el texto es diminuto en un móvil y enorme en un monitor. Y, sobre todo, **no responde al zoom**: si una persona amplía la página al 200 %, la ventana no cambia de anchura y el texto tampoco crece. Sumar una parte en `rem` (`1.5rem + 2.5vw`) mantiene el zoom funcionando.

Usa `clamp()` en los títulos grandes. El texto de los párrafos no necesita cambiar: `1rem` se lee bien en cualquier pantalla.

## 2.6. La base adaptable de FestWeb

Con todo lo anterior, la sección de configuración global y los primeros componentes de la hoja de FestWeb quedan así:

```css
/* 2. Configuración global */

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Poppins", sans-serif;
  color: var(--color-texto);
  background-color: var(--color-fondo);
}

img,
video {
  display: block;
  max-width: 100%;
  height: auto;
}

/* 3. Estructura */

.contenedor {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}

/* 4. Componentes */

.titulo-pagina {
  font-size: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);
}

.presentacion__descripcion {
  max-width: 65ch;
}

.tarjeta-evento__imagen {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

Todavía no hemos colocado las tarjetas en columnas, pero ya ningún elemento se sale de la pantalla. Distribuir las tarjetas será el trabajo de Flexbox y Grid.

!!! example "Práctica guiada · Arreglar la página rígida"

    Abre el archivo `rigida.html` de la práctica del apartado 1.

    1. Añade al principio del bloque `<style>` la regla de `box-sizing` y la de `img, video` del apartado 2.6.
    2. Cambia `.contenedor` por la versión con `min()`. Recarga la página a `390px`: ¿sigue habiendo desplazamiento horizontal?
    3. Sí: el listado tiene tres columnas de `380px`. Sustituye su `grid-template-columns` por `1fr` (una columna que ocupa todo; lo explicaremos en el apartado 4). Recarga.
    4. Borra la regla `.tarjeta-evento img { width: 600px; }` y añade la de `.tarjeta-evento__imagen` (añade también la clase a las tres imágenes en el HTML).
    5. Añade `class="titulo-pagina"` al `<h1>` y la regla con `clamp()`.
    6. Vuelve a pegar la línea de la consola del apartado 1. No debería marcar nada.
    7. Desactiva el modo dispositivo y estrecha y ensancha la ventana del navegador. Observa cómo cambia el tamaño del título y cómo el contenedor deja de crecer al llegar a `75rem`.
    8. Por último, amplía la página con `Ctrl` + `+` hasta el 200 %. El título debe crecer.

---

## Resumen de la sesión 1

- El **diseño responsive** adapta una única página a cualquier anchura combinando composiciones flexibles, recursos adaptables, puntos de ruptura y comprobación continua.
- La mayoría de los problemas en un móvil vienen de **anchuras fijas**. Ocultarlos con `overflow-x: hidden` no los arregla: hay que localizar el elemento que desborda.
- La etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1">` es imprescindible para que el móvil use su anchura real. No se debe bloquear el zoom.
- Los puntos de ruptura se eligen cuando **el contenido** se ve mal, no según modelos de dispositivos.
- Los contenedores combinan una anchura relativa con un límite: `width: min(100% - 2rem, 75rem)`.
- Las imágenes llevan `max-width: 100%` y `height: auto`; `aspect-ratio` y `object-fit: cover` igualan su proporción.
- `min()`, `max()` y `clamp()` ponen límites a un valor. Los títulos usan `clamp()` con una parte en `rem` para que respeten el zoom.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué diferencia hay entre un diseño adaptable y uno responsive?"

    El adaptable tiene varios diseños fijos y salta de uno a otro según la anchura; entre esos puntos no se ajusta. El responsive es flexible en todas las anchuras y, además, cambia la distribución en los puntos en que hace falta (apartado 1.1).

??? question "2. Una página se ve bien en el simulador del navegador, pero en el móvil aparece diminuta, como si fuera la versión de escritorio reducida. ¿Qué es lo primero que revisarías?"

    Que el `<head>` tenga la etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1">`. Sin ella, el móvil finge medir unos 980 píxeles y reduce la página (apartado 1.3).

??? question "3. Un compañero ha resuelto el desplazamiento horizontal con `body { overflow-x: hidden; }`. ¿Por qué no es una buena solución?"

    Porque el contenido que no cabe sigue ahí, pero cortado: la persona usuaria no puede llegar a él. Hay que encontrar el elemento que desborda y corregir su anchura (apartado 1.2).

??? question "4. ¿Cuánto medirá `.contenedor { width: min(100% - 2rem, 75rem); }` en una ventana de 400 px? ¿Y en una de 1600 px?"

    A 400 px, `100% - 2rem` son 368 px, que es menor que 1200 px: medirá 368 px. A 1600 px, `100% - 2rem` son 1568 px, que es mayor: medirá `75rem`, 1200 px (apartados 2.1 y 2.2).

??? question "5. ¿Qué hace cada declaración de la regla `img { max-width: 100%; height: auto; }`?"

    `max-width: 100%` impide que la imagen sea más ancha que su contenedor, sin ampliarla por encima de su tamaño real. `height: auto` recalcula la altura para que la imagen no se deforme (apartado 2.3).

??? question "6. Las fotos de las tres tarjetas tienen proporciones distintas y las tarjetas quedan desiguales. ¿Cómo lo arreglas sin editar las fotos?"

    Con `aspect-ratio: 16 / 9` para dar a todas la misma proporción y `object-fit: cover` para que la foto llene la caja recortando lo que sobra, sin deformarse (apartado 2.3).

??? question "7. ¿Por qué `font-size: clamp(2rem, 1.5rem + 2.5vw, 3.5rem)` es mejor que `font-size: 5vw`?"

    Porque tiene un mínimo y un máximo, así que no queda diminuto en un móvil ni enorme en un monitor, y porque la parte en `rem` hace que el título crezca al ampliar con el zoom. Con `5vw` el zoom no tiene efecto (apartado 2.5).

??? question "8. Una tabla de horarios no cabe en el móvil. ¿Dónde aplicarías `overflow-x: auto`?"

    En un contenedor que envuelve solo la tabla, por ejemplo `.tabla-desplazable`. Así se desplaza la tabla dentro de su caja, pero no la página entera (apartado 2.4).

!!! salto-pagina-pdf ""
