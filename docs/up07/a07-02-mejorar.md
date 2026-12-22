---
title: A07.02. Mejorar la usabilidad de una web
---

# A07.02. Mejorar la usabilidad de una web

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 2  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterio trabajado:** CE06-c

## 1. Objetivo

En la A07.01 encontramos por qué cuesta comprar en FestWeb Entradas. Ahora lo arreglaremos, pensando en el objetivo de la web, **vender entradas**, y en dos personas muy distintas:

- **Lucía**, 22 años. Compra de pie en el autobús, con una mano y mala conexión.
- **Vicente**, 71 años. Compra para su grupo de amigos y quiere estar seguro de lo que paga.

Al finalizar deberemos haber:

- Conseguido un menú claro, unas migas de pan y unas tarjetas que se pulsan enteras.
- Programado unos filtros que informan de lo que se ve.
- Puesto a la vista los precios y el total, sin sorpresas.
- Dado respuesta a la compra mientras se hace, cuando termina y cuando falla.
- Evitado que un error o un descuido obliguen a empezar de nuevo.

## 2. Punto de partida

La web ya está cargada en el laboratorio. Tiene estos archivos:

```text
festweb-entradas/
├── index.html            ← programa de octubre
├── circo.html            ← ficha y compra
├── no-disponible.html    ← destino de las páginas que no existen
├── estilos.css           ← aspecto de todas las páginas
├── programa.js           ← filtros
└── compra.js             ← total, compra y vaciado
```

Si prefieres trabajar en Visual Studio Code, [descarga la web (ZIP)](../assets/up07/festweb-entradas.zip){ download="" } y pega cada archivo en el laboratorio para comprobarlo. Descomprímela **fuera** de tu repositorio `festweb-diw`: es una web de práctica, no forma parte de FestWeb.

Ten a mano tu informe de la A07.01 y los apartados 4, 5 y 6.

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 3 min | Presentación: qué problemas eran más graves. |
| 8 min | Reto 1.1. Menú y migas de pan. |
| 10 min | Reto 1.2. Tarjetas. |
| 12 min | Reto 1.3. Filtros. |
| 17 min | Bloque 2. Precio, total y opciones. |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Retos 3.1 y 3.2. Los cuatro estados y no perder lo escrito. | 30 min |
| Reto 3.3. Justificar dos cambios. | 5 min |
| Completar lo pendiente, descargar la web y el informe. | 10 min |

El reto 1.4 «Recordar el filtro» es de **ampliación**.

## 4. Laboratorio

El laboratorio abre tus páginas, pulsa, filtra, **hace compras de prueba** y mira qué ocurre. También simula una compra que falla. No compara tu código con una solución: hay muchas formas correctas de resolverlo.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up07/laboratorio-a0702.html){ .md-button target="_blank" }

<iframe src="../../assets/up07/laboratorio-a0702.html"
        title="Laboratorio de mejora de la usabilidad"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Orientar | Menú, migas, tarjetas y filtros. |
| 2. Ayudar a decidir | Precios, descripción, fecha, seguro y total. |
| 3. Responder | Estados de la compra, errores, vaciar y deshacer. Justificar dos cambios. |

Funcionamiento:

1. Elige el archivo encima del editor. La vista previa se actualiza sola y sus enlaces llevan de una página a otra.
2. Cada reto indica qué se va a comprobar y, si falla, qué ha ocurrido.
3. Tras dos intentos fallidos podrás pedir una pista.
4. «Volver al original de este archivo» deshace **todos** tus cambios en ese archivo.
5. El código se guarda en el navegador. Para salir del editor con el teclado, pulsa **Escape** y después **Tabulador**.

!!! warning "Conserva los nombres"

    No cambies los `id`, las clases de las tarjetas y los filtros ni la función `enviarCompra()`. El laboratorio los usa para probar tu web.

## 5. Orientar

1. Cambia los nombres del menú por palabras que entendería Vicente. El menú se repite en las tres páginas: **cámbialo en todas**.
2. Marca la página actual y añade las migas en la ficha del circo.
3. Convierte el título de cada tarjeta en el enlace y extiéndelo a toda la tarjeta (apartado 4.5).
4. Unifica las fechas y reduce el bloque promocional, para que el programa se vea antes.
5. Completa los filtros. Haz que **una sola función** actualice todo: las tarjetas, el filtro activo, el número de eventos y el mensaje cuando no hay ninguno.

## 6. Ayudar a decidir

1. Saca los precios del párrafo largo y resume la descripción.
2. Permite elegir la fecha entre los dos días. Si conservas los valores `09/10/2027` y `10/10/2027`, no tendrás que cambiar la comprobación del JavaScript.
3. Deja el seguro sin marcar y muestra el total, con los gastos de gestión, **antes** de comprar.

!!! tip "Comprueba el total a mano"

    Dos personas adultas y una menor: `2 × 12 + 8 + 2,50 = 34,50 €`. Con el seguro, `38,00 €`. La función `calcularTotal()` ya hace la cuenta: solo falta mostrarla y actualizarla.

## 7. Responder

1. Convierte en `async` la función que envía el formulario y escribe los cuatro estados (apartado 6.2).
2. Cuando el correo esté mal, muestra el error junto al campo y **no borres nada**.
3. Cambia el peso visual de los botones: el principal es el de comprar.
4. Añade «Deshacer» después de vaciar (apartado 6.4).

!!! warning "Borra el código que sustituyes"

    Si dejas el `enviarCompra().then(…)` original junto al tuyo, se harán dos compras.

## 8. Comprobaciones finales

Antes de terminar, haz una compra completa en la vista previa:

- Sabes cuánto vas a pagar antes de pulsar.
- Mientras compra, se nota que está trabajando.
- Si vacías por error, recuperas las entradas.
- Si te equivocas en el correo, solo corriges el correo.

Después, pulsa **«Descargar mi web (ZIP)»** y guárdala: la necesitas en la A07.03.

Abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A07.02_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

## 9. Errores que deben evitarse

- Poner dos enlaces en la tarjeta: con teclado se pasa dos veces por lo mismo.
- Marcar el filtro activo solo con un color parecido al anterior.
- Reactivar el botón únicamente cuando la compra sale bien.
- Preguntar «¿Seguro que quieres vaciar?» en lugar de permitir deshacer.
- Justificar un cambio con «queda más bonito».

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué cambio pequeño ha mejorado más la compra?
- ¿Hay algún cambio bueno para Lucía y malo para Vicente?
- ¿Qué perdería el festival si deja el seguro marcado? ¿Y qué ganaría?

!!! salto-pagina-pdf ""
