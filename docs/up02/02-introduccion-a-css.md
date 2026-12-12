---
title: Introducción a CSS
---

# 1. Introducción a CSS

!!! abstract "Sesión 1 · Primeros pasos con CSS"

    **Apartados:** 1. Introducción a CSS · 2. Incorporación y organización de estilos

    **Al terminar la sesión serás capaz de:**

    - Explicar qué hace CSS y por qué se separa del HTML.
    - Describir cómo usa el navegador el HTML y el CSS para dibujar una página.
    - Reconocer las partes de una regla CSS.
    - Incorporar estilos en línea, en una hoja interna y en una hoja externa.
    - Enlazar una hoja externa con la ruta correcta y comprobar que se ha cargado.
    - Definir una hoja para imprimir y hojas de estilo alternativas.
    - Organizar una hoja de estilos y poner nombres claros a las clases.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada.

HTML sirve para decir **qué es** cada cosa: esto es un título, esto un párrafo, esto un enlace. Pero no dice **cómo debe verse**. Para eso existe **CSS** (*Cascading Style Sheets*, hojas de estilo en cascada), el lenguaje que describe la presentación de los documentos HTML.

Con CSS controlamos, entre otras cosas, los colores, las tipografías, los tamaños, los márgenes, los fondos y bordes, la alineación, la adaptación a distintas pantallas y el aspecto de los elementos cuando la persona interactúa con ellos.

## 1.1. Estructura, presentación y comportamiento

En el desarrollo web, cada tecnología tiene una responsabilidad:

| Tecnología { .table-full-container .table-cl-secundario .table-bg-principal } | Responsabilidad { .table-cl-secundario .table-bg-principal } | Pregunta a la que responde { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **HTML** | Estructura y contenido | ¿Qué información hay en la página? |
| **CSS** | Presentación | ¿Cómo se ve esa información? |
| **JavaScript** | Comportamiento | ¿Cómo reacciona la página a lo que hace la persona? |

Veámoslo con la tarjeta de un evento de FestWeb. El **HTML** dice qué contiene: un artículo con un título, unos datos y un enlace.

```html
<article class="tarjeta-evento">
  <h2 class="tarjeta-evento__titulo">Festival Mediterráneo</h2>
  <p class="tarjeta-evento__datos">14 de julio · Valencia</p>
  <a class="tarjeta-evento__enlace" href="evento.html">Ver evento</a>
</article>
```

El **CSS** decide cómo se ve, sin tocar el HTML:

```css
.tarjeta-evento {
  padding: 1.5rem;
  color: #213fc2;
  background-color: #ffffff;
  border: 2px solid #50c9e9;
  border-radius: 0.75rem;
}
```

Y **JavaScript** podría añadir comportamiento: guardar el evento en favoritos, filtrar por categoría o cargar más eventos sin recargar la página. Lo trabajaremos en la UP05.

## 1.2. ¿Por qué separar HTML y CSS?

Se podría dar estilo escribiéndolo directamente en cada etiqueta:

```html
<h2 style="color: #213fc2; font-size: 2rem;">Festival Mediterráneo</h2>
```

Funciona, pero imagina que FestWeb tiene cincuenta tarjetas y queremos cambiar el color de todos los títulos: habría que editar cincuenta etiquetas. Con una regla CSS común, basta con cambiar **una línea**:

```css
.tarjeta-evento__titulo {
  color: #213fc2;
}
```

Separar HTML y CSS permite:

- **Centralizar** las decisiones visuales en un solo sitio.
- **Reutilizar** el mismo estilo en todos los elementos y páginas que lo necesiten.
- **Mantener** la coherencia: es imposible que un título quede de otro color por despiste.
- **Trabajar en equipo**: una persona puede cambiar el contenido y otra el diseño sin pisarse.

## 1.3. Los estilos del navegador

Aunque no escribamos nada de CSS, la página no aparece «sin estilo»: los títulos son grandes y en negrita, los enlaces son azules y subrayados, las listas tienen viñetas y el `<body>` tiene un pequeño margen. Son los estilos de la **hoja de estilos del navegador** (también llamada *del agente de usuario*).

Cada navegador aplica valores ligeramente distintos. Nuestra hoja de estilos los sustituirá por los de la guía de estilo de FestWeb.

## 1.4. Cómo dibuja el navegador una página

El navegador no pinta directamente el texto de los archivos. Antes los analiza y construye una representación interna:

1. **Lee el HTML y construye el DOM** (*Document Object Model*): un árbol con todos los elementos de la página.
2. **Lee el CSS y construye el CSSOM**: un árbol con todas las reglas de estilo.
3. **Combina los dos en el árbol de representación** (*render tree*): solo los elementos que se van a ver, cada uno con sus estilos finales. Lo que está en `<head>` o tiene `display: none` no entra.
4. **Calcula la maquetación** (*layout*): el tamaño y la posición de cada caja.
5. **Pinta** textos, colores, fondos, bordes e imágenes.
6. **Compone** las capas y muestra el resultado.

```text
HTML → DOM ─┐
            ├→ árbol de representación → maquetación → pintado → composición
CSS → CSSOM ┘
```

Por ejemplo, el DOM de nuestra tarjeta sería:

```text
article.tarjeta-evento
├── h2.tarjeta-evento__titulo  →  "Festival Mediterráneo"
├── p.tarjeta-evento__datos    →  "14 de julio · Valencia"
└── a.tarjeta-evento__enlace   →  "Ver evento"
```

Este árbol es importante: los selectores CSS (apartado 3) son, precisamente, formas de localizar elementos dentro de él.

## 1.5. Anatomía de una regla CSS

Una hoja de estilos es una lista de **reglas**. Cada regla tiene dos partes:

```css
.tarjeta-evento {               /* selector */
  color: #213fc2;               /* declaración */
  background-color: #ffffff;    /* declaración */
}
```

- El **selector** (`.tarjeta-evento`) indica **a qué elementos** se aplica la regla. Aquí, a todos los que tienen la clase `tarjeta-evento`.
- El **bloque de declaraciones**, entre llaves, indica **qué estilos** se aplican.

Cada **declaración** está formada por una **propiedad** y un **valor**, separados por dos puntos y terminados en punto y coma:

```text
color: #213fc2;
  │       │
  │       └── valor: cómo queremos que sea
  └── propiedad: qué característica cambiamos
```

Una misma propiedad admite valores escritos de distintas formas. Estas tres declaraciones dan el mismo resultado:

```css
color: #213fc2;
color: rgb(33 63 194);
color: hsl(229 71% 45%);
```

Para que el código sea fácil de leer:

- Escribe **una declaración por línea**, con sangría.
- Pon punto y coma **también en la última declaración**: así no se te olvidará al añadir otra.

## 1.6. Comentarios

Los comentarios sirven para documentar la hoja de estilos. En CSS se escriben entre `/*` y `*/` y pueden ocupar varias líneas:

```css
/* Tarjeta que se usa en la portada y en el catálogo */
.tarjeta-evento {
  padding: 1.5rem;
}
```

!!! warning "CSS no admite comentarios con `//`"

    `// comentario` es válido en JavaScript, pero en CSS provoca un error y el navegador puede ignorar la regla siguiente.

Un buen comentario explica **por qué**, no repite **qué**:

```css
/* Mal: repite lo que ya dice el código */
color: #213fc2; /* color azul oscuro */

/* Bien: explica la decisión */
/* El azul oscuro es el único color de la paleta con contraste suficiente para texto */
color: #213fc2;
```

También son útiles para desactivar una línea temporalmente mientras buscas un error:

```css
.tarjeta-evento {
  padding: 1.5rem;
  /* box-shadow: 0 0.5rem 1rem rgb(33 63 194 / 20%); */
}
```
