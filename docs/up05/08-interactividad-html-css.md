---
title: Interactividad con HTML y CSS
---

# 7. Interactividad con HTML y CSS

!!! abstract "Sesión 3 · Interactuar y verificar"

    **Apartados:** 7. Interactividad con HTML y CSS · 8. Interactividad con JavaScript · 9. Verificación en distintos navegadores

    **Al terminar la sesión serás capaz de:**

    - Crear desplegables, avisos y galerías sin escribir JavaScript.
    - Reconocer la secuencia acción, evento y respuesta.
    - Añadir con JavaScript un botón de pausa, un filtro y una ampliación de imágenes.
    - Hacer que esos elementos funcionen con teclado y comuniquen su estado.
    - Verificar una página en distintos navegadores y documentar el resultado.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Antes de programar un comportamiento, conviene saber cuáles trae ya el navegador (apartado 1.3). Son más de los que parece, y funcionan con teclado desde el primer momento.

## 7.1. Desplegables: `<details>`

```html
<section class="preguntas">
  <h2>Preguntas frecuentes</h2>

  <details class="pregunta" name="preguntas">
    <summary>¿Puedo entrar con comida?</summary>
    <p>Sí, siempre que no vaya en envases de vidrio.</p>
  </details>

  <details class="pregunta" name="preguntas">
    <summary>¿Hay descuento para grupos?</summary>
    <p>Los grupos de diez o más personas tienen un 15 % de descuento.</p>
  </details>
</section>
```

- `<summary>` es la parte que siempre se ve. Se abre con el ratón, con **Intro** y con **Espacio**.
- Si varios `<details>` comparten el mismo `name`, al abrir uno se cierra el anterior: es un **acordeón**. Los navegadores que no conocen este uso los dejan abrir a la vez, y la información sigue disponible.
- Cuando está abierto tiene el atributo `open`, que podemos usar en CSS:

```css
.pregunta summary {
  padding: var(--espacio-md);
  cursor: pointer;
  font-weight: 700;
}

.pregunta[open] summary {
  background-color: var(--color-fondo);
}
```

## 7.2. Avisos emergentes: `popover`

Un botón puede mostrar y ocultar un elemento relacionando dos atributos:

```html
<button class="boton boton--secundario" type="button" popovertarget="info-entrada">
  ¿Qué incluye la entrada?
</button>

<div id="info-entrada" class="aviso-emergente" popover>
  <p>Acceso a los dos escenarios y a la zona de comida durante un día.</p>
</div>
```

El navegador lo muestra por encima de todo y lo cierra con **Escape** o al pulsar fuera. Funciona en todos los navegadores principales desde enero de 2025: en uno más antiguo el texto se vería siempre, así que no se pierde información.

## 7.3. Galería deslizante con CSS

Una fila de fotografías que se desplaza con el dedo y se detiene en cada una:

```css
.galeria-deslizante {
  display: flex;
  gap: var(--espacio-md);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.galeria-deslizante > * {
  flex: 0 0 min(85%, 24rem);
  scroll-snap-align: start;
}
```

Para que se pueda recorrer también con las flechas del teclado, el contenedor debe poder recibir el foco y tener un nombre:

```html
<div class="galeria-deslizante" tabindex="0" role="region" aria-label="Fotografías del festival">
  <img src="assets/img/eventos/festival-escenario-tarjeta.webp"
       alt="Escenario principal iluminado" width="1200" height="750">
  <!-- más imágenes -->
</div>
```

!!! tip "¿Carrusel automático?"

    Los carruseles que avanzan solos obligan a leer al ritmo de la página y casi nadie llega a la última imagen. Si hay varias fotografías, una cuadrícula o una galería que mueve la persona funciona mejor.

## 7.4. Los límites de `:hover`

Un efecto al pasar el ratón es útil como **adorno**, nunca como única forma de llegar a algo:

- En una pantalla táctil no hay ratón.
- Con teclado no se puede «pasar por encima».

Por eso, la información importante no se esconde detrás de un `:hover`, y todo efecto de `:hover` tiene su equivalente en `:focus-visible`.

## 7.5. Cuándo hace falta JavaScript

HTML y CSS no pueden **recordar** datos, **calcular** ni **cambiar el contenido**. Necesitaremos JavaScript para filtrar un listado, guardar un favorito, controlar un vídeo desde nuestro propio botón o cargar algo solo cuando se pide.

!!! example "Práctica guiada · Preguntas frecuentes"

    1. Añade a `evento.html` la sección de preguntas del apartado 7.1 con **tres** preguntas propias.
    2. Recórrela solo con el teclado: **Tabulador**, **Intro** y **Espacio**. ¿Se ve dónde está el foco?
    3. Abre una pregunta y comprueba en las herramientas de desarrollo que aparece el atributo `open`.
    4. Da estilo al estado abierto con los colores de FestWeb.
    5. Busca en la página (**Ctrl + F**) una palabra de una respuesta cerrada. ¿La encuentra tu navegador?

!!! salto-pagina-pdf ""
