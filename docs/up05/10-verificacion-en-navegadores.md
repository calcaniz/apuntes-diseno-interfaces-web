---
title: Verificación en distintos navegadores
---

# 9. Verificación en distintos navegadores

«En mi ordenador funciona» solo demuestra que funciona en un navegador, un sistema y un tamaño de pantalla. En la UP02 aprendimos a inspeccionar y validar el CSS, y en la UP03 a probar el diseño adaptable. Ahora añadimos lo que se mueve, suena y responde.

## 9.1. Navegadores y motores

Hay muchos navegadores, pero solo tres **motores** principales, que son los que interpretan el código:

| Motor { .table-full-container .table-cl-secundario .table-bg-principal } | Navegadores { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Blink** | Chrome, Edge, Opera, Brave, Samsung Internet. |
| **Gecko** | Firefox. |
| **WebKit** | Safari. En el iPhone, prácticamente todos los navegadores. |

Probar en Chrome y en Edge es probar casi dos veces lo mismo. Una verificación mínima incluye **un navegador de cada motor** y **un móvil real**.

!!! tip "¿Y si no tengo un Mac?"

    Para probar en WebKit puedes usar un iPhone o un iPad, el navegador **GNOME Web** en Linux o un servicio en línea como **BrowserStack**, que ofrece una prueba gratuita limitada. En clase podemos repartir los dispositivos.

## 9.2. Consultar antes de usar

Es más rápido comprobar la compatibilidad antes de escribir el código que arreglarlo después:

- **[Can I use](https://caniuse.com/):** tabla de compatibilidad por navegador y versión.
- **[MDN Web Docs](https://developer.mozilla.org/es/):** documentación de cada etiqueta y propiedad, con su compatibilidad al final.
- **Baseline:** una etiqueta que aparece en las dos anteriores y resume la situación.

| Estado de Baseline { .table-full-container .table-cl-secundario .table-bg-principal } | Significado { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Amplia disponibilidad** (*Widely available*) | Funciona en los navegadores principales desde hace al menos dos años y medio. | `<dialog>` |
| **Disponible recientemente** (*Newly available*) | Funciona en las últimas versiones de todos. | `popover`, `animation-timeline` |
| **Disponibilidad limitada** (*Limited availability*) | Falta en alguno. Solo como mejora, nunca para algo imprescindible. | `loading="lazy"` en `<video>` |

## 9.3. Qué comprobar

| Elemento { .table-full-container .table-cl-secundario .table-bg-principal } | Comprobaciones { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Vídeo y audio** | Se reproducen, se oyen, se pueden pausar y avanzar. Los subtítulos aparecen. El póster se ve. |
| **Contenido externo** | Carga, se adapta y tiene su enlace alternativo. Se comprueba también con el bloqueo de rastreadores activado. |
| **Animaciones** | Son fluidas, terminan donde deben y desaparecen o se reducen con el movimiento reducido. |
| **Elementos interactivos** | Responden al ratón, al teclado y al dedo. El foco es visible. |
| **Consola** | Sin errores en ninguno de los navegadores. |
| **Red** | Sin archivos con error 404 y con los tipos MIME correctos. |

## 9.4. Problemas frecuentes

| Síntoma { .table-full-container .table-cl-secundario .table-bg-principal } | Causa probable { .table-cl-secundario .table-bg-principal } | Solución { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| El vídeo se ve en un navegador y en otro no. | Códec no admitido. | Añadir una `<source>` en MP4 con H.264 (apartado 2.1). |
| El vídeo de fondo no empieza en el iPhone. | Falta `muted` o `playsinline`, o está activado el ahorro de batería. | Añadir los atributos y un buen `poster` (apartado 2.2). |
| Funciona en tu ordenador, pero no al publicarlo. | Mayúsculas en el nombre del archivo o rutas que empiezan por `/`. | Nombres en minúsculas y rutas relativas (UP04, apartado 7.3). |
| El vídeo incrustado muestra un error. | La página se ha abierto con `file://` o falta la información de origen. | Usar Live Server y `referrerpolicy` (apartado 3.5). |
| Un botón no hace nada. | Error de JavaScript anterior, o el código se ejecuta antes de que exista el botón. | Leer la consola y enlazar el script con `defer` (apartado 8.1). |
| El efecto `:hover` se queda activado en el móvil. | No hay ratón que salga del elemento. | Limitarlo con `@media (hover: hover)` (UP03, apartado 5.6). |

## 9.5. Cómo hacerlo con orden

1. **Escribe las pruebas antes de empezar.** Cada una dice qué se hace y qué debe pasar.
2. **Prueba en tu navegador principal** hasta que todo funcione.
3. **Repite las mismas pruebas** en los demás navegadores y en el móvil.
4. **Anota el resultado**, también cuando es correcto, con el navegador y su versión.
5. **Corrige y vuelve a probar en todos.** Un arreglo para Safari puede estropear Firefox.

La versión aparece en el menú del navegador, en **Acerca de**.

### Ficha de verificación

Este es un ejemplo de cómo se documenta:

| Prueba { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado esperado { .table-cl-secundario .table-bg-principal } | Chrome (ordenador) { .table-cl-secundario .table-bg-principal } | Firefox (ordenador) { .table-cl-secundario .table-bg-principal } | Safari (iPhone) { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|:---:|:---:|
| Reproducir el tráiler | Se ve, se oye y salen los subtítulos. | ✅ | ✅ | ✅ |
| Pulsar «Pausar animación» | El banner se detiene y cambia el texto del botón. | ✅ | ✅ | ✅ |
| Recorrer las preguntas con el teclado | Se abren con Intro y Espacio. | ✅ | ✅ | No aplicable |
| Abrir dos preguntas seguidas | La primera se cierra. | ✅ | ✅ | ❌ |

Y debajo, la incidencia:

> **Abrir dos preguntas seguidas, Safari en un iPhone antiguo.** Las dos quedan abiertas porque esa versión no reconoce `name` en `<details>`. **Decisión:** se acepta, porque toda la información sigue disponible.

No todas las diferencias son errores. Que una animación no aparezca en un navegador antiguo es aceptable; que no se pueda comprar una entrada, no.

!!! example "Práctica guiada · Verificar la ficha del festival"

    1. Escribe **cinco pruebas** para tu `evento.html`: al menos una de vídeo, una de animación, una de teclado y una de contenido externo.
    2. Hazlas en dos navegadores de motores distintos, por ejemplo Chrome y Firefox.
    3. Abre la página en tu móvil y repítelas (UP03, apartado 5.8).
    4. Anota los resultados en una ficha como la anterior.
    5. Busca en Can I use la característica más reciente que hayas utilizado. ¿Qué estado de Baseline tiene?
    6. Para cada incidencia, decide: ¿se corrige o se acepta? Justifícalo en una frase.

---

## Resumen de la sesión 3

- `<details>`, `popover` y el desplazamiento con *scroll snap* resuelven muchas necesidades sin JavaScript.
- Con JavaScript, el patrón es siempre el mismo: **acción, evento y respuesta**. El código cambia el estado y CSS, el aspecto.
- Lo que se pulsa es un `<button>`. Su estado se indica con `aria-pressed` y los cambios se anuncian con `role="status"`.
- Todo lo que se mueve solo necesita un **botón de pausa** y debe respetar el movimiento reducido.
- `<dialog>` gestiona el foco y la tecla Escape por nosotros.
- Se verifica al menos en **un navegador de cada motor** (Blink, Gecko y WebKit) y en un móvil real, con pruebas escritas y resultados anotados.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Cómo se consigue que, al abrir una pregunta frecuente, se cierre la anterior, sin JavaScript?"

    Dando el mismo atributo `name` a todos los `<details>` (apartado 7.1).

??? question "2. El precio de la entrada solo aparece al pasar el ratón por la tarjeta. ¿Qué problema tiene?"

    En una pantalla táctil y con teclado no se puede ver. La información importante debe estar siempre visible (apartado 7.4).

??? question "3. Ordena estas tres partes en el botón de favorito: cambia `aria-pressed`, la persona pulsa, se produce `click`."

    La persona **pulsa** (acción), se produce **`click`** (evento) y cambia **`aria-pressed`** (respuesta) (apartado 8.1).

??? question "4. ¿Por qué es mejor un `<button>` que un `<div>` al que le añadimos un `click`?"

    Porque recibe el foco, responde a Intro y Espacio, y los lectores de pantalla lo anuncian como botón, sin hacer nada más (apartado 8.2).

??? question "5. Un banner en WebP animado no tiene método `pause()`. ¿Cómo lo detenemos?"

    Cambiando el `src` por el de una imagen fija, y al revés para reanudarlo (apartado 8.4).

??? question "6. El filtro pone `hidden` a las tarjetas, pero siguen viéndose. ¿Cuál es la causa?"

    El CSS de la tarjeta tiene un `display` que gana al de `hidden`. Se arregla con `[hidden] { display: none !important; }` (apartado 8.5).

??? question "7. Has probado la página en Chrome, Edge y Brave. ¿Es suficiente?"

    No. Los tres usan el mismo motor, **Blink**. Faltan Firefox (Gecko) y Safari (WebKit) (apartado 9.1).

??? question "8. Una propiedad tiene «disponibilidad limitada» en Baseline. ¿Se puede usar?"

    Sí, como **mejora**: la página debe seguir siendo completa en los navegadores que no la entienden (apartados 2.5 y 9.2).

??? question "9. Un botón funciona en tu ordenador, pero no en la web publicada, y la consola muestra un error 404. ¿Dónde mirarías primero?"

    En la ruta del archivo JavaScript: las mayúsculas del nombre y si la ruta empieza por `/` (apartado 9.4).

!!! salto-pagina-pdf ""
