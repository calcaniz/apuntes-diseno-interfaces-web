---
title: Mobile first, media queries y comprobación
---

# 5. Mobile first, media queries y comprobación

!!! abstract "Sesión 3 · Mobile first"

    **Apartado:** 5. Mobile first, media queries y comprobación

    **Al terminar la sesión serás capaz de:**

    - Explicar la estrategia *mobile first* y por qué usa `min-width`.
    - Escribir *media queries* y ordenarlas correctamente en la hoja de estilos.
    - Elegir los puntos de ruptura a partir del contenido.
    - Distinguir los cambios que necesitan una *media query* de los que resuelven Flexbox y Grid por sí mismos.
    - Adaptar la interfaz a las preferencias de la persona usuaria, como reducir el movimiento.
    - Comprobar una interfaz en muchas anchuras, con zoom y en un dispositivo real.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada, más la actividad A03.02.

Con lo que sabemos, FestWeb ya se adapta bastante: el contenedor es fluido, las imágenes no desbordan y el listado cambia de columnas solo. Pero hay cambios que Flexbox y Grid no pueden decidir por sí mismos:

- En el móvil, el menú se lee mejor en vertical, con enlaces grandes; en el ordenador, en una fila.
- La ficha del evento debe tener una columna en el móvil y dos en el ordenador (apartado 4.5).
- En pantallas grandes, la presentación puede tener más espacio a su alrededor.

Para estos cambios usamos las **media queries**: bloques de reglas que solo se aplican si se cumple una condición, como que la ventana mida al menos cierta anchura.

## 5.1. La estrategia mobile first

Hay dos maneras de escribir una hoja responsive:

| Estrategia { .table-full-container .table-cl-secundario .table-bg-principal } | Estilos base (sin condición) { .table-cl-secundario .table-bg-principal } | Las *media queries*… { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Desktop first** | La versión de escritorio. | …**deshacen** cosas para pantallas más pequeñas (`max-width`). |
| **Mobile first** | La versión móvil. | …**añaden** mejoras cuando hay más espacio (`min-width`). |

Trabajaremos siempre **mobile first**, por tres motivos:

1. **La versión móvil es la más sencilla.** Casi todo va en una columna, que es el comportamiento natural del HTML. Partir de ella significa escribir menos CSS.
2. **Las *media queries* solo añaden.** En desktop first hay que deshacer columnas, anchuras y alineaciones; en mobile first solo se añaden. Hay menos reglas y menos conflictos.
3. **Obliga a decidir qué es importante.** En una pantalla pequeña no cabe todo a la vez: hay que pensar qué va primero.

```css
/* Estilos base: móvil */
.listado-eventos {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--espacio-md);
}

/* Mejora: a partir de 48rem */
@media (min-width: 48rem) {
  .listado-eventos {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

!!! info "Idea clave"

    Mobile first no significa diseñar **solo** para móviles. Significa **empezar** por la situación más limitada y mejorar la interfaz a medida que aumenta el espacio.

## 5.2. Cómo se escribe una media query

```css
@media (min-width: 48rem) {
  .navegacion {
    flex-direction: row;
  }
}
```

- `@media` abre la consulta.
- `(min-width: 48rem)` es la **condición**: «si la ventana mide **al menos** `48rem`».
- Dentro de las llaves van reglas CSS normales, con su selector y sus declaraciones.

Dentro de una *media query* solo se escriben las propiedades que **cambian**. Las demás ya vienen de los estilos base.

!!! tip "¿Por qué `rem` y no `px` en las condiciones?"

    `48rem` son 768 px con la letra por defecto. Pero si una persona ha configurado su navegador con letra más grande, `48rem` son más píxeles, y la *media query* se activa más tarde. Así, si el texto es grande, la página mantiene una columna más tiempo y no quedan columnas estrechas con dos palabras por línea.

### El orden importa

Una *media query* no añade especificidad. Si dos reglas empatan, gana la que está **después** (UP02, apartado 4.5). Por eso, en mobile first, las *media queries* se ordenan **de menor a mayor anchura**:

```css
.tarjeta-evento { padding: var(--espacio-md); }      /* base */

@media (min-width: 48rem) {
  .tarjeta-evento { padding: var(--espacio-lg); }    /* ≥ 768 px */
}

@media (min-width: 64rem) {
  .tarjeta-evento { padding: var(--espacio-xl); }    /* ≥ 1024 px */
}
```

A 1280 px se cumplen las dos condiciones, y gana la última. Si las escribiéramos al revés, a 1280 px ganaría la de `48rem` y la de `64rem` no tendría efecto nunca.

### Otras condiciones

| Condición { .table-full-container .table-cl-secundario .table-bg-principal } | Se cumple cuando… { .table-cl-secundario .table-bg-principal } |
|---|---|
| `(min-width: 48rem)` | La ventana mide **al menos** `48rem`. La más usada en mobile first. |
| `(max-width: 47.99rem)` | La ventana mide **como mucho** eso. Útil para algo que solo ocurre en móvil. |
| `(orientation: landscape)` | La ventana es más ancha que alta. |
| `(hover: hover)` | El dispositivo tiene un puntero que puede pasar por encima, como un ratón. |
| `(prefers-reduced-motion: reduce)` | La persona ha pedido al sistema que reduzca las animaciones (apartado 5.6). |
| `print` | Se está imprimiendo la página (UP02, apartado 2.4). |

Se pueden combinar con `and`: `@media (min-width: 48rem) and (orientation: landscape)`.

!!! info "Sintaxis moderna"

    Los navegadores actuales también aceptan comparaciones: `@media (width >= 48rem)` es lo mismo que `@media (min-width: 48rem)`. Las dos son correctas. En estos apuntes usaremos `min-width`, que es la que encontrarás en casi toda la documentación y en Bootstrap.

!!! salto-pagina-pdf ""

## 5.3. Elegir los puntos de ruptura

Un **punto de ruptura** (*breakpoint*) es la anchura en la que cambia la distribución. Como vimos en el apartado 1.5, no se eligen por dispositivos, sino **cuando el contenido se ve mal**:

1. Abre la página en el modo dispositivo, con la anchura más pequeña (unos 360 px).
2. Ensancha la ventana **poco a poco**.
3. Detente cuando algo empiece a verse mal o a desaprovechar espacio: las tarjetas son demasiado anchas, las líneas de texto demasiado largas, el menú vertical ocupa media pantalla…
4. Esa anchura, redondeada, es un punto de ruptura. Añade una *media query* y sigue ensanchando.

En FestWeb usaremos **dos** puntos de ruptura, que coinciden con lo que sale al hacer este proceso:

| Punto de ruptura { .table-full-container .table-cl-secundario .table-bg-principal } | Equivale a { .table-cl-secundario .table-bg-principal } | Qué cambia en FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Base (sin condición) | Desde 0 | Todo en una columna; menú vertical. |
| `48rem` | 768 px | Menú en horizontal; dos columnas de tarjetas. |
| `64rem` | 1024 px | Cabecera en una sola fila; tres columnas; ficha del evento en dos columnas. |

Dos o tres puntos de ruptura bastan para la mayoría de las páginas. Si necesitas siete, probablemente estás corrigiendo con *media queries* algo que debería resolver Flexbox o Grid.

!!! warning "Las propiedades personalizadas no funcionan en las condiciones"

    `@media (min-width: var(--punto-medio))` **no funciona**: las condiciones se evalúan antes que las variables. Hay que escribir el valor. En el apartado 7 veremos que Sass sí permite guardar los puntos de ruptura en variables.

## 5.4. FestWeb mobile first

Partimos de la cabecera del apartado 3.6. En el móvil, sus tres bloques van uno debajo de otro y el menú es vertical, con enlaces grandes y fáciles de pulsar:

```css
/* Base: móvil */

.cabecera__contenido {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--espacio-md);
  padding-block: var(--espacio-md);
}

.logotipo {
  align-self: center;
}

.navegacion {
  display: flex;
  flex-direction: column;
  gap: var(--espacio-xs);
  text-align: center;
}

.navegacion a {
  display: block;
  padding: var(--espacio-sm) var(--espacio-md);
}

.listado-eventos {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--espacio-lg);
}
```

Desde `48rem`, el menú pasa a una fila y el listado, a dos columnas:

```css
@media (min-width: 48rem) {
  .navegacion {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }

  .listado-eventos {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

Desde `64rem`, la cabecera entera va en una fila, el listado tiene tres columnas y la ficha del evento, dos:

```css
@media (min-width: 64rem) {
  .cabecera__contenido {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .logotipo {
    align-self: auto;
  }

  .listado-eventos {
    grid-template-columns: repeat(3, 1fr);
  }

  .ficha {
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "cabecera  cabecera"
      "principal lateral"
      "pie       pie";
  }
}
```

!!! tip "¿Dónde van las media queries en la hoja?"

    Hay dos costumbres: todas juntas al final de la hoja, o cada una justo después del componente al que afecta. La segunda es más fácil de mantener, porque todo lo de un componente está junto. Elijas la que elijas, sé coherente y respeta el orden de menor a mayor.

!!! salto-pagina-pdf ""

## 5.5. Evitar media queries innecesarias

Antes de añadir una *media query*, pregúntate si Flexbox o Grid pueden resolverlo solos. Este listado se adapta a cualquier anchura sin ninguna:

```css
.listado-eventos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--espacio-lg);
}
```

| Solución { .table-full-container .table-cl-secundario .table-bg-principal } | Ventaja { .table-cl-secundario .table-bg-principal } | Inconveniente { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Columnas con *media queries* | Controlas exactamente cuántas columnas hay en cada tramo. | Más código; entre un punto de ruptura y otro, las tarjetas pueden quedar muy anchas. |
| `auto-fit` + `minmax()` | Una sola regla; se adapta de forma continua. | No decides el número exacto de columnas. |

Lo mismo ocurre con `flex-wrap: wrap`, `clamp()` o `min()`: cada uno resuelve una adaptación sin condiciones. Reserva las *media queries* para los **cambios de estructura**: pasar el menú de columna a fila, reorganizar las áreas de una página…

## 5.6. Respetar las preferencias de la persona usuaria

Las *media queries* no solo preguntan por el tamaño. También pueden preguntar por las **preferencias** configuradas en el sistema operativo.

Algunas personas se marean o se distraen con las animaciones, y activan la opción **Reducir movimiento** de su sistema. Podemos respetarla:

```css
.tarjeta-evento {
  transition: transform 0.2s ease;
}

.tarjeta-evento:hover {
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .tarjeta-evento {
    transition: none;
  }

  .tarjeta-evento:hover {
    transform: none;
  }
}
```

Del mismo modo, `(hover: hover)` permite aplicar efectos de paso del ratón solo en dispositivos que tienen ratón: en una pantalla táctil, un `:hover` se queda «pegado» después de tocar.

## 5.7. No ocultar contenido esencial

Es tentador resolver la falta de espacio con `display: none`:

```css
/* Mala práctica */
@media (max-width: 47.99rem) {
  .tarjeta-evento__datos {
    display: none;
  }
}
```

Pero quien visita FestWeb desde el móvil necesita la fecha y el lugar tanto como quien lo hace desde el ordenador. Antes de ocultar algo, pregúntate:

- ¿Lo necesita la persona usuaria para completar su tarea?
- ¿Puede colocarse en otro sitio o resumirse?
- ¿Puede quedar plegado, pero accesible, en un desplegable?

Responsive significa **reorganizar** el contenido, no recortarlo.

!!! salto-pagina-pdf ""

## 5.8. Comprobar una interfaz responsive

Probar en dos o tres tamaños no basta: una página puede funcionar a 390 y a 1280 px y romperse a 900. Hay que comprobarla de forma sistemática.

### El modo dispositivo del navegador

Chrome y Edge: `F12` y después `Ctrl` + `Mayús` + `M`. Firefox: `Ctrl` + `Mayús` + `M` directamente.

- En la lista **Dimensiones** puedes elegir un modelo de teléfono, pero es más útil la opción **Adaptable** (*Responsive*), que permite escribir cualquier anchura o **arrastrar** el borde.
- En el menú de tres puntos de la barra del modo dispositivo, activa **Mostrar consultas de medios**. Aparecen unas barras de colores con tus *media queries*: al pulsar una, la ventana salta a ese punto de ruptura.

### Lista de comprobación

| Comprobación { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Sin desplazamiento horizontal | Arrastra desde 320 hasta 1920 px. No debe aparecer nunca la barra horizontal. |
| Puntos de ruptura | Detente justo antes y justo después de cada uno (767 y 768 px, 1023 y 1024 px). |
| Textos | Ningún texto cortado ni montado sobre otro; líneas ni muy cortas ni muy largas. |
| Imágenes | No se deforman ni se salen de su contenedor. |
| Zonas de pulsación | En el móvil, enlaces y botones grandes y separados. |
| Teclado | Recorre la página con `Tab`: el foco se ve y sigue un orden lógico en todas las anchuras. |
| Zoom | Amplía al 200 % en una ventana de escritorio. Todo debe seguir legible y sin desplazamiento horizontal. |
| Dispositivo real | Al menos una prueba en un móvil de verdad: el simulador no reproduce el tacto ni el rendimiento. |

!!! info "El zoom y el diseño responsive"

    Las pautas de accesibilidad WCAG piden que el contenido se pueda leer sin desplazamiento horizontal con una anchura de **320 píxeles CSS**. Es la anchura que queda al ampliar al 400 % una ventana de 1280 px. Por eso una página bien hecha mobile first también funciona bien con zoom: al ampliar, el navegador «estrecha» la página y se aplican los estilos del móvil.

Para probar en el móvil la página que tienes en el ordenador, puedes publicarla en GitHub Pages o usar la extensión *Live Server* de Visual Studio Code y abrir desde el móvil la dirección IP del ordenador, con los dos dispositivos en la misma red wifi.

## 5.9. Errores frecuentes

| Error { .table-full-container .table-cl-secundario .table-bg-principal } | Por qué es un problema { .table-cl-secundario .table-bg-principal } |
|---|---|
| Empezar por el escritorio y «arreglar» el móvil con `max-width`. | Muchas reglas que deshacen otras; conflictos difíciles de seguir. |
| Media queries en orden de mayor a menor con `min-width`. | La pequeña, al ir después, anula a la grande. |
| Un punto de ruptura por cada modelo de teléfono. | La hoja crece sin control y los modelos cambian cada año. |
| Anchuras fijas dentro de las media queries (`width: 420px`). | Vuelven a aparecer los problemas de la interfaz rígida en tamaños intermedios. |
| Copiar en la media query todas las propiedades del estilo base. | Código repetido: si cambia una, hay que cambiarla en todas partes. |
| Ocultar contenido para que quepa. | Quien usa el móvil pierde información. |
| Comprobar solo en 390 y 1280 px. | Los problemas suelen aparecer en las anchuras intermedias. |

!!! example "Práctica guiada · Caza los puntos de ruptura"

    Trabaja con `index.html` y `evento.html` de FestWeb.

    1. Escribe en `estilos.css` los estilos base del apartado 5.4 (sustituye las reglas de la cabecera y el listado que ya tenías) y comprueba la página a `360px`.
    2. Activa el modo dispositivo en **Adaptable** y ensancha la ventana poco a poco. Anota en qué anchura el menú vertical empieza a parecer **excesivo** y en cuál las tarjetas de una columna son **demasiado anchas**.
    3. Añade la *media query* de `48rem`. ¿Coincide con las anchuras que habías anotado? Si no, ¿qué valor habrías elegido tú?
    4. Añade la de `64rem`. Activa **Mostrar consultas de medios** y pulsa sobre cada barra para saltar a cada punto de ruptura.
    5. Abre `evento.html` y quita el comentario de la regla de dos columnas de `.ficha`. Muévela **dentro** de la *media query* de `64rem`. Comprueba que en el móvil tiene una columna y en el escritorio, dos.
    6. Cambia el orden de las dos *media queries*, de forma que la de `64rem` vaya antes. Recarga a 1280 px: ¿cuántas columnas tiene el listado? Explica por qué y vuelve a dejarlas en su orden.
    7. Recorre la lista de comprobación del apartado 5.8 en `index.html`. Prueba también el zoom al 200 %.

---

## Resumen de la sesión 3

- Las **media queries** aplican reglas solo cuando se cumple una condición: `@media (min-width: 48rem) { … }`.
- En **mobile first**, los estilos base son los del móvil y las *media queries* con `min-width` **añaden** mejoras. Hay menos código y menos conflictos que en desktop first.
- Las condiciones se escriben en `rem` para que respeten el tamaño de letra del navegador. No admiten propiedades personalizadas.
- Las *media queries* no suben la especificidad: se ordenan **de menor a mayor** anchura para que gane la mayor.
- Los puntos de ruptura se buscan ensanchando la ventana hasta que el contenido se ve mal. En FestWeb son `48rem` y `64rem`.
- Antes de crear una *media query*, comprueba si `auto-fit`, `flex-wrap` o `clamp()` resuelven el cambio solos.
- `prefers-reduced-motion` permite respetar a quien pide menos animaciones. El contenido esencial no se oculta en el móvil.
- Una interfaz se comprueba arrastrando por todas las anchuras, en los puntos de ruptura, con el teclado, con zoom al 200 % y en un dispositivo real.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué contienen los estilos base en una hoja mobile first? ¿Y las media queries?"

    Los estilos base contienen la versión móvil, que se aplica en todas las anchuras. Las *media queries*, con `min-width`, solo contienen las propiedades que cambian cuando hay más espacio (apartado 5.1).

??? question "2. Una tarjeta tiene `padding: 1rem` en los estilos base, `1.5rem` desde `48rem` y `2rem` desde `64rem`. ¿Qué relleno tiene a 390, a 800 y a 1280 px?"

    A 390 px no se cumple ninguna condición: `1rem`. A 800 px se cumple la de `48rem`: `1.5rem`. A 1280 px se cumplen las dos, y gana la última: `2rem` (apartado 5.2).

??? question "3. ¿Qué ocurriría en la pregunta anterior si la media query de `64rem` estuviera escrita antes que la de `48rem`?"

    A 1280 px se cumplirían las dos, pero ganaría la de `48rem` por estar después: la tarjeta tendría `1.5rem` y la regla de `64rem` no tendría efecto nunca (apartado 5.2).

??? question "4. ¿Por qué es preferible `@media (min-width: 48rem)` a `@media (min-width: 768px)`?"

    Porque con `rem` el punto de ruptura respeta el tamaño de letra que la persona ha configurado en su navegador: si usa letra más grande, la página mantiene la distribución estrecha más tiempo y no aparecen columnas demasiado estrechas (apartado 5.2).

??? question "5. Un compañero ha creado `@media (min-width: var(--punto-medio))` y no funciona. ¿Por qué?"

    Porque las condiciones de las *media queries* no admiten propiedades personalizadas. Hay que escribir el valor, o usar una variable de Sass, que se sustituye al compilar (apartados 5.3 y 7).

??? question "6. ¿Cómo eliges un punto de ruptura?"

    Ensanchando la ventana poco a poco en el modo dispositivo, desde la anchura más pequeña, hasta que el contenido empieza a verse mal o a desaprovechar espacio. No se eligen por modelos de dispositivos (apartado 5.3).

??? question "7. Para que el listado tenga una, dos o tres columnas, ¿qué alternativa hay a escribir dos media queries?"

    `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));`, que calcula el número de columnas según el espacio, sin condiciones (apartado 5.5).

??? question "8. ¿Por qué no debes ocultar la fecha y el lugar del evento en el móvil para ganar espacio?"

    Porque es información esencial y quien visita la página desde el móvil la necesita igual. Responsive significa reorganizar el contenido, no eliminarlo (apartado 5.7).

??? question "9. ¿Qué relación hay entre el zoom del navegador y el diseño responsive?"

    Al ampliar, el navegador reduce la anchura disponible en píxeles CSS: con un 400 % de zoom, una ventana de 1280 px equivale a 320 px. Si la página es responsive, se aplican los estilos del móvil y se sigue leyendo sin desplazamiento horizontal (apartado 5.8).

!!! salto-pagina-pdf ""
