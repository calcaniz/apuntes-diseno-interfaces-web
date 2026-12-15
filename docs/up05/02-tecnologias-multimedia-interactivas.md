---
title: Tecnologías multimedia e interactivas
---

# 1. Tecnologías multimedia e interactivas

!!! abstract "Sesión 1 · Integrar multimedia"

    **Apartados:** 1. Tecnologías multimedia e interactivas · 2. El navegador y el contenido multimedia · 3. Integración en la página

    **Al terminar la sesión serás capaz de:**

    - Reconocer qué tecnología hay detrás de un contenido multimedia o interactivo.
    - Elegir la tecnología más sencilla que resuelve una necesidad.
    - Explicar por qué un vídeo se reproduce en un navegador y en otro no.
    - Integrar vídeos y mapas, propios y externos, en una página adaptable.
    - Valorar si un contenido externo compensa lo que cuesta en peso y privacidad.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Un contenido **multimedia** combina imagen, sonido, vídeo o animación. Un contenido **interactivo** cambia según lo que hace la persona usuaria: pulsa, escribe, arrastra o se desplaza.

Las dos cosas pueden darse juntas o por separado. El tráiler del festival es multimedia; un filtro de eventos por categoría es interactivo; un plano del recinto en el que se pulsa cada escenario para ver su programación es ambas cosas.

## 1.1. Qué aporta cada tecnología

Las tecnologías de la web se reparten el trabajo en capas. Cada una se apoya en la anterior:

![Tres capas: HTML aporta el contenido, CSS la apariencia y el movimiento, y JavaScript el comportamiento. Al lado, SVG, Canvas y WebGL para los gráficos, e iframe para el contenido externo](../assets/up05/capas-interactividad.svg){ .imagen-contenido }

| Tecnología { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } | Ejemplo en FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **HTML** | Reproducir audio y vídeo, y ofrecer controles que ya funcionan: formularios, desplegables, ventanas de diálogo. | El tráiler y las preguntas frecuentes. |
| **CSS** | Cambiar el aspecto según el estado y animar los cambios. | La tarjeta que se eleva al pasar el ratón. |
| **JavaScript** | Responder a lo que hace la persona usuaria y modificar la página. | Filtrar los eventos por categoría. |
| **SVG** | Dibujar gráficos vectoriales. Cada figura es un elemento al que se aplican CSS y JavaScript. | El plano del recinto con escenarios que se pulsan. |
| **Canvas** | Dibujar píxeles con JavaScript. El navegador no sabe qué hay dibujado. | Un gráfico con miles de datos. |
| **WebGL y WebGPU** | Dibujar en 3D con la tarjeta gráfica. Suelen usarse con una biblioteca, como Three.js. | Una visita virtual al escenario. |
| **`<iframe>`** | Mostrar dentro de la página otra página distinta. | Un mapa o un vídeo de YouTube. |

!!! info "SVG o Canvas"

    En un SVG, cada escenario del plano es un elemento de la página: se puede seleccionar con CSS, recibir el foco del teclado y tener un nombre para los lectores de pantalla. En un Canvas solo hay píxeles, y todo eso habría que programarlo. Para un plano, un icono o un gráfico pequeño, SVG suele ser mejor opción.

## 1.2. De los plugins a los estándares

Durante años, el navegador no sabía reproducir vídeo. Hacía falta instalar un **plugin**, un programa añadido, como Adobe Flash Player o los *applets* de Java. Cada uno tenía sus fallos de seguridad, consumía mucha batería y no funcionaba en el iPhone.

HTML5 incorporó `<video>`, `<audio>` y `<canvas>`, y los plugins dejaron de ser necesarios. Adobe retiró Flash el 31 de diciembre de 2020 y los navegadores actuales ya no lo ejecutan.

!!! warning "Si encuentras Flash en un proyecto"

    Las etiquetas `<embed>` u `<object>` que cargan un archivo `.swf` son contenido que **nadie puede ver** hoy. Hay que sustituirlo, por ejemplo por un vídeo MP4 o una animación CSS.

## 1.3. Cómo elegir: la opción más sencilla que funcione

Para cada necesidad suele haber varias soluciones. Empieza por la primera de esta lista y baja solo si no es suficiente:

1. **HTML.** ¿Hay una etiqueta que ya lo hace? Un desplegable se resuelve con `<details>`.
2. **CSS.** ¿Es solo un cambio de aspecto? Un efecto al pasar el ratón no necesita JavaScript.
3. **JavaScript propio.** ¿Hay que responder a una acción o cambiar el contenido?
4. **Una biblioteca.** ¿Es un problema complejo que otros ya han resuelto bien, como un mapa o un gráfico 3D?

Cada paso hacia abajo añade código que descargar, que mantener y que puede fallar. Una solución de HTML funciona con teclado y con lectores de pantalla sin hacer nada más.

!!! salto-pagina-pdf ""

## 1.4. Valorar lo que aporta

Antes de añadir un contenido multimedia o interactivo, responde a estas preguntas:

| Pregunta { .table-full-container .table-cl-secundario .table-bg-principal } | Qué buscamos { .table-cl-secundario .table-bg-principal } |
|---|---|
| **¿Para qué sirve?** | Ayuda a entender algo, a decidir o a completar una tarea. |
| **¿Qué pasa si no carga?** | La información importante también está en texto. |
| **¿Cuánto cuesta?** | El peso y el tiempo de carga están justificados. |
| **¿Puede usarlo todo el mundo?** | Funciona con teclado, tiene subtítulos o texto alternativo y se puede pausar. |

!!! example "Dos decisiones en FestWeb"

    **Mapa del recinto.** Ayuda a decidir cómo llegar. La dirección está escrita en la página por si el mapa no carga. **Se incluye**, y se carga solo cuando se acerca a la zona visible.

    **Fuegos artificiales animados sobre la portada.** No informan de nada, distraen del botón de compra y obligan a descargar una biblioteca. **No se incluyen.**

!!! example "Práctica guiada · ¿Qué tecnología hay detrás?"

    Elige la web de un festival o de una sala de conciertos que conozcas.

    1. Busca en ella un vídeo, una animación y un elemento que responda a tus acciones.
    2. Haz clic derecho sobre cada uno y pulsa **Inspeccionar**. ¿Qué etiqueta aparece: `<video>`, `<iframe>`, `<svg>`, `<canvas>`, `<img>`?
    3. Abre la pestaña **Red** (*Network*) y recarga la página. Anota cuánto se ha transferido en total, en la parte inferior del panel.
    4. Filtra por **Multimedia** (*Media*) y después por **JS**. ¿Qué pesa más?
    5. Aplica las cuatro preguntas de la tabla anterior a uno de los tres elementos. ¿Lo mantendrías?

!!! salto-pagina-pdf ""
