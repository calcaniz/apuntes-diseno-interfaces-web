---
title: Fundamentos del diseño responsive
---

# 1. Fundamentos del diseño responsive

!!! abstract "Sesión 1 · De la interfaz rígida a la fluida"

    **Apartados:** 1. Fundamentos del diseño responsive · 2. Contenedores, recursos y textos adaptables

    **Al terminar la sesión serás capaz de:**

    - Explicar qué es el diseño responsive y en qué se diferencia de un diseño fijo, fluido o adaptable.
    - Reconocer los problemas típicos de una interfaz rígida y localizar el elemento que los provoca.
    - Configurar el *viewport* de un documento HTML.
    - Crear contenedores fluidos con una anchura máxima.
    - Hacer que imágenes y vídeos no superen su contenedor y mantengan su proporción.
    - Crear títulos que cambian de tamaño con `clamp()` sin perder legibilidad.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada.

El **diseño web responsive** (*Responsive Web Design*, RWD) consiste en que una misma página adapte su distribución y su presentación al espacio disponible en la ventana del navegador. El objetivo es que el contenido se lea bien, mantenga su jerarquía y se pueda usar con comodidad en un móvil, una tableta, un portátil o un monitor grande.

La palabra clave es **misma página**: un único HTML y una única hoja de estilos. No hay una «versión móvil» aparte.

## 1.1. Cuatro formas de responder al tamaño de la pantalla

A lo largo de la historia de la web se han usado cuatro modelos de maquetación:

| Modelo { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo se comporta { .table-cl-secundario .table-bg-principal } | Problema principal { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Fijo** | Las anchuras están en píxeles: la página mide siempre lo mismo. | En una pantalla pequeña aparece desplazamiento horizontal. |
| **Fluido** | Las anchuras están en porcentajes: la página se estira y se encoge. | En pantallas muy grandes las líneas de texto son larguísimas; en muy pequeñas, las columnas quedan aplastadas. |
| **Adaptable** | Hay varios diseños fijos y el navegador elige uno según la anchura. | Entre un diseño y otro, la página no se ajusta: salta de golpe. |
| **Responsive** | Combina composiciones flexibles, recursos adaptables y *media queries*. | Hay que planificarlo y probarlo en muchas anchuras. |

El diseño responsive recoge lo mejor de los otros: se estira como el fluido, pero con límites, y cambia de distribución como el adaptable, pero solo cuando hace falta.

## 1.2. Problemas de una interfaz rígida

Una página pensada solo para escritorio suele presentar, al abrirla en un móvil:

- **Desplazamiento horizontal**: hay que mover la página de lado a lado para leerla.
- **Imágenes más anchas que la pantalla.**
- **Textos y botones que se salen** de sus contenedores.
- **Columnas demasiado estrechas**, con dos o tres palabras por línea.
- **Menús amontonados**, con enlaces tan juntos que es difícil pulsar el correcto.

Y en un monitor muy ancho, el problema contrario: **líneas de texto interminables** y grandes espacios vacíos.

Este es el CSS que provoca la mayoría de esos problemas en FestWeb:

```css
.contenedor {
  width: 1200px;
}

.listado-eventos {
  display: grid;
  grid-template-columns: repeat(3, 380px);
  gap: 30px;
}
```

El contenedor necesita 1200 píxeles. En un móvil de 390 píxeles de ancho no cabe, y el navegador añade una barra de desplazamiento horizontal.

!!! warning "Ocultar la barra no arregla nada"

    Escribir `overflow-x: hidden` en `body` hace desaparecer la barra, pero el contenido sigue sin caber: simplemente queda **cortado** y la persona usuaria no puede llegar a él. Hay que encontrar el elemento que desborda y corregirlo.

## 1.3. El viewport

El **viewport** es la zona de la ventana del navegador en la que se ve la página.

Los primeros teléfonos con navegador se encontraron con una web llena de páginas fijas de 980 píxeles. Para mostrarlas enteras, decidieron **fingir** que su pantalla medía 980 píxeles y reducir el resultado. Las páginas se veían completas, pero diminutas.

Ese comportamiento sigue existiendo. Para decirle al navegador móvil que nuestra página está preparada y que use su **anchura real**, añadimos esta etiqueta en el `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

- `width=device-width`: la anchura del viewport es la anchura real del dispositivo.
- `initial-scale=1`: la página se muestra al 100 %, sin reducir.

El `<head>` de FestWeb queda así:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FestWeb · Próximos eventos</title>
  <link rel="stylesheet" href="css/estilos.css">
</head>
```

!!! warning "Sin esta etiqueta, nada de lo que aprenderemos funcionará en un móvil"

    Si falta, el móvil seguirá fingiendo que mide 980 píxeles y nuestras reglas para pantallas estrechas no se aplicarán nunca. Es lo primero que hay que comprobar cuando una página «no es responsive en el móvil pero sí en el simulador».

!!! info "No bloquees el zoom"

    En algunas páginas verás `maximum-scale=1` o `user-scalable=no`. Impiden ampliar la página con dos dedos, y eso perjudica a las personas con baja visión. No los uses.

!!! salto-pagina-pdf ""

## 1.4. Los cuatro ingredientes del diseño responsive

Una interfaz responsive combina:

1. **Composiciones flexibles.** Los contenedores y los componentes ocupan el espacio que tienen, sin anchuras fijas. Lo conseguiremos con unidades relativas (apartado 2), **Flexbox** (apartado 3) y **Grid** (apartado 4).
2. **Recursos adaptables.** Las imágenes y los vídeos nunca son más anchos que su contenedor (apartado 2).
3. **Puntos de ruptura.** En ciertas anchuras, la distribución cambia: por ejemplo, de una a dos columnas. Los crearemos con *media queries* (apartado 5).
4. **Comprobación continua.** La interfaz se prueba en muchas anchuras, no solo en dos o tres (apartado 5).

!!! example "Cómo se verá FestWeb"

    | Anchura { .table-full-container .table-cl-secundario .table-bg-principal } | Cabecera { .table-cl-secundario .table-bg-principal } | Listado de eventos { .table-cl-secundario .table-bg-principal } |
    |---|---|---|
    | Móvil | Logotipo, menú y botón uno debajo de otro. | Una tarjeta por fila. |
    | Tableta | Menú en horizontal. | Dos tarjetas por fila. |
    | Escritorio | Todo en una fila. | Tres tarjetas por fila, con el contenido centrado. |

    El HTML es el mismo en los tres casos. Solo cambia el CSS que se aplica.

## 1.5. El contenido decide cuándo cambiar

Hay cientos de modelos de teléfonos, tabletas y portátiles, y cada año salen más. No tiene sentido diseñar para «el iPhone» o «la tableta de Samsung».

En lugar de eso, se cambia la distribución **cuando el contenido empieza a verse mal**:

- El contenido deja de caber.
- Las líneas de texto son demasiado cortas o demasiado largas (lo cómodo son entre 45 y 75 caracteres).
- Los botones o los enlaces quedan demasiado juntos para pulsarlos.
- Aparecen huecos vacíos desproporcionados.

Para encontrar esos puntos, en lugar de elegir dispositivos, **se arrastra el borde de la ventana** poco a poco y se observa dónde se rompe el diseño. Lo practicaremos en el apartado 5.

!!! example "Práctica guiada · Encontrar el elemento que desborda"

    Trabaja en la carpeta del proyecto de FestWeb de la UP02.

    1. Crea un archivo `rigida.html` con este contenido:

        ```html
        <!doctype html>
        <html lang="es">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>FestWeb · Página rígida</title>
          <style>
            .contenedor { width: 1200px; margin: 0 auto; }
            .listado-eventos { display: grid; grid-template-columns: repeat(3, 380px); gap: 30px; }
            .tarjeta-evento { padding: 1rem; border: 2px solid #50c9e9; }
            .tarjeta-evento img { width: 600px; }
          </style>
        </head>
        <body>
          <main class="contenedor">
            <h1>Próximos eventos</h1>
            <section class="listado-eventos">
              <article class="tarjeta-evento">
                <img src="https://placehold.co/600x340?text=M%C3%BAsica" alt="Imagen de ejemplo del evento">
                <h2>Festival Mediterráneo</h2>
                <p>14 de julio · Valencia</p>
              </article>
              <article class="tarjeta-evento">
                <img src="https://placehold.co/600x340?text=Deporte" alt="Imagen de ejemplo del evento">
                <h2>Carrera popular nocturna</h2>
                <p>28 de junio · Alzira</p>
              </article>
              <article class="tarjeta-evento">
                <img src="https://placehold.co/600x340?text=Cultura" alt="Imagen de ejemplo del evento">
                <h2>Noche de museos</h2>
                <p>18 de mayo · Gandia</p>
              </article>
            </section>
          </main>
        </body>
        </html>
        ```

    2. Ábrelo en Chrome o Edge, pulsa `F12` y activa el **modo dispositivo** (`Ctrl` + `Mayús` + `M`, o el icono de móvil y tableta). Escribe `390` como anchura.
    3. Desplázate de lado a lado. ¿Qué se ve cortado?
    4. Pulsa el botón de selección del inspector (la flecha) y pasa el ratón por los elementos. El inspector muestra la anchura de cada uno. ¿Cuál mide 1200 píxeles? ¿Cuál mide 600?
    5. En la pestaña **Consola** (escribe `allow pasting` si el navegador lo pide), pega esta línea para marcar todos los elementos más anchos que la ventana:

        ```js
        document.querySelectorAll("*").forEach(e => { if (e.offsetWidth > innerWidth) { e.style.outline = "3px solid #e8b718"; console.log(e); } });
        ```

    6. Anota qué elementos aparecen marcados: el contenedor `main`, el listado y las tres imágenes. Las tarjetas (380 píxeles) caben, pero no se ven porque su padre se sale de la pantalla. **No los corrijas todavía**: arreglaremos este archivo en el apartado 2.

!!! salto-pagina-pdf ""
