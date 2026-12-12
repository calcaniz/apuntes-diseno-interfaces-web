---
title: A01.03. Guía de estilo y plantillas de FestWeb
---

# A01.03. Guía de estilo y plantillas de FestWeb

**Duración:** 90 minutos  
**Modalidad:** Trabajo individual guiado  
**Realización:** Después de la sesión 4  
**Apartados relacionados:** 8 y 9  
**Entrega:** Informe PDF del laboratorio, guía de estilo HTML y enlace al archivo de Penpot, en Aules  
**Criterios trabajados:** CE01-d, CE01-e y CE01-f

## 1. Objetivo

En las dos actividades anteriores has tomado muchas decisiones: para quién es FestWeb, cómo se organiza y qué colores y tipografías usa. Si esas decisiones no se escriben en un solo lugar, cada persona del equipo las aplicará a su manera. En esta actividad las reuniremos en una **guía de estilo** y las convertiremos en **componentes** y **plantillas** reutilizables.

Al finalizar deberemos haber:

- Definido los tokens de color, espaciado y bordes de FestWeb.
- Documentado el botón con sus variantes y sus estados.
- Decidido los componentes de las plantillas de portada, catálogo y ficha del evento, y asignado una plantilla a cada página del árbol.
- Generado la guía de estilo y el archivo `tokens.css`.
- Construido en Penpot los componentes y una plantilla aplicada.

## 2. Punto de partida

Esta actividad continúa la **A01.01** y la **A01.02**. En la pestaña **0. Punto de partida** elige de dónde salen los datos, como en la actividad anterior: desde este navegador, desde el archivo `FestWeb_UP01_Nombre_Apellido.json` que descargaste al terminar la A01.02 o desde la versión del profesorado.

El laboratorio aprovecha tu trabajo anterior:

| Dato { .table-full-container .table-cl-secundario .table-bg-principal } | Viene de { .table-cl-secundario .table-bg-principal } | Se usa en { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Árbol de páginas | A01.01, reto 4.1 | Reto 3.2: asignar una plantilla a cada página. |
| Colores de cada zona | A01.02, reto 2.1 | Reto 2.1: el botón parte de tus colores y se comprueba sobre tus fondos. |
| Escala tipográfica | A01.02, reto 3.1 | Guía de estilo y `tokens.css`. |
| Arquetipo | A01.01, reto 1.2 | Portada de la guía de estilo. |

## 3. Organización de la sesión

La actividad tiene dos partes: el laboratorio, donde se **deciden** las normas, y Penpot, donde se **aplican**.

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Punto de partida. |
| 10 min | Bloque 1. Tokens de color, espaciado y bordes. |
| 10 min | Bloque 2. Componente botón. |
| 15 min | Bloque 3. Plantillas y normas de uso. |
| 5 min | Bloque 4. Descarga de la guía, los tokens y el informe. |
| 45 min | Penpot: biblioteca de componentes y plantilla aplicada. |

## 4. Laboratorio

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up01/laboratorio-a0103.html){ .md-button target="_blank" }

<iframe src="../../assets/up01/laboratorio-a0103.html"
        title="Laboratorio de guía de estilo y plantillas"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Tokens | Dar a cada color el nombre de su función y definir cinco espaciados y dos radios (apartado 9.1). |
| 2. Componente botón | Elegir los colores del botón principal y del secundario en reposo, hover, foco y desactivado. La vista previa responde al ratón y a la tecla <kbd>Tab</kbd> (apartado 9.1). |
| 3. Plantillas | Elegir los componentes de cada plantilla, asignar una plantilla a cada página de tu árbol y responder cinco preguntas sobre normas de uso (apartados 9.2 y 9.3). |
| 4. Tu guía de estilo | Descargar la guía de estilo (`.html`), el archivo `tokens.css` y el archivo del proyecto. |

!!! info "Los nombres de los tokens no son casuales"

    Los nombres que usarás (`--color-texto`, `--espacio-md`, `--radio-sm`…) son los mismos que utilizaremos en la **UP02** para escribir el CSS de FestWeb. Guarda el archivo `tokens.css`: será el principio de tu hoja de estilos.

## 5. Biblioteca de componentes en Penpot

Trabaja en el archivo de Penpot de las prácticas guiadas de la sesión 4, que ya contiene los wireframes de la portada y la ficha, y los componentes *Botón principal* y *Botón secundario*.

### 5.1. Colores y tipografías de la guía

1. En el panel izquierdo, abre la pestaña **Recursos** y añade los siete colores de la paleta a **Colores** con el nombre de su token, sin el prefijo `--color-`: *principal*, *secundario*, *fondo*, etc.
2. En **Tipografías**, crea un estilo por cada nivel de tu escala (*h1*, *h2*, *h3*, *p*, *small*, *botón*) con los valores de tu guía de estilo.
3. Aplica los colores y los estilos desde **Recursos**, no escribiendo los valores a mano: así, si cambia un color, cambia en todo el archivo.

### 5.2. Componentes

1. Ajusta los dos botones a tu guía: colores, radio `--radio-md` y estilo de texto *botón*.
2. Crea una copia del *Botón principal* para cada estado (*hover*, *foco* y *desactivado*) con los colores de tu guía. Colócalas en un tablero llamado *Componentes*, con el nombre de cada estado debajo.
3. Crea al menos tres componentes más a partir de tus plantillas: la **cabecera con menú**, con las secciones de tu árbol, la **tarjeta de evento** y el **pie**.

### 5.3. Plantilla aplicada

1. Crea un tablero de escritorio (`1440 px` de ancho) llamado *Catálogo*.
2. Construye la plantilla de catálogo de tu guía de estilo usando **solo copias de componentes** y separaciones de tu escala de espaciado.
3. Aplica la plantilla a una página concreta de tu árbol: cambia los textos de las copias para que muestre, por ejemplo, la categoría Música con seis eventos.
4. Prueba la ventaja de los componentes: cambia el radio del componente *Tarjeta de evento* y comprueba que todas las copias se actualizan. Después, devuélvelo a su valor.

### 5.4. Compartir el archivo

Pulsa **Compartir** (arriba a la derecha) y crea un **enlace de visualización**. Comprueba que el enlace funciona en una ventana privada del navegador.

## 6. Entrega

| Archivo { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } |
|---|---|
| `A01.03_Laboratorio_Nombre_Apellido.pdf` | Informe con tus decisiones y un código de comprobación. **Se entrega en Aules.** |
| `guia-de-estilo-festweb_Nombre_Apellido.html` | Guía de estilo de FestWeb. **Se entrega en Aules.** |
| Enlace de Penpot | Enlace de visualización del archivo con los tableros *Componentes* y *Catálogo*. **Se pega en la entrega de Aules.** |
| `tokens.css` | Tokens de diseño. **Guárdalo para la UP02.** |
| `FestWeb_UP01_Nombre_Apellido.json` | Archivo del proyecto con toda la unidad. **Guárdalo.** |

## 7. Comprobación final

Antes de entregar, revisa:

- [ ] La guía de estilo se abre en el navegador y los botones responden al ratón y a la tecla <kbd>Tab</kbd>.
- [ ] En Penpot, los colores y los estilos de texto están en **Recursos** con nombres de token.
- [ ] Todos los elementos del tablero *Catálogo* son copias de componentes.
- [ ] Las separaciones entre elementos siguen la escala de espaciado.
- [ ] El enlace de Penpot funciona en una ventana privada.

!!! warning "Errores que deben evitarse"

    - Quitar el contorno de foco porque «queda feo»: sin él, quien navega con el teclado no sabe dónde está.
    - Desvincular una copia de un componente para cambiarla: si necesitas otra versión, crea una variante.
    - Usar separaciones al azar (13 px, 22 px, 37 px) en lugar de los tokens.
    - Poner un botón de compra en la portada o en el catálogo: la compra se decide en la ficha del evento.
