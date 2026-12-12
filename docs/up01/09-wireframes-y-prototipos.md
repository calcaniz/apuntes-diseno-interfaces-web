---
title: Wireframes y prototipos
---

# 8. Wireframes y prototipos

!!! abstract "Sesión 4 · Prototipado y guía de estilo"

    **Apartados:** 8. Wireframes y prototipos · 9. Guía de estilo, plantillas y componentes

    **Al terminar la sesión serás capaz de:**

    - Distinguir boceto, wireframe, mockup y prototipo.
    - Elegir el nivel de fidelidad adecuado a cada fase del proyecto.
    - Crear un wireframe y un prototipo navegable en Penpot.
    - Comparar las herramientas de diseño de interfaces más utilizadas.
    - Definir la guía de estilo de una web: tokens, componentes y normas de uso.
    - Distinguir plantillas y componentes, y crear un componente reutilizable.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada.

El mapa de navegación nos dice **qué pantallas** tiene FestWeb y cómo se conectan, pero no qué hay dentro de cada una. ¿Dónde va el buscador?, ¿cuántas tarjetas caben en una fila?, ¿el botón de compra va arriba o abajo?

Si respondemos a estas preguntas directamente en HTML y CSS, cada cambio obliga a reescribir código. Es mucho más rápido **dibujar las pantallas antes de programarlas**, empezando por dibujos muy simples y añadiendo detalle poco a poco.

## 8.1. Del boceto al prototipo

Hay cuatro formas de representar una pantalla antes de programarla. Cada una añade más detalle que la anterior, pero también cuesta más de hacer y de cambiar:

| Representación { .table-full-container .table-cl-secundario .table-bg-principal } | Qué es { .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Boceto** (*sketch*) | Dibujo rápido a mano, en papel o en una pizarra. | Probar muchas ideas en pocos minutos y descartar las peores. |
| **Wireframe** | Esquema de la pantalla con cajas, en escala de grises y sin detalles estéticos. | Decidir qué elementos hay y dónde van, sin distraerse con colores. |
| **Mockup** | Imagen estática con el aspecto final: colores, tipografías, fotografías. | Validar el diseño visual y la coherencia con la marca. |
| **Prototipo** | Simulación interactiva: se puede hacer clic y pasar de una pantalla a otra. | Probar la navegación con personas reales antes de programar. |

![Una misma tarjeta de evento en cuatro niveles: boceto a mano, wireframe en grises, mockup con colores y prototipo con un cursor pulsando el botón](../assets/up01/boceto-a-prototipo.svg){ .imagen-contenido }

!!! warning "No añadas color demasiado pronto"

    Si enseñas al cliente un diseño con colores y fotografías cuando todavía estás decidiendo la estructura, empezará a opinar sobre si el azul es demasiado claro y nadie se fijará en si el menú está bien organizado. **Cada fase debe resolver sus propias preguntas.**

## 8.2. Niveles de fidelidad de un wireframe

La **fidelidad** indica cuánto se parece el wireframe a la pantalla final.

1. **Baja fidelidad:** en papel o con formas básicas. Cajas, líneas que representan texto y una cruz para las imágenes. Se hace en minutos y se tira sin pena, pero no muestra bien cómo se comportará la pantalla.
2. **Media fidelidad:** con una herramienta digital como Penpot o Figma. Escala de grises, textos reales, tamaños proporcionados y elementos alineados a una rejilla. Es el nivel más habitual para definir la distribución de las pantallas.
3. **Alta fidelidad:** con las tipografías, los colores, los iconos y las imágenes definitivos. Sirve de referencia exacta para programar, pero cuesta mucho de hacer y de cambiar si se descubre un fallo de estructura.

En FestWeb seguiremos ese orden: bocetos en papel de las tres pantallas principales, wireframes de media fidelidad en Penpot y, al final, la guía de estilo (apartado 9) para darles el aspecto definitivo.

## 8.3. Prototipos

Cuando las pantallas están dibujadas, se conectan entre sí para crear un **prototipo**:

- **Prototipo estático:** las pantallas exportadas como imágenes o PDF. Sirve para revisarlas, pero no para probar la navegación.
- **Prototipo interactivo:** las pantallas están enlazadas: al hacer clic en un botón se pasa a la pantalla correspondiente. Permite que una persona real intente completar una tarea, como comprar una entrada, y descubrir dónde duda o qué pantalla no tiene salida.

Esta es la fase **prototipar** del Design Thinking (apartado 3.4), y el prototipo interactivo es lo que se usa en la fase **testear**.

## 8.4. Herramientas de diseño

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Penpot { .table-cl-secundario .table-bg-principal } | Figma { .table-cl-secundario .table-bg-principal } | diagrams.net { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **Licencia** | Libre y de código abierto. Gratuito. | Propietaria. Plan gratuito con límites. | Libre y de código abierto. Gratuito. |
| **Para qué sirve** | Wireframes, mockups, prototipos y sistemas de diseño. | Wireframes, mockups, prototipos y sistemas de diseño. | Diagramas: árboles, mapas de navegación, flujos. |
| **Trabajo en equipo** | En tiempo real. | En tiempo real. | Limitado. |
| **Componentes** | Sí, con variantes. | Sí, muy completos. | No. |
| **Del diseño al código** | Muestra el CSS de cada elemento. Se basa en estándares web (SVG, CSS). | Muestra el CSS en el modo para desarrolladores, de pago. | Solo exporta imágenes. |

Figma es la herramienta más extendida en las empresas, así que conviene conocerla. En clase usaremos **Penpot** porque es libre, gratuito sin límites y está pensado para que diseño y código hablen el mismo idioma. Lo que aprendas en una se traslada casi directamente a la otra.

!!! example "Práctica guiada · Wireframe y prototipo de FestWeb en Penpot"

    Antes de empezar, dibuja en papel un boceto rápido de la portada y de la ficha de un evento en versión móvil.

    1. Entra en [Penpot](https://penpot.app/), crea una cuenta gratuita y crea un **archivo nuevo** en tus borradores.
    2. Pulsa `B` (herramienta **Tablero**) y, en el panel derecho, elige un tamaño de móvil. Llama al tablero *Portada*.
    3. Dibuja el wireframe con formas grises: `R` para rectángulos (cabecera, imagen, tarjetas) y `T` para textos (títulos y botones con textos reales, no «Lorem ipsum»).
    4. Crea un segundo tablero llamado *Ficha del evento* con la imagen, el título, la fecha, el lugar, el precio y el botón «Comprar entradas».
    5. Comprueba la jerarquía: en escala de grises, la acción principal debe destacar solo por su tamaño, su posición y su tono más oscuro.
    6. Pasa a la pestaña **Prototipo**, selecciona la primera tarjeta de la portada y arrastra la flecha de interacción hasta el tablero *Ficha del evento*. Haz lo mismo con un botón «Volver» en la ficha.
    7. Pulsa el botón de **reproducir** (arriba a la derecha) y navega por tu prototipo como lo haría una persona usuaria.
