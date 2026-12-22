---
title: Herramientas gráficas para contenido interactivo
---

# 5. Herramientas gráficas para contenido interactivo

Escribir a mano una animación con muchos elementos es lento: hay que imaginar cada paso, guardar y mirar. Una **herramienta gráfica** permite trabajar viendo el resultado, y después **genera el código** por nosotros.

## 5.1. Qué herramienta para qué tarea

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Para qué la usaremos { .table-cl-secundario .table-bg-principal } | Qué genera { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **[Animista](https://animista.net/)** | Web, sin instalación | Elegir y ajustar animaciones ya preparadas. | CSS |
| **[Inkscape](https://inkscape.org/es/)** | Programa de escritorio | Dibujar gráficos vectoriales, como iconos e ilustraciones. | SVG |
| **[SVGOMG](https://jakearchibald.github.io/svgomg/)** | Web, sin instalación | Limpiar el SVG que genera otra herramienta. | SVG |
| **[Google Web Designer](https://webdesigner.withgoogle.com/)** | Programa de escritorio | Crear piezas animadas con línea de tiempo y eventos. | HTML, CSS y JavaScript |
| **[Lumi](https://lumi.education/)** | Programa de escritorio o web | Crear contenido educativo H5P: imágenes con puntos interactivos, vídeos con preguntas, líneas del tiempo. | Paquete H5P o HTML |

Todas tienen una versión gratuita suficiente para la unidad. Otras muy utilizadas en el sector son Rive, LottieFiles y Adobe Animate, con funciones de pago.

## 5.2. Conceptos comunes

Aunque cada programa tiene su aspecto, casi todos comparten estas ideas:

- **Escenario** (*stage*): el área donde se colocan los elementos.
- **Capas:** el orden en que se superponen.
- **Línea de tiempo:** cuándo empieza y termina cada movimiento.
- **Fotogramas clave:** los momentos en los que se fija una posición, un tamaño o una transparencia.
- **Eventos y acciones:** qué ocurre cuando la persona pulsa o pasa por encima.
- **Publicar o exportar:** generar los archivos para la web. El **proyecto** se guarda aparte, como en la UP04 (apartado 7.1).

## 5.3. Animista: animaciones CSS ajustables

Animista ofrece un catálogo de animaciones. Se elige una, se ajustan su duración, su ritmo y sus repeticiones viendo el resultado, y se copia el CSS.

!!! example "Práctica guiada · La entrada del aviso"

    Queremos que el aviso «Últimas entradas» de la ficha del festival aparezca con un movimiento suave.

    1. Entra en Animista y, en el grupo de **entradas** (*Entrances*), elige **fade-in** y una variante que suba desde abajo.
    2. En las opciones, pon la duración en `0.4s`, el ritmo `ease-out` y una sola repetición.
    3. Abre el código generado (icono `{ }`) y copia la clase y los `@keyframes`.
    4. Pégalos en un archivo nuevo, `assets/css/aviso.css`, y enlázalo desde `evento.html`.
    5. Aplica la clase al aviso y comprueba el resultado.
    6. **No cambies nada más.** En el apartado 6 analizaremos lo que has pegado.

!!! salto-pagina-pdf ""

## 5.4. Inkscape: un dibujo con partes

Un icono se dibuja con figuras sencillas. Si una de sus partes va a moverse, lo importante es **cómo se nombra**, porque ese nombre llega al código:

!!! example "Práctica guiada · El faro del festival"

    1. En Inkscape, crea un documento de `240 × 240 px` en **Archivo › Propiedades del documento**.
    2. Dibuja un faro con figuras básicas: un rectángulo para la torre, dos franjas, un rectángulo para la linterna, un triángulo para el tejado y un círculo para la luz. Usa los colores de FestWeb.
    3. Selecciona la torre, abre **Objeto › Propiedades del objeto**, escribe el **ID** `faro-torre` y pulsa **Establecer**. Haz lo mismo con la luz: `faro-luz`.
    4. Guarda el proyecto en `originales/faro.svg`, fuera de tu repositorio `festweb-diw`, como **SVG de Inkscape**.
    5. Guarda una copia como **SVG plano** en `assets/img/iconos/faro.svg`. «Plano» significa aquí «sin los datos del programa».
    6. Abre los dos archivos con Visual Studio Code. ¿Cuál es más largo? ¿Encuentras en ellos tus identificadores?

## 5.5. Google Web Designer: línea de tiempo y eventos

Es un programa pensado para crear piezas publicitarias en HTML5, pero también permite hacer páginas y banners para cualquier web. Combina el diseño visual con una línea de tiempo, y los eventos se configuran sin escribir código.

!!! example "Práctica guiada · Banner interactivo"

    Crearemos un banner del Festival Mediterráneo de `800 × 300 px`.

    1. Crea un archivo nuevo de tipo **HTML**, no un anuncio, con esas dimensiones.
    2. Añade una fotografía de fondo, el título «Festival Mediterráneo» y el texto «14 de julio · Valencia».
    3. En la **línea de tiempo**, haz que el título entre desde la izquierda durante el primer medio segundo. Para ello, añade un fotograma clave al final y cambia la posición en el primero.
    4. Añade un botón o un área pulsable. En el panel **Eventos**, crea uno nuevo: al pulsar, que abra la página `evento.html`.
    5. Usa **Vista previa** para probarlo en el navegador.
    6. Guarda el proyecto en `originales` y **publícalo en tu equipo** (*Publish › Locally*) en una carpeta aparte.
    7. Mira cuántos archivos ha generado y cuánto ocupan.

!!! info "Para saber más: H5P en Aules"

    Aules permite crear contenido **H5P** directamente. Uno de sus tipos, los puntos interactivos sobre una imagen (*Image Hotspots*), sirve para explicar los detalles de una fotografía al pulsarlos. Con Lumi se puede crear el mismo contenido sin conexión y exportarlo como una página HTML.

## 5.6. Antes de usar una herramienta

Que el código se genere solo no significa que se pueda publicar sin mirar. Comprueba:

- [ ] **Licencia.** ¿Se puede usar el resultado en un proyecto comercial? Muchas animaciones y plantillas tienen su propia licencia (UP04, apartado 2).
- [ ] **Dependencia.** ¿El resultado funciona solo o necesita descargar archivos de la empresa que hace la herramienta?
- [ ] **Edición.** ¿Podré modificarlo dentro de un año si la herramienta ya no existe?
- [ ] **Accesibilidad.** ¿Se puede usar con teclado? ¿Los textos son textos?

!!! salto-pagina-pdf ""
