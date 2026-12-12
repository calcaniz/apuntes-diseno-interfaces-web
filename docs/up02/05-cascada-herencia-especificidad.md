---
title: Cascada, herencia y especificidad
---

# 4. Cascada, herencia y especificidad

Es muy habitual que **varias reglas** intenten cambiar la misma propiedad del mismo elemento. Fíjate en el botón de nuestra tarjeta:

```html
<article class="tarjeta-evento">
  <a class="boton" href="evento.html">Ver evento</a>
</article>
```

```css
a {
  color: #3b82e6;
}

.tarjeta-evento a {
  color: #000000;
}

.boton {
  color: #213fc2;
}
```

Las tres reglas seleccionan el botón. ¿De qué color se verá? Para decidirlo, el navegador aplica la **cascada**: el conjunto de criterios que deciden qué declaración gana. Al final del apartado sabrás la respuesta y, sobre todo, por qué.

## 4.1. Cómo decide la cascada

Cuando dos declaraciones chocan, el navegador las compara con estos criterios, **en este orden**. En cuanto uno de ellos decide, no se miran los siguientes:

1. **Origen e importancia:** ¿quién ha escrito la regla?, ¿lleva `!important`?
2. **Estilos en línea:** ¿está escrita en el atributo `style`?
3. **Especificidad:** ¿qué selector es más concreto?
4. **Orden de aparición:** ¿cuál aparece más tarde?

En el trabajo diario casi todos los conflictos se resuelven en los puntos 3 y 4, porque todas las reglas las escribimos nosotros, sin `!important`.

## 4.2. Origen e importancia

Las reglas pueden venir de tres **orígenes**:

- **Navegador:** sus estilos predeterminados (apartado 1.3).
- **Usuario:** preferencias que la persona configura en su navegador, por ejemplo un tamaño de letra mayor.
- **Autor:** nuestras hojas de estilo.

En condiciones normales, **las reglas del autor ganan** a las del usuario y a las del navegador. Pero si una declaración lleva `!important`, el orden **se invierte**: las del usuario ganan a las del autor. Así se protegen las necesidades de accesibilidad de las personas, que siempre tienen la última palabra.

| Prioridad { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo de declaración { .table-cl-secundario .table-bg-principal } |
|:---:|---|
| 1 (la más baja) | Normales del navegador |
| 2 | Normales del usuario |
| 3 | Normales del autor |
| 4 | `!important` del autor |
| 5 | `!important` del usuario |
| 6 (la más alta) | `!important` del navegador |

## 4.3. Estilos en línea

Las declaraciones escritas en el atributo `style` ganan a cualquier regla normal de nuestras hojas, sea cual sea su selector:

```html
<a class="boton" href="evento.html" style="color: #000000;">Ver evento</a>
```

Por eso, si un elemento no hace caso a tu hoja de estilos, revisa si tiene un atributo `style`.

## 4.4. Especificidad

Si las dos declaraciones vienen de nuestra hoja y ninguna lleva `!important`, gana la que tiene el **selector más específico**, es decir, el que describe el elemento con más precisión.

La especificidad se escribe como tres números **(A, B, C)**:

- **A:** número de **identificadores** (`#cabecera`).
- **B:** número de **clases**, **atributos** (`[type="email"]`) y **pseudoclases** (`:hover`).
- **C:** número de **etiquetas** (`a`, `h2`) y **pseudoelementos** (`::before`).

El selector universal `*` y los combinadores no suman nada. La pseudoclase `:not()` no cuenta, pero sí lo que va dentro de su paréntesis.

| Selector { .table-full-container .table-cl-secundario .table-bg-principal } | A { .table-cl-secundario .table-bg-principal } | B { .table-cl-secundario .table-bg-principal } | C { .table-cl-secundario .table-bg-principal } | Especificidad { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|:---:|:---:|
| `a` | 0 | 0 | 1 | `(0,0,1)` |
| `.boton` | 0 | 1 | 0 | `(0,1,0)` |
| `.tarjeta-evento a` | 0 | 1 | 1 | `(0,1,1)` |
| `.boton:hover` | 0 | 2 | 0 | `(0,2,0)` |
| `a.boton::after` | 0 | 1 | 2 | `(0,1,2)` |
| `#cabecera .boton` | 1 | 1 | 0 | `(1,1,0)` |

Los números se comparan **de izquierda a derecha**, como cuando ordenamos palabras en el diccionario: primero la A; si empatan, la B; si empatan, la C. Por eso `(1,0,0)` gana a `(0,15,30)`: **un solo identificador pesa más que cualquier cantidad de clases**. Es el motivo por el que no usamos identificadores para dar estilo.

### Volvamos al botón

| Regla { .table-full-container .table-cl-secundario .table-bg-principal } | Especificidad { .table-cl-secundario .table-bg-principal } |
|---|:---:|
| `a { color: #3b82e6; }` | `(0,0,1)` |
| `.tarjeta-evento a { color: #000000; }` | `(0,1,1)` ← **gana** |
| `.boton { color: #213fc2; }` | `(0,1,0)` |

El botón se verá **negro**. Aunque `.boton` es la clase del propio botón, `.tarjeta-evento a` tiene una clase **y además** una etiqueta. Este tipo de sorpresas es el motivo por el que conviene usar selectores sencillos, de una sola clase (apartado 3.8).

## 4.5. Orden de aparición

Si dos declaraciones empatan en todo lo anterior, **gana la última**:

```css
.boton {
  border-color: #50c9e9;
}

.boton {
  border-color: #213fc2;   /* gana: aparece después */
}
```

Esto también se aplica entre hojas: las reglas de una hoja enlazada después pueden sustituir a las de otra anterior con la misma especificidad (apartado 2.4).

## 4.6. `!important`: solo como último recurso

`!important` hace que una declaración gane por encima de la especificidad y del orden:

```css
.boton {
  color: #213fc2 !important;
}
```

Parece una solución cómoda, pero es una trampa. Para sustituir después esa declaración, alguien tendrá que escribir otra con `!important` **y** más especificidad, y así se acaba en una guerra de `!important` que nadie entiende. Antes de usarlo, busca la causa del conflicto en el inspector (apartado 4.8).

## 4.7. Herencia

Algunas propiedades se **heredan**: si se aplican a un elemento, sus descendientes las reciben automáticamente, salvo que tengan una regla propia.

```css
body {
  color: #213fc2;
  font-family: "Poppins", Arial, sans-serif;
}
```

Con estas dos líneas, **todo el texto** de la página tendrá ese color y esa tipografía. Por eso los estilos de texto se definen en `body` y no en cada elemento.

- **Se heredan** casi todas las propiedades de **texto**: `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align`…
- **No se heredan** las propiedades de la **caja**: `margin`, `padding`, `border`, `width`, `height`, `background-color`… Sería absurdo que todos los elementos de una tarjeta heredaran su borde.

Podemos forzar o anular la herencia con estos valores, válidos en cualquier propiedad:

| Valor { .table-full-container .table-cl-secundario .table-bg-principal } | Hace que la propiedad… { .table-cl-secundario .table-bg-principal } |
|---|---|
| `inherit` | Tome el valor de su elemento padre. |
| `initial` | Vuelva al valor inicial que define CSS para esa propiedad. |
| `unset` | Herede si es heredable; si no, use el valor inicial. |
| `revert` | Vuelva al valor que tendría sin nuestra hoja, normalmente el del navegador. |

Un uso típico: los enlaces no heredan el color de su padre porque el navegador les da su propio azul. Con `color: inherit` toman el color del texto que los rodea.

```css
.tarjeta-evento__titulo a {
  color: inherit;
}
```

!!! info "Herencia y cascada no son lo mismo"

    La cascada decide entre reglas que **seleccionan al mismo elemento**. La herencia actúa **solo si ninguna regla** selecciona al elemento para esa propiedad. Una regla propia, por poco específica que sea, gana siempre al valor heredado.

## 4.8. Ver los conflictos en el inspector

Las herramientas de desarrollo muestran la cascada en directo. Selecciona un elemento en la pestaña **Elementos** y mira el panel **Estilos**:

- Las reglas aparecen **ordenadas de más a menos prioridad**.
- Las declaraciones que han perdido aparecen **tachadas**.
- Junto a cada regla se indica el **archivo y la línea** donde está escrita.
- En Chrome y Edge, al pasar el ratón por un selector aparece su **especificidad**.
- Las propiedades heredadas aparecen agrupadas bajo **Heredado de…**

!!! example "Práctica guiada · ¿Quién gana?"

    Trabaja con el proyecto de las prácticas anteriores.

    1. Añade al final de `estilos.css` las tres reglas de la introducción de este apartado (`a`, `.tarjeta-evento a` y `.boton`).
    2. **Antes de mirar la página**, calcula la especificidad de cada selector y escribe de qué color crees que se verá el botón.
    3. Abre la página, haz clic derecho en el botón y elige **Inspeccionar**. En el panel **Estilos**, comprueba qué declaraciones están tachadas y pasa el ratón sobre cada selector para ver su especificidad.
    4. Cambia `.boton` por `.tarjeta-evento .boton`. Predice de nuevo el resultado y compruébalo. ¿Qué criterio de la cascada ha decidido ahora?
    5. Añade `style="color: #3b82e6;"` al enlace en el HTML. ¿Qué ocurre? ¿Por qué?
    6. Borra las reglas y el atributo `style` de prueba para dejar el proyecto limpio.

---

## Resumen de la sesión 2

- Los **selectores básicos** son el universal, el de etiqueta, el de **clase** (el más útil) y el de identificador (que evitaremos para dar estilo).
- Los **combinadores** seleccionan por relación: descendiente (espacio), hijo directo (`>`), hermano siguiente (`+`) y hermanos posteriores (`~`).
- Las **pseudoclases** (`:hover`, `:focus-visible`, `:nth-child()`…) seleccionan estados o posiciones; los **pseudoelementos** (`::before`, `::after`…) seleccionan partes o crean cajas.
- El foco nunca se elimina sin dar una alternativa visible, y el contenido importante no se añade con `::before` ni `::after`.
- La **cascada** decide por este orden: origen e importancia, estilos en línea, **especificidad** `(A,B,C)` y **orden de aparición**.
- Las propiedades de **texto** se heredan; las de **caja**, no. El inspector muestra las declaraciones que pierden tachadas.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué evitamos usar identificadores (`#cabecera`) para dar estilo?"

    Porque un `id` es único y no se puede reutilizar, y porque su especificidad es tan alta que después es muy difícil sustituir sus estilos (apartados 3.1 y 4.4).

??? question "2. ¿Qué diferencia hay entre `.tarjeta-evento.tarjeta-evento--destacada` y `.tarjeta-evento .tarjeta-evento--destacada`?"

    Sin espacio, selecciona un elemento que tiene las dos clases. Con espacio, selecciona un elemento con la segunda clase que está dentro de otro con la primera (apartado 3.4).

??? question "3. ¿Qué selecciona `.tarjeta-evento > h2`? ¿Seleccionaría un `<h2>` que está dentro de un `<header>` dentro de la tarjeta?"

    Los `<h2>` que son hijos directos de una tarjeta. El `<h2>` dentro del `<header>` no, porque es descendiente pero no hijo directo (apartado 3.5).

??? question "4. Un compañero ha escrito `.boton:focus { outline: none; }` porque el contorno «queda feo». ¿Qué problema provoca?"

    Las personas que navegan con el teclado ya no saben qué elemento tiene el foco. Si se quita el contorno, hay que sustituirlo por otro indicador igual de visible (apartado 3.6).

??? question "5. ¿Por qué no deberías mostrar el texto «Entradas agotadas» con `::after`?"

    Porque es información importante y lo que se genera con `::after` es decorativo: no se puede seleccionar y algunos lectores de pantalla no lo leen. Debe ir en el HTML (apartado 3.7).

??? question "6. Calcula la especificidad de `.lista-eventos .tarjeta-evento:hover h2`."

    Dos clases y una pseudoclase suman 3 en B, y una etiqueta suma 1 en C: `(0,3,1)` (apartado 4.4).

??? question "7. Dos reglas tienen el selector `.boton` y cambian `background-color`. ¿Cuál se aplica?"

    La que aparece más tarde en la hoja, porque empatan en origen, importancia y especificidad (apartado 4.5).

??? question "8. Pones `color: #213fc2` en `body`, pero los enlaces siguen saliendo en el azul del navegador. ¿Por qué? ¿Cómo lo arreglas?"

    Porque el navegador tiene una regla propia para los enlaces, y una regla que selecciona al elemento gana siempre al valor heredado. Se arregla con `a { color: inherit; }` o dándoles un color en nuestra hoja (apartado 4.7).
