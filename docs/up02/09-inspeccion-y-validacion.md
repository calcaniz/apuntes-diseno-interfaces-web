---
title: Inspección y validación del CSS
---

# 8. Inspección y validación del CSS

!!! abstract "Sesión 4 · Control de calidad"

    **Apartados:** 8. Inspección y validación

    **Al terminar la sesión serás capaz de:**

    - Usar los paneles de las herramientas de desarrollo para analizar los estilos de un elemento.
    - Probar cambios en el navegador y trasladarlos a la hoja de estilos.
    - Reconocer y corregir los errores más frecuentes de CSS.
    - Validar una hoja de estilos con el validador del W3C.
    - Seguir un procedimiento ordenado para encontrar la causa de un problema.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada, más la actividad A02.03.

Un estilo que no se aplica, una tarjeta más ancha de lo previsto, un botón del color equivocado. Son problemas diarios para cualquier persona que escribe CSS. La diferencia entre perder una hora y resolverlo en dos minutos está en **saber dónde mirar**.

## 8.1. Las herramientas de desarrollo

Todos los navegadores actuales incluyen herramientas para analizar una página. Se abren con `F12`, con `Ctrl + Mayús + I` (`Cmd + Opción + I` en Mac) o con clic derecho sobre un elemento › **Inspeccionar**.

| Panel { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Elementos** | Ver el HTML tal como lo ha construido el navegador (el DOM) y seleccionar elementos. |
| **Estilos** | Ver todas las reglas que afectan al elemento, en orden de prioridad, y modificarlas. |
| **Calculado** | Ver el valor final de cada propiedad y el diagrama del modelo de caja. |
| **Consola** | Ver errores y mensajes, y probar código. |
| **Red** | Ver qué archivos se han cargado y cuáles han fallado. |

Los nombres cambian un poco según el navegador y el idioma, pero los paneles son los mismos.

## 8.2. Analizar un elemento

Con un elemento seleccionado, el panel **Estilos** muestra:

- Todas las reglas que lo seleccionan, **de más a menos prioridad** (apartado 4.8).
- Las declaraciones que han perdido en la cascada, **tachadas**.
- Las declaraciones no válidas, tachadas y con un **icono de aviso**.
- El **archivo y la línea** de cada regla: haciendo clic, se abre el archivo en esa línea.

Además, puedes:

- **Activar y desactivar** declaraciones con su casilla.
- **Cambiar valores** haciendo clic sobre ellos. En los números, las flechas del teclado suben y bajan el valor.
- **Forzar un estado** con el botón `:hov`, para ver cómo queda `:hover` o `:focus-visible` sin tener que pasar el ratón.

El panel **Calculado** muestra el **valor final** de cada propiedad, ya resuelta la cascada y la herencia, y convertido a píxeles: si escribiste `padding: 1.25rem`, verás `20px`. Es el sitio donde mirar cuando no sabes de dónde viene un estilo.

!!! warning "Los cambios del inspector son temporales"

    Todo lo que cambias en el navegador desaparece al recargar la página. El inspector sirve para **encontrar** la solución; después hay que escribirla en `estilos.css`.

## 8.3. Errores frecuentes

| Síntoma { .table-full-container .table-cl-secundario .table-bg-principal } | Causa probable { .table-cl-secundario .table-bg-principal } | Cómo comprobarlo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| La página no tiene ningún estilo. | La hoja no se carga: ruta o nombre de archivo mal escritos. | Pestaña **Red**: error 404 (apartado 2.3). |
| Una regla no se aplica a nada. | El selector no coincide con el HTML: `.tarjeta_eventos` frente a `class="tarjeta-evento"`. | En **Estilos**, la regla no aparece. Prueba el selector en la consola (apartado 3.8). |
| Una declaración aparece tachada. | Otra regla gana en la cascada. | Busca en **Estilos** la regla que gana y compara especificidades (apartado 4.4). |
| Una declaración aparece tachada con un aviso. | Propiedad o valor no válidos: `text-color`, `padding: 20`. | Lee el aviso del inspector y pasa el validador. |
| Una regla funciona a medias. | Falta un `;` o una `}` y el navegador ignora lo que viene detrás. | Revisa la línea anterior a la primera declaración que falla. |
| Una caja es más grande de lo esperado. | Falta `box-sizing: border-box`, o hay relleno o bordes que no esperabas. | Diagrama del modelo de caja en **Calculado** (apartado 6.4). |

Un ejemplo de cada uno de los tres errores de escritura más habituales:

```css
.tarjeta-evento {
  color: var(--color-texto)              /* falta el punto y coma */
  background-color: var(--color-superficie);
  text-color: var(--color-texto);        /* la propiedad es «color» */
  padding: 20;                           /* falta la unidad: 20px o 1.25rem */
}
```

Por culpa del primer error, el navegador lee `color: var(--color-texto) background-color: …` como un único valor no válido y descarta las dos declaraciones.

## 8.4. Validar la hoja de estilos

El [validador CSS del W3C](https://jigsaw.w3.org/css-validator/) comprueba si el código cumple las especificaciones de CSS. Permite validar de tres formas: indicando la **dirección** de una página publicada, **subiendo** el archivo o **pegando** el código en la pestaña **Validar por entrada directa**.

El resultado distingue:

- **Errores:** código que no cumple las reglas de CSS. Hay que corregirlos.
- **Advertencias:** cosas que conviene revisar, aunque no siempre son un problema.

!!! info "Validar no es lo mismo que diseñar bien"

    Una hoja puede ser perfectamente válida y tener texto sin contraste, nombres de clase incomprensibles o cincuenta botones distintos. El validador comprueba la **sintaxis**, no la **calidad** del diseño.

## 8.5. Un procedimiento para depurar

Cuando algo no se ve como esperas, no cambies cosas al azar. Sigue este orden:

1. **¿Se carga la hoja?** Pestaña **Red**.
2. **¿El elemento tiene la clase?** Selecciónalo en **Elementos** y lee su atributo `class`.
3. **¿La regla aparece en Estilos?** Si no aparece, el selector no coincide.
4. **¿Está tachada?** Si lo está, otra regla gana: busca cuál y por qué.
5. **¿Tiene un aviso?** Entonces la propiedad o el valor están mal escritos.
6. **¿Qué valor final tiene?** Mira **Calculado**.
7. **Prueba la solución** en el inspector.
8. **Escríbela** en `estilos.css`, recarga y **valida** la hoja.

Solo cuando entiendas la causa, corrígela. Añadir un selector más largo o un `!important` sin saber por qué falla suele crear un problema nuevo.

## 8.6. Lista de comprobación de FestWeb

Antes de dar por terminada una página de FestWeb, comprueba que:

- La hoja de estilos se carga y la consola no muestra errores.
- El validador del W3C no muestra errores.
- Todos los colores, espacios y radios salen de las variables de `:root`.
- Todos los textos cumplen las reglas de contraste del apartado 5.4.
- Los componentes usan sus clases BEM, sin selectores largos que dependan de la estructura.
- No hay ningún `!important` ni ningún identificador usado para dar estilo.
- Todos los elementos interactivos muestran un foco visible al navegar con `Tab`.
- La página se sigue leyendo bien al aumentar el tamaño de letra del navegador.

!!! example "Práctica guiada · Validar una hoja con errores"

    Esta hoja tiene **cinco errores**. Intenta encontrarlos primero a simple vista y después compruébalo con el validador.

    ```css
    :root {
      --color-texto: #213fc2;
    }

    // Botón principal
    .boton--principal {
      color: #ffffff
      background-color: var(--color-texto);
      border-radius: 6;
    }

    .tarjeta-evento {
      text-color: var(--color-texto);
      padding: var(--espacio-lg);
    }
    ```

    1. Anota los errores que encuentres leyendo el código.
    2. Abre el [validador del W3C](https://jigsaw.w3.org/css-validator/), ve a **Validar por entrada directa**, pega el código y pulsa **Revisar** (*Check*, si lo tienes en inglés).
    3. Compara tu lista con la del validador. ¿Ha encontrado alguno que a ti se te había escapado? ¿Hay alguno de los tuyos que no ha detectado?
    4. Fíjate en `var(--espacio-lg)`: la variable no está definida en `:root`, pero el validador no puede saberlo. Piensa cómo lo descubrirías con el inspector.
    5. Corrige la hoja y vuelve a validarla hasta que no queden errores.

---

## Resumen de la sesión 4

- Las **herramientas de desarrollo** muestran el DOM (**Elementos**), las reglas en orden de prioridad (**Estilos**), los valores finales y el modelo de caja (**Calculado**), los errores (**Consola**) y los archivos cargados (**Red**).
- En **Estilos**, las declaraciones que pierden aparecen **tachadas** y las no válidas, con un **aviso**. El botón `:hov` fuerza estados como `:hover`.
- Los cambios en el inspector son **temporales**: la solución se escribe después en la hoja.
- Los errores más frecuentes son rutas mal escritas, selectores que no coinciden, puntos y comas olvidados, propiedades inexistentes y valores sin unidad.
- El **validador del W3C** comprueba la sintaxis, no la calidad del diseño.
- Para depurar se sigue un **orden**: carga, clase, regla, tachado, aviso, valor calculado, prueba y corrección.

## Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿En qué panel mirarías qué valor final, en píxeles, tiene el `padding` de una tarjeta?"

    En **Calculado**, que muestra el valor final de cada propiedad y el diagrama del modelo de caja (apartado 8.2).

??? question "2. Quieres comprobar cómo se ve un botón en estado `:focus-visible` sin usar el teclado. ¿Cómo lo haces?"

    Con el botón `:hov` del panel **Estilos**, que permite forzar los estados de un elemento (apartado 8.2).

??? question "3. Has arreglado un problema cambiando un valor en el inspector. Recargas la página y el problema vuelve. ¿Qué ha pasado?"

    Los cambios del inspector son temporales. Hay que escribir la solución en `estilos.css` (apartado 8.2).

??? question "4. Una regla no aparece en el panel Estilos del elemento que esperabas. ¿Cuál es la causa más probable?"

    Que el selector no coincide con el elemento: un nombre de clase mal escrito o una estructura distinta de la que supone el selector (apartados 8.3 y 8.5).

??? question "5. ¿Por qué un punto y coma olvidado puede anular dos declaraciones?"

    Porque el navegador lee la declaración sin `;` y la siguiente como un único valor, que no es válido, y descarta las dos (apartado 8.3).

??? question "6. Tu hoja supera el validador del W3C sin errores. ¿Significa que el diseño es correcto?"

    No. El validador solo comprueba la sintaxis. La hoja puede tener problemas de contraste, de organización o de coherencia (apartado 8.4).

??? question "7. Un botón sale del color equivocado. Un compañero propone añadir `!important`. ¿Qué harías antes?"

    Buscar la causa: inspeccionar el botón, ver qué regla gana en **Estilos** y por qué. Normalmente se resuelve simplificando el selector que gana o cambiando el orden, sin `!important` (apartados 4.6 y 8.5).
