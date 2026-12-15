---
title: Interactividad con JavaScript
---

# 8. Interactividad con JavaScript

En este apartado usaremos JavaScript para resolver cinco necesidades concretas de FestWeb. No hace falta memorizar el código: lo importante es reconocer el **patrón**, que es siempre el mismo.

## 8.1. Acción, evento y respuesta

![Secuencia en tres pasos: la persona pulsa el botón de favorito, el navegador produce el evento click y el código cambia el estado de la página](../assets/up05/accion-evento-respuesta.svg){ .imagen-contenido }

1. **Acción:** la persona hace algo, como pulsar un botón.
2. **Evento:** el navegador avisa de lo que ha pasado.
3. **Respuesta:** una función cambia la página.

En código:

```js
const boton = document.querySelector("#mi-boton");   // 1. Buscar el elemento

boton.addEventListener("click", () => {              // 2. Escuchar el evento
  boton.textContent = "¡Pulsado!";                   // 3. Responder
});
```

!!! salto-pagina-pdf ""

Los eventos que más usaremos:

| Evento { .table-full-container .table-cl-secundario .table-bg-principal } | Cuándo se produce { .table-cl-secundario .table-bg-principal } |
|---|---|
| `click` | Se pulsa un elemento. En un `<button>`, también con Intro o Espacio. |
| `change` | Se elige otra opción en un control de formulario. |
| `play`, `pause`, `ended` | Un audio o un vídeo empieza, se pausa o termina. |
| `close` | Se cierra una ventana de diálogo. |

El archivo se enlaza en el `<head>` con `defer`, para que se ejecute cuando la página ya está construida:

```html
<script src="assets/js/evento.js" defer></script>
```

!!! info "Cambia clases y atributos, no estilos"

    JavaScript indica el **estado** y CSS decide el **aspecto**. Es mejor cambiar un atributo o una clase que escribir colores en JavaScript: así el diseño sigue estando en un solo sitio.

## 8.2. Elegir bien el elemento

Si algo se pulsa, es un `<button>`. Si lleva a otra página, es un `<a>`.

| Con `<div onclick="…">` { .table-full-container .table-cl-secundario .table-bg-principal } | Con `<button type="button">` { .table-cl-secundario .table-bg-principal } |
|---|---|
| No recibe el foco con el tabulador. | Recibe el foco. |
| No responde a Intro ni a Espacio. | Responde a los dos. |
| Un lector de pantalla lo lee como texto. | Lo anuncia como botón. |

## 8.3. Marcar como favorito

El botón guarda su estado en `aria-pressed`, que el lector de pantalla anuncia como «activado» o «desactivado»:

```html
<button class="boton-favorito" type="button" aria-pressed="false">
  <span class="boton-favorito__icono" aria-hidden="true">♥</span>
  Guardar en favoritos
</button>
```

```js
document.querySelectorAll(".boton-favorito").forEach((boton) => {
  boton.addEventListener("click", () => {
    const activo = boton.getAttribute("aria-pressed") === "true";
    boton.setAttribute("aria-pressed", String(!activo));
  });
});
```

El mismo atributo sirve para el diseño. Aquí se activa el latido del apartado 4.3:

```css
.boton-favorito__icono {
  opacity: 0.35;
}

.boton-favorito[aria-pressed="true"] .boton-favorito__icono {
  opacity: 1;
}
```

El texto del botón **no cambia**: si dijera «Quitar de favoritos» y además estuviera «activado», el mensaje sería contradictorio. Se usa una cosa o la otra.

## 8.4. Pausar lo que se mueve

En la A04.03 el banner animado solo se detenía para quien había activado el movimiento reducido. Ahora añadimos el botón que faltaba.

### Un banner en WebP animado

Una imagen animada no se puede pausar, pero sí **cambiar por una fija**:

```html
<figure class="banner">
  <img class="banner__imagen" id="banner"
       src="assets/img/portadas/festival-mediterraneo-banner.webp"
       data-animada="assets/img/portadas/festival-mediterraneo-banner.webp"
       data-fija="assets/img/eventos/festival-escenario-tarjeta.webp"
       alt="Escenario, público y detalles del Festival Mediterráneo"
       width="1200" height="750">
  <button class="boton boton--secundario" id="pausar-banner" type="button">
    Pausar animación
  </button>
</figure>
```

```js
const banner = document.querySelector("#banner");
const botonBanner = document.querySelector("#pausar-banner");
const pideMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

function moverBanner(enMarcha) {
  banner.src = enMarcha ? banner.dataset.animada : banner.dataset.fija;
  botonBanner.textContent = enMarcha ? "Pausar animación" : "Reproducir animación";
}

let enMarcha = !pideMenosMovimiento.matches;
moverBanner(enMarcha);

botonBanner.addEventListener("click", () => {
  enMarcha = !enMarcha;
  moverBanner(enMarcha);
});
```

`matchMedia()` hace en JavaScript la misma pregunta que `@media` en CSS. Como ya la tiene en cuenta, este código sustituye al `<picture>` de la A04.03. Quien pide menos movimiento empieza con la imagen fija, pero puede reproducirla si quiere.

### Un vídeo de fondo

Con el vídeo del apartado 3.4 es más sencillo, porque `<video>` tiene sus propios métodos:

```js
const fondo = document.querySelector(".portada__video");
const botonFondo = document.querySelector("#pausar-fondo");

botonFondo.addEventListener("click", () => {
  if (fondo.paused) {
    fondo.play();
  } else {
    fondo.pause();
  }
});

fondo.addEventListener("play", () => { botonFondo.textContent = "Pausar vídeo"; });
fondo.addEventListener("pause", () => { botonFondo.textContent = "Reproducir vídeo"; });
```

El texto se cambia en los eventos `play` y `pause`, no en el `click`. Así coincide siempre con lo que hace el vídeo, aunque el navegador haya bloqueado el inicio automático. Para que eso se cumpla desde el principio, el botón se escribe en el HTML con el texto «Reproducir vídeo».

!!! salto-pagina-pdf ""

## 8.5. Filtrar por categoría

```html
<div class="filtros" role="group" aria-label="Filtrar por categoría">
  <button class="filtro" type="button" data-categoria="todas" aria-pressed="true">Todas</button>
  <button class="filtro" type="button" data-categoria="musica" aria-pressed="false">Música</button>
  <button class="filtro" type="button" data-categoria="teatro" aria-pressed="false">Teatro</button>
</div>

<p id="resultado-filtro" role="status"></p>

<div class="listado-eventos">
  <article class="tarjeta-evento" data-categoria="musica">…</article>
  <article class="tarjeta-evento" data-categoria="teatro">…</article>
</div>
```

```js
const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".listado-eventos .tarjeta-evento");
const resultado = document.querySelector("#resultado-filtro");

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    const categoria = filtro.dataset.categoria;
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const coincide = categoria === "todas" || tarjeta.dataset.categoria === categoria;
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    });

    filtros.forEach((f) => f.setAttribute("aria-pressed", String(f === filtro)));
    resultado.textContent = `Eventos mostrados: ${visibles}`;
  });
});
```

- Los atributos `data-*` guardan datos en el HTML, y JavaScript los lee con `dataset`.
- `hidden` oculta la tarjeta para todo el mundo, también para los lectores de pantalla.
- `role="status"` hace que el lector de pantalla anuncie el resultado: quien no ve la pantalla sabe que algo ha cambiado.

!!! warning "El elemento tiene `hidden`, pero sigue viéndose"

    Si tu CSS le da un `display` a la tarjeta, por ejemplo `display: flex`, gana a `hidden`. Se soluciona con esta regla:

    ```css
    [hidden] {
      display: none !important;
    }
    ```

## 8.6. Cargar un vídeo externo al pulsarlo

Completamos la fachada del apartado 3.6. Sin JavaScript, el enlace abre YouTube; con JavaScript, el vídeo aparece en la propia página:

```js
document.querySelectorAll(".fachada").forEach((fachada) => {
  fachada.addEventListener("click", (evento) => {
    evento.preventDefault();

    const marco = document.createElement("iframe");
    marco.className = "incrustado";
    marco.src = `https://www.youtube-nocookie.com/embed/${fachada.dataset.video}?autoplay=1`;
    marco.title = fachada.textContent.trim();
    marco.allow = "autoplay; encrypted-media; picture-in-picture";
    marco.referrerPolicy = "strict-origin-when-cross-origin";
    marco.allowFullscreen = true;

    fachada.replaceWith(marco);
    marco.focus();
  });
});
```

`preventDefault()` anula lo que haría el enlace: abrir otra página. El foco pasa al reproductor para que quien usa el teclado no lo pierda al desaparecer el enlace.

!!! salto-pagina-pdf ""

## 8.7. Ampliar una fotografía

`<dialog>` es una ventana de diálogo que ya sabe cerrarse con **Escape**, impedir que se pulse lo que hay detrás y devolver el foco al botón que la abrió:

```html
<button class="miniatura" type="button"
        data-grande="assets/img/eventos/festival-escenario-tarjeta.webp">
  <img src="assets/img/eventos/festival-escenario-tarjeta-600.webp"
       alt="Escenario principal iluminado" width="600" height="375">
</button>

<dialog class="visor" id="visor" aria-label="Fotografía ampliada">
  <img class="visor__imagen" src="" alt="">
  <form method="dialog">
    <button class="boton boton--secundario">Cerrar</button>
  </form>
</dialog>
```

```js
const visor = document.querySelector("#visor");
const imagenVisor = visor.querySelector("img");

document.querySelectorAll(".miniatura").forEach((miniatura) => {
  miniatura.addEventListener("click", () => {
    imagenVisor.src = miniatura.dataset.grande;
    imagenVisor.alt = miniatura.querySelector("img").alt;
    visor.showModal();
  });
});
```

Un formulario con `method="dialog"` cierra la ventana sin enviar nada: no hace falta programar el botón. El fondo oscurecido se diseña con `::backdrop`:

```css
.visor__imagen {
  display: block;
  max-width: 100%;
  height: auto;
}

.visor::backdrop {
  background-color: rgb(0 0 0 / 70%);
}
```

## 8.8. Lista de comprobación

Antes de dar por terminado un elemento interactivo:

- [ ] Se puede usar **solo con el teclado** y siempre se ve dónde está el foco.
- [ ] Su **estado** se comunica en texto o con un atributo, no solo con el color.
- [ ] Se entiende **qué va a pasar** antes de pulsarlo.
- [ ] La respuesta es **inmediata**; si tarda, se avisa.
- [ ] Si JavaScript falla, el **contenido** sigue disponible.
- [ ] El tamaño del área que se pulsa es suficiente en el móvil: al menos `24 × 24 px`, mejor `44 × 44 px`.

!!! example "Práctica guiada · El botón que faltaba"

    1. Crea `assets/js/evento.js` y enlázalo con `defer` desde tu `evento.html`.
    2. Sustituye el `<picture>` del banner por el código del apartado 8.4 y cambia las rutas por las de tus archivos.
    3. Comprueba que el botón pausa y reanuda con el ratón y con la barra espaciadora.
    4. Simula el movimiento reducido y recarga. El banner debe empezar parado.
    5. Abre la **Consola**: no debe haber errores. Provoca uno cambiando `#banner` por `#baner` en el JavaScript, lee el mensaje y corrígelo.
    6. Añade a una de las tarjetas el botón de favorito con su animación.

!!! salto-pagina-pdf ""
