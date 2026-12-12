---
title: Estructura y componentes de una interfaz
---

# 2. Estructura y componentes de una interfaz

Cuando entramos por primera vez en una web no la leemos palabra por palabra, como un libro: le echamos un **vistazo rápido** buscando lo que nos interesa. Podemos hacerlo porque casi todas las webs se organizan de forma parecida. Sabemos, sin pensarlo, que el logotipo está arriba a la izquierda, que el menú está en la parte superior y que los datos de contacto están abajo.

Respetar estas **convenciones** hace que una interfaz se entienda sin esfuerzo. Romperlas sin un buen motivo obliga a la persona a aprender de nuevo cómo funciona la web.

## 2.1. Zonas de una interfaz

La mayoría de las interfaces web se dividen en cinco zonas. Cada una tiene una función y, en HTML, su propia etiqueta semántica:

| Zona { .table-full-container .table-cl-secundario .table-bg-principal } | Etiqueta HTML { .table-cl-secundario .table-bg-principal } | Función { .table-cl-secundario .table-bg-principal } | En FestWeb { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|---|
| **Cabecera** | `<header>` | Identifica la web y da acceso a funciones globales. | Logotipo, buscador y botón «Acceder». |
| **Navegación** | `<nav>` | Lleva a las secciones principales. | Inicio · Eventos · Categorías · Contacto. |
| **Contenido principal** | `<main>` | Muestra aquello por lo que la persona ha venido. Cambia en cada página. | La rejilla de tarjetas de eventos. |
| **Contenido complementario** | `<aside>` | Información o herramientas relacionadas con el contenido principal. | Los filtros por fecha, ciudad y precio. |
| **Pie de página** | `<footer>` | Cierra la página con información secundaria y legal. | Aviso legal, privacidad, redes sociales. |

La cabecera, la navegación y el pie se repiten en todas las páginas; el contenido principal es lo que cambia.

## 2.2. Navegación, contenido e interacción

Un error frecuente es mezclar en la misma zona elementos con funciones distintas. Para evitarlo, cada elemento de la pantalla debería responder claramente a **una** de estas tres preguntas:

- **¿Adónde voy? → Navegación.** Me lleva a otra página o sección. Un enlace del menú es navegación.
- **¿Qué estoy viendo? → Contenido.** Me informa: textos, imágenes, vídeos, datos.
- **¿Qué estoy haciendo? → Interacción.** Cambia algo en el sistema: rellenar un formulario, añadir una entrada al carrito, valorar un evento.

Distinguirlas tiene consecuencias directas en el diseño y en el código. Lo que navega se marca con un **enlace** (`<a>`) y lo que ejecuta una acción, con un **botón** (`<button>`). Si «Comprar entrada» parece un enlace de texto más, nadie lo verá como la acción importante de la página.

## 2.3. Componentes habituales

Dentro de cada zona colocamos **componentes**: piezas de interfaz que se repiten en casi todas las webs y que las personas ya saben usar.

| Componente { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } | Ejemplo en FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Menú** | Agrupa los enlaces de navegación. | Menú principal de la cabecera. |
| **Enlace** | Lleva a otra página o recurso. | «Ver todos los eventos». |
| **Botón** | Ejecuta una acción. | «Añadir a favoritos». |
| **Llamada a la acción (CTA)** | Botón destacado con la acción más importante de la pantalla. | «Comprar entradas». |
| **Formulario** | Recoge datos de la persona usuaria. | Registro y pago. |
| **Buscador** | Localiza contenidos escribiendo. | «Busca un artista o un evento». |
| **Tarjeta** | Agrupa en un bloque compacto la información de un único elemento. | La tarjeta de cada evento: foto, título, fecha y precio. |
| **Banner o *hero*** | Espacio grande y llamativo que destaca una campaña o un contenido. | La imagen principal de la portada. |
| **Migas de pan** | Muestran el camino recorrido hasta la página actual. | Inicio › Música › Festival Mediterráneo. |

## 2.4. Patrones de lectura y de organización

Con los años se han observado unos **patrones** que se repiten en la forma en que leemos las pantallas y en la forma en que se organizan los contenidos:

- **Patrón F:** en las páginas con mucho texto, la vista hace dos barridos horizontales en la parte superior y luego baja por el lado izquierdo. Por eso lo importante se coloca arriba y al principio de cada línea.
- **Patrón Z:** en las páginas con poco texto y mucha imagen, como una portada, la vista recorre la cabecera, cruza en diagonal y termina abajo a la derecha. Es un buen sitio para la llamada a la acción.
- **Rejilla de tarjetas:** organiza muchos elementos del mismo tipo en filas y columnas iguales. Es el patrón de las tiendas online y de las plataformas de vídeo, y será el de la página de eventos de FestWeb.

![Tres esquemas de página: el patrón F, con dos barridos horizontales y uno vertical; el patrón Z, con un recorrido en zigzag; y una rejilla de tarjetas](../assets/up01/patrones-lectura.svg){ .imagen-contenido }

Estas estructuras se maquetan con CSS Grid y Flexbox, que veremos en la UP03.

!!! example "Práctica guiada · Analizar la interfaz de una web de eventos"

    Elige la web de un festival, una sala de conciertos o una plataforma de venta de entradas que conozcas.

    1. Abre la página de inicio y, sin hacer scroll, señala dónde están la **cabecera**, la **navegación**, el **contenido principal** y la **llamada a la acción** más importante.
    2. Baja hasta el final y anota qué información recoge el **pie de página**.
    3. Haz una lista con los **componentes** del apartado 2.3 que encuentres. ¿Usa tarjetas? ¿Tiene buscador? ¿Y migas de pan?
    4. Abre las herramientas de desarrollo (`F12`) y, en la pestaña **Elementos**, busca las etiquetas `<header>`, `<nav>`, `<main>` y `<footer>`. ¿Las usa o lo construye todo con `<div>`?
    5. Decide qué patrón sigue la portada: F, Z o rejilla de tarjetas.
    6. Escribe una mejora concreta que harías en la interfaz y justifícala con lo que has estudiado en esta sesión.

---

## Resumen de la sesión 1

- La interfaz es el **medio de comunicación** entre la persona y el sistema: traduce datos en elementos que se pueden ver y usar.
- Una **página** es un documento; un **sitio** es un conjunto de páginas; una **aplicación** permite actuar y gestiona datos.
- La calidad de una interfaz se mide por su **usabilidad** (facilidad de uso) y su **accesibilidad** (que la pueda usar cualquier persona).
- Las interfaces se dividen en **cabecera, navegación, contenido principal, contenido complementario y pie**, cada una con su etiqueta semántica.
- Cada elemento debe tener una función clara: **navegar** (enlace), **informar** (contenido) o **actuar** (botón).
- Los patrones **F**, **Z** y **rejilla de tarjetas** ayudan a colocar cada contenido donde la persona lo espera.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué decimos que la interfaz es un medio de comunicación y no solo una capa estética?"

    Porque es el único punto de contacto entre la persona y el sistema: traduce los datos del sistema en textos, imágenes y botones que la persona entiende, y traduce sus acciones en órdenes para el sistema (apartado 1.1).

??? question "2. Una web permite registrarse, guardar eventos favoritos y comprar entradas. ¿Es un sitio o una aplicación web?"

    Una aplicación web, porque gestiona datos de usuarios y procesos, y la persona no solo lee: actúa (apartado 1.2).

??? question "3. Una web tiene textos gris claro sobre fondo blanco que muchas personas no consiguen leer. ¿Es un problema de usabilidad o de accesibilidad?"

    Sobre todo de accesibilidad, porque impide percibir el contenido a las personas con baja visión o que usan la pantalla a pleno sol. También empeora la usabilidad para todo el mundo (apartado 1.3).

??? question "4. ¿Por qué es más barato detectar un error de estructura en un boceto que en el código?"

    Porque cambiar un dibujo cuesta minutos, mientras que cambiar una web programada obliga a modificar rutas, menús, estilos y enlaces en muchas páginas (apartado 1.5).

??? question "5. ¿En qué zona de la interfaz y con qué etiqueta HTML colocarías los filtros por fecha y precio de la página de eventos?"

    En el contenido complementario, con `<aside>`, porque son herramientas relacionadas con el contenido principal, la lista de eventos (apartado 2.1).

??? question "6. «Comprar entradas» y «Ver programa completo», ¿deberían ser enlaces o botones?"

    «Ver programa completo» lleva a otra página, así que es navegación: un enlace (`<a>`). «Comprar entradas» ejecuta una acción, así que es interacción: un botón (`<button>`), y además es la llamada a la acción principal (apartados 2.2 y 2.3).

??? question "7. ¿Dónde colocarías la llamada a la acción en una portada con una gran imagen y poco texto?"

    Abajo a la derecha, donde termina el recorrido del patrón Z, que es el que se sigue en las páginas con poco texto (apartado 2.4).
