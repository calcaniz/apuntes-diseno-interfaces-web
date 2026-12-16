---
title: Respuesta, errores y velocidad
---

# 6. Respuesta, errores y velocidad

Usar una web es una conversación. Cada vez que hacemos algo, esperamos una respuesta. Cuando no llega, volvemos a pulsar, dudamos o nos vamos.

## 6.1. Cuánto se puede esperar

Estos tres límites se conocen desde hace décadas y no dependen de la tecnología, sino de cómo percibimos el tiempo:

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Qué siente la persona { .table-cl-secundario .table-bg-principal } | Qué debe hacer la web { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Hasta **0,1 s** | Es inmediato. | Mostrar el resultado. |
| Hasta **1 s** | Nota la espera, pero no pierde el hilo. | Normalmente, nada más. |
| Más de **1 s** | Empieza a dudar. | Indicar que está trabajando. |
| Más de **10 s** | Se distrae y se va. | Mostrar el avance y permitir cancelar. |

!!! salto-pagina-pdf ""

## 6.2. Los cuatro estados de una acción

Cualquier botón que tarda algo pasa por cuatro estados: **reposo**, **en curso**, **éxito** y **error**. Hay que diseñar los cuatro.

```html
<form id="compra">
  <!-- campos -->
  <button id="comprar" class="boton boton--principal" type="submit">Comprar 2 entradas</button>
  <p id="estado" role="status"></p>
</form>
```

```js
const formulario = document.querySelector("#compra");
const botonComprar = document.querySelector("#comprar");
const estado = document.querySelector("#estado");
const textoInicial = botonComprar.textContent;

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  if (botonComprar.disabled) return;

  botonComprar.disabled = true;
  botonComprar.textContent = "Comprando…";
  estado.textContent = "Estamos reservando tus entradas.";

  try {
    await enviarCompra();
    estado.textContent = "Compra realizada. Hemos enviado las entradas a tu correo.";
  } catch {
    estado.textContent = "No hemos podido completar la compra. No se ha cobrado nada. Inténtalo otra vez.";
  } finally {
    botonComprar.disabled = false;
    botonComprar.textContent = textoInicial;
  }
});
```

`enviarCompra()` sería la función que habla con el servidor. Para practicar, la simulamos con una espera:

```js
function enviarCompra() {
  return new Promise((resolver) => setTimeout(resolver, 2000));
}
```

`finally` se ejecuta siempre, tanto si ha ido bien como si ha fallado: así el botón nunca se queda bloqueado. En una tienda real, el **servidor** también debe impedir el cobro doble: el botón desactivado ayuda, pero no es una protección.

!!! salto-pagina-pdf ""

## 6.3. Prevenir antes que corregir

El mejor mensaje de error es el que no hace falta:

| En lugar de corregir… { .table-full-container .table-cl-secundario .table-bg-principal } | …prevenir { .table-cl-secundario .table-bg-principal } |
|---|---|
| «Fecha no válida» | Elegir entre los días que hay función. |
| «Máximo 6 entradas» después de escribir 9 | Un campo con `min` y `max`, y el límite escrito al lado. |
| «Esta sesión está agotada» al pagar | Mostrarla desactivada, con el texto «Agotada». |
| «El correo no existe» | Avisar de un posible error: «¿Querías decir gmail.com?» |

Cuando el error ocurre, se explica **junto al campo**, se dice **cómo arreglarlo** y se conserva **todo lo escrito** (UP06, apartado 5.4).

## 6.4. Mejor deshacer que preguntar

Si preguntamos «¿Seguro?» por todo, la gente contesta que sí sin leer. La regla práctica:

| La acción… { .table-full-container .table-cl-secundario .table-bg-principal } | Solución { .table-cl-secundario .table-bg-principal } |
|---|---|
| se puede deshacer (vaciar la cesta, quitar un favorito) | Se hace y se ofrece **Deshacer**. |
| no se puede deshacer (pagar, borrar la cuenta) | Se **confirma** antes, con las consecuencias y botones claros. |

```js
let copia = null;

botonVaciar.addEventListener("click", () => {
  copia = campoCantidad.value;
  campoCantidad.value = "0";
  botonDeshacer.hidden = false;
});

botonDeshacer.addEventListener("click", () => {
  campoCantidad.value = copia;
  botonDeshacer.hidden = true;
  campoCantidad.focus();
});
```

Además, las acciones que destruyen algo se colocan **lejos** de la principal y con **menos** peso visual.

!!! salto-pagina-pdf ""

## 6.5. La velocidad también es usabilidad

No todo el mundo tiene fibra y un móvil nuevo. Lucía entra desde el autobús. Para notarlo, hay que probar como ella:

1. En las herramientas de desarrollo de Chrome, abre **Red** (*Network*).
2. En el desplegable de la velocidad, elige **3G** y marca **Inhabilitar caché** (*Disable cache*).
3. Recarga y cuenta los segundos hasta poder leer la fecha y el precio.

Ya sabemos reducir el peso (UP04 y UP05) y conocemos las **Core Web Vitals** (UP06, apartado 9.5). Desde la usabilidad, importa también el **orden** en que llegan las cosas:

- Primero, el **texto útil**. Las fotografías, después, con su hueco reservado con `width` y `height`.
- Nada debe **moverse** cuando alguien va a pulsar: es la causa de muchos clics equivocados.
- Lo pesado, **cuando se pide**: el mapa o el vídeo, al pulsar.
- Si algo tarda, se enseña un **hueco con la forma** del contenido (*skeleton*) en lugar de una página en blanco.

!!! example "Práctica guiada · Con la paciencia de Lucía"

    1. Añade a tu `reserva.html` los cuatro estados del apartado 6.2, con la espera simulada.
    2. Pulsa dos veces seguidas muy rápido. ¿Cuántas reservas se hacen?
    3. Haz que la función falle a propósito: cambia `resolver` por un rechazo con `(_, rechazar) => setTimeout(rechazar, 2000)`. ¿El botón se recupera? ¿Se conserva lo escrito?
    4. Activa la velocidad 3G y recarga `evento.html`. ¿Qué aparece primero?
    5. Anota cuántos segundos tarda en poder leerse el precio y propón una mejora.

---

## Resumen de la sesión 2

- Toda página responde a tres preguntas: **dónde estoy, adónde puedo ir y cómo vuelvo**.
- **Reconocer** es más fácil que recordar: nombres claros, menú estable, página actual marcada y filtros que se conservan.
- Un filtro muestra lo activo, el número de resultados, cómo quitarlo y qué hacer si no hay nada.
- Las webs se **ojean**: qué, cuándo, dónde y cuánto, a la vista. Una sola acción principal.
- Los cambios se justifican con la **persona** y su necesidad.
- Los **patrones engañosos** usan la usabilidad contra la gente, y algunos son ilegales.
- Cada acción tiene cuatro estados: reposo, en curso, éxito y error.
- Mejor **prevenir** que corregir, y mejor **deshacer** que preguntar.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. Cada vez que entras en una web tienes que buscar dónde estaba el programa. ¿Cómo se llama?"

    Navegación **redescubierta**: faltan pistas para reconocer el camino (apartado 4.1).

??? question "2. Un filtro no devuelve nada y la página queda en blanco. ¿Qué falta?"

    Un mensaje que diga que no hay resultados y una salida, como «Ver todos los eventos» (apartado 4.4).

??? question "3. ¿En las migas de pan, la página actual es un enlace?"

    No. Es texto, con `aria-current` (apartado 4.3).

??? question "4. Los usuarios pulsan en la foto de la tarjeta y no pasa nada. ¿Cómo lo arreglas?"

    Extendiendo el enlace del título a toda la tarjeta: lo que parece pulsable debe serlo (apartado 4.5).

??? question "5. ¿Qué cuatro datos no pueden faltar a la vista en la ficha de un evento?"

    Qué, cuándo, dónde y cuánto (apartado 5.1).

??? question "6. El seguro de cancelación aparece ya marcado. ¿Es una ayuda?"

    No. Es un **patrón engañoso**, y la normativa de consumo exige el consentimiento expreso para los pagos adicionales (apartado 5.5).

??? question "7. Una operación tarda cuatro segundos. ¿Qué debe ver la persona?"

    Que la web está trabajando: el botón desactivado y un texto como «Comprando…» (apartados 6.1 y 6.2).

??? question "8. ¿Confirmas o permites deshacer al vaciar la cesta?"

    **Deshacer**. Es reversible y no interrumpe a quien sí quería hacerlo (apartado 6.4).

??? question "9. ¿Basta con desactivar el botón para evitar un cobro doble?"

    En la interfaz ayuda, pero la protección real debe estar en el **servidor** (apartado 6.2).

!!! salto-pagina-pdf ""
