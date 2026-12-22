---
title: A06.02. Corregir las barreras de una web
---

# A06.02. Corregir las barreras de una web

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 2  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterio trabajado:** CE05-e

## 1. Objetivo

En la A06.01 encontramos las barreras de la web de la Noche de Jazz. Ahora las corregiremos hasta que cualquier persona pueda leer la ficha y reservar una plaza.

Al finalizar deberemos haber:

- Dado a las dos páginas idioma, título, zonas y encabezados correctos.
- Puesto nombre a las imágenes, los enlaces y los botones.
- Conseguido un formulario con etiquetas, instrucciones y errores que ayudan.
- Corregido el contraste, los tamaños y el foco.
- Programado un menú que funciona con teclado.

## 2. Punto de partida

La web con barreras ya está cargada en el laboratorio. Tiene cinco archivos:

```text
festweb-barreras/
├── evento.html      ← ficha del evento
├── reserva.html     ← formulario
├── estilos.css      ← aspecto de las dos páginas
├── menu.js          ← abre y cierra el menú
└── reserva.js       ← cantidad de entradas y envío
```

Si prefieres trabajar en Visual Studio Code, [descarga la web (ZIP)](../assets/up06/festweb-barreras.zip){ download="" } y pega cada archivo en el laboratorio para comprobarlo. Descomprímela **fuera** de tu repositorio `festweb-diw`: es una web de práctica, no forma parte de FestWeb.

Ten a mano tu informe de la A06.01 y los apartados 4, 5 y 6.

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 3 min | Presentación: qué barreras eran críticas. |
| 18 min | Bloque 1. Estructura y contenido. |
| 8 min | Reto 2.1. Campos e instrucciones. |
| 9 min | Retos 3.1 y 3.2. Contraste, tamaño y foco. |
| 12 min | Reto 3.3. El menú en el móvil. |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Reto 2.2. Errores que ayudan. | 20 min |
| Completar lo pendiente, descargar la web y el informe. | 10 min |

El reto 3.4 «¿Dónde estoy?» es de **ampliación**.

## 4. Laboratorio

El laboratorio abre tus páginas, **pulsa sus botones** y las mide en varias anchuras. No compara tu código con una solución: hay muchas formas correctas de resolverlo.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up06/laboratorio-a0602.html){ .md-button target="_blank" }

<iframe src="../../assets/up06/laboratorio-a0602.html"
        title="Laboratorio de corrección de accesibilidad"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Estructura y contenido | Idioma, título, zonas, enlace para saltar, encabezados y nombres. |
| 2. Formulario | Etiquetas, grupos, instrucciones y mensajes de error. |
| 3. Vista y teclado | Contraste, tamaño, zoom, foco y menú. |

Funcionamiento:

1. Elige el archivo encima del editor. La vista previa se actualiza sola y sus enlaces llevan de una página a otra.
2. Cada reto indica qué se va a comprobar y, si falla, **en qué página** y **en qué elemento**.
3. Tras dos intentos fallidos podrás pedir una pista.
4. «Volver al original de este archivo» deshace **todos** tus cambios en ese archivo.
5. El código se guarda en el navegador. Para salir del editor con el teclado, pulsa **Escape** y después **Tabulador**.

## 5. Estructura y contenido

1. Cambia los `<div>` de la cabecera, el menú, el contenido y el pie por sus etiquetas. **Conserva las clases**, para no perder el aspecto, y cambia también las etiquetas de cierre.
2. Añade el enlace para saltar al contenido y su CSS (apartado 4.2).
3. Ordena los encabezados.
4. Escribe los textos que faltan: logotipo, fotografía, enlace del autobús y botón del corazón.

!!! tip "La cabecera está en las dos páginas"

    Corrígela en `evento.html`, comprueba que funciona y **copia el bloque completo** en `reserva.html`. Es el mismo error, en dos sitios. En un proyecto grande estaría en una plantilla y se corregiría una sola vez.

## 6. Formulario

### Campos e instrucciones

Pon etiqueta al nombre, agrupa las opciones de asiento y di con palabras qué campos son obligatorios. El borde rojo puede quedarse como refuerzo, pero no como única pista.

### Errores que ayudan

1. Convierte el `<div>` de enviar en un botón de envío.
2. Añade el mensaje de error debajo del correo, oculto al principio y unido al campo.
3. Sustituye en `reserva.js` la parte del envío por la del apartado 5.4. Como esta web no envía nada, `evento.preventDefault()` se ejecuta siempre.
4. Confirma la reserva en un elemento con `role="status"`.

## 7. Vista y teclado

1. Corrige en `estilos.css` el color de la fecha, el tamaño de los botones `−` y `+`, y el recuadro de la chaqueta.
2. Quita `outline: none` y define un foco propio. Recorre la página hasta el **pie**: ¿se sigue viendo?
3. Programa el menú del apartado 6.5. Ábrelo y ciérralo con **Intro**, **Espacio** y **Escape**.

!!! warning "Borra el código que sustituyes"

    Si dejas la versión antigua del menú o del envío junto a la nueva, las dos se ejecutan a la vez y el resultado es difícil de entender.

## 8. Comprobaciones finales

Antes de terminar, prueba tu web en la vista previa **sin tocar el ratón**:

- El primer tabulador muestra «Saltar al contenido».
- Puedes abrir el menú, ir a la reserva, rellenarla y enviarla.
- En todo momento ves dónde está el foco.
- Con el correo mal escrito, sabes qué ha pasado y cómo arreglarlo.

Después:

1. Pulsa **«Descargar mi web (ZIP)»** y guárdala: la necesitas en la A06.03.
2. Abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A06.02_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

## 9. Errores que deben evitarse

- Añadir `role="button"` a un `<div>` en lugar de usar un `<button>`.
- Cambiar la etiqueta de apertura y olvidar la de cierre.
- Corregir la cabecera solo en una página.
- Poner `aria-label` a todo: si hay texto visible, normalmente sobra.
- Ocultar el mensaje de error con el color en lugar de con `hidden`.
- Probar solo con el ratón.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué correcciones han costado una línea? ¿Cuáles han obligado a cambiar la programación?
- ¿Ha cambiado el aspecto de la web para quien la usa con ratón?
- ¿Qué habría pasado si la accesibilidad se hubiera tenido en cuenta desde el diseño?

!!! salto-pagina-pdf ""
