---
title: Bootstrap
---

# 6. Bootstrap

!!! abstract "Sesión 4 · Frameworks y preprocesadores"

    **Apartados:** 6. Bootstrap · 7. Sass

    **Al terminar la sesión serás capaz de:**

    - Explicar qué aporta un framework CSS y cuándo conviene usarlo.
    - Incorporar Bootstrap a una página y entender por qué nuestros estilos se imponen a los suyos.
    - Construir una cuadrícula responsive con contenedores, filas, columnas y clases con prefijo de punto de ruptura.
    - Usar utilidades y componentes de Bootstrap y personalizarlos con la identidad de FestWeb.
    - Explicar qué es un preprocesador y por qué el navegador necesita el CSS compilado.
    - Organizar estilos con variables, anidamiento, parciales, módulos y mixins de Sass, y compilarlos.

    **Tiempo orientativo:** 2 h 30 min de lectura y práctica guiada, más la actividad A03.03.

En las sesiones anteriores hemos escrito cada regla responsive a mano. Funciona, pero en un proyecto grande se repite mucho trabajo: todas las webs necesitan una cuadrícula, unos botones, unos espaciados… Los **frameworks CSS** ofrecen todo eso ya hecho.

Bootstrap es un **framework CSS** que proporciona estilos, componentes y utilidades preparadas para crear interfaces web responsive.

En lugar de escribir todas las reglas desde cero, podemos aplicar clases ya definidas:

```html
<a class="btn btn-solid theme-primary" href="#">
    Ver evento
</a>
```

Bootstrap no sustituye a CSS. Para utilizarlo correctamente debemos comprender:

- El modelo de caja.
- Flexbox y Grid.
- El diseño mobile first.
- Los breakpoints.
- La cascada, las capas y la especificidad.

!!! info "Versión utilizada: Bootstrap 6"
    En este módulo trabajamos con **Bootstrap 6** (versión `6.0.0-alpha.2`). Es una versión nueva y todavía en fase *alpha*: algunas clases pueden cambiar antes de la versión definitiva.

    Gran parte de los tutoriales y ejemplos de Internet usan **Bootstrap 5**, que tiene otra sintaxis. Si copias un ejemplo, comprueba la versión. El apartado [6.10](#610-cambios-respecto-a-bootstrap-5) resume las diferencias.

## 6.1. ¿Qué aporta un framework CSS?

Un framework CSS ofrece una base común para desarrollar interfaces.

| Recurso { .table-full-container .table-cl-secundario .table-bg-principal } | Función { .table-cl-secundario .table-bg-principal } |
|---|---|
| Sistema de cuadrícula | Organiza el contenido en filas y columnas responsive. |
| Utilidades | Aplican rápidamente espaciado, alineación, colores o tamaños. |
| Componentes | Proporcionan botones, tarjetas, menús, alertas o formularios. |
| Breakpoints | Permiten modificar la distribución según la anchura. |
| JavaScript | Añade comportamiento a menús, modales o desplegables. |

Su principal ventaja es acelerar el desarrollo y mantener una apariencia coherente.

Sin embargo, tiene costes:

- **Peso**: la hoja de Bootstrap completa es mucho mayor que la de FestWeb, aunque usemos una pequeña parte.
- **Aspecto genérico**: sin personalizar, todas las webs hechas con Bootstrap se parecen.
- **Dependencia**: hay que aprender sus clases y seguir sus cambios de versión, como veremos en el apartado 6.10.

Por eso Bootstrap **no sustituye** a lo que hemos aprendido: la cuadrícula de Bootstrap es Flexbox, sus clases responsive son *media queries* mobile first y sus colores son propiedades personalizadas. Quien entiende CSS entiende Bootstrap; al revés, no.

## 6.2. Incorporación de Bootstrap

Para utilizar Bootstrap mediante CDN, añade su hoja de estilos dentro de `<head>`:

```html
<link
    href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ"
    crossorigin="anonymous"
>
```

Nuestra hoja de estilos se carga después:

```html
<link rel="stylesheet" href="assets/css/estilos.css">
```

El orden será:

```html
<link href="bootstrap.min.css" rel="stylesheet">
<link href="assets/css/estilos.css" rel="stylesheet">
```

Los componentes interactivos necesitan también JavaScript. En Bootstrap 6 el archivo es un **módulo de JavaScript**, así que la etiqueta lleva `type="module"`. Se añade antes de cerrar `</body>`:

```html
<script
    type="module"
    src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+"
    crossorigin="anonymous"
></script>
```

El archivo `bootstrap.bundle.min.js` incluye los elementos necesarios para componentes como:

- Menús desplegables.
- Barras de navegación plegables.
- Ventanas modales.
- Acordeones.
- Carruseles.

### Capas CSS: por qué ganan nuestras reglas

Bootstrap 6 declara todos sus estilos dentro de **capas CSS** (`@layer`): `reboot`, `layout`, `components`, `utilities`…

```css
@layer components {
    .card { /* … */ }
}
```

Los estilos que **no** están en ninguna capa, como los de nuestro `assets/css/estilos.css`, tienen prioridad sobre cualquier capa. Por eso nuestras personalizaciones se imponen a Bootstrap sin necesidad de aumentar la especificidad ni de usar `!important`.

Aun así, seguimos cargando nuestra hoja después de Bootstrap: es la convención habitual y deja claro qué hoja personaliza a cuál.

!!! salto-pagina-pdf ""

## 6.3. Contenedores

Bootstrap utiliza contenedores para limitar y centrar el contenido.

```html
<div class="container">
    <h1>FestWeb</h1>
</div>
```

Las clases principales son:

| Clase { .table-full-container .table-cl-secundario .table-bg-principal } | Comportamiento { .table-cl-secundario .table-bg-principal } |
|---|---|
| `.container` | Cambia su anchura máxima según el breakpoint. |
| `.container-fluid` | Ocupa siempre el 100 % de la anchura. |
| `.md:container` | Es fluido hasta alcanzar el breakpoint `md`. |

En FestWeb podemos utilizar:

```html
<main class="container py-7">
    <!-- Contenido principal -->
</main>
```

La utilidad `py-7` añade `1.5rem` de relleno vertical (arriba y abajo).

!!! salto-pagina-pdf ""

## 6.4. Sistema de cuadrícula

La cuadrícula de Bootstrap se basa en:

1. Un contenedor.
2. Una fila `.row`.
3. Una o varias columnas `.col`.

```html
<div class="container">
    <div class="row">
        <div class="col">Evento 1</div>
        <div class="col">Evento 2</div>
        <div class="col">Evento 3</div>
    </div>
</div>
```

Bootstrap divide cada fila en **12 columnas virtuales**.

```html
<div class="row">
    <div class="col-8">Contenido principal</div>
    <div class="col-4">Contenido lateral</div>
</div>
```

En este caso:

- El contenido principal ocupa 8 de 12 columnas.
- El contenido lateral ocupa 4 de 12 columnas.

En Bootstrap 6, la fila es un contenedor Flexbox que separa sus columnas con la propiedad `gap`. Las columnas ya no tienen relleno lateral.

!!! salto-pagina-pdf ""

## 6.5. Cuadrícula responsive

Las clases de la cuadrícula siguen una estrategia mobile first. En Bootstrap 6, el breakpoint se escribe **delante de la clase, seguido de dos puntos**:

```html
<div class="col-12 md:col-6 lg:col-4">
    <!-- Tarjeta -->
</div>
```

Este elemento ocupará:

- 12 columnas en móvil: una tarjeta por fila.
- 6 columnas desde `md`: dos tarjetas por fila.
- 4 columnas desde `lg`: tres tarjetas por fila.

Una clase con prefijo se aplica **desde** esa anchura hacia arriba. Los breakpoints de Bootstrap 6 son:

| Prefijo { .table-full-container .table-cl-secundario .table-bg-principal } | Anchura mínima { .table-cl-secundario .table-bg-principal } |
|---|---:|
| Sin prefijo | Desde `0px` |
| `sm:` | `576px` |
| `md:` | `768px` |
| `lg:` | `1024px` |
| `xl:` | `1280px` |
| `2xl:` | `1536px` |

También podemos controlar directamente el número de elementos por fila:

```html
<div class="row row-cols-1 md:row-cols-2 lg:row-cols-3 g-7">
    <div class="col">Evento 1</div>
    <div class="col">Evento 2</div>
    <div class="col">Evento 3</div>
</div>
```

Las clases utilizadas indican:

- `row-cols-1`: una columna en móvil.
- `md:row-cols-2`: dos columnas desde `md`.
- `lg:row-cols-3`: tres columnas desde `lg`.
- `g-7`: separación de `1.5rem` entre filas y columnas.

!!! salto-pagina-pdf ""

## 6.6. Utilidades

Las utilidades son clases pequeñas que aplican una única función.

### Espaciado

```html
<section class="mt-7 mb-12 p-5">
```

- `m`: margen.
- `p`: relleno.
- `t`, `b`, `s`, `e`, `x`, `y`: arriba, abajo, inicio, final, horizontal y vertical.
- `0` a `12`: nivel de espaciado.

La escala de Bootstrap 6 tiene 13 niveles:

| Nivel { .table-full-container .table-cl-secundario .table-bg-principal } | Valor { .table-cl-secundario .table-bg-principal } | En píxeles { .table-cl-secundario .table-bg-principal } | Ejemplo en FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| `0` | 0 | 0 | — |
| `1` | 0.25rem | 4 px | — |
| `2` | 0.375rem | 6 px | — |
| `3` | 0.5rem | 8 px | `gap-3` entre enlaces y botones |
| `4` | 0.75rem | 12 px | — |
| **`5`** | **1rem** | **16 px** | `gap-5 py-5` en la cabecera, `mb-5` |
| `6` | 1.25rem | 20 px | — |
| `7` | 1.5rem | 24 px | `g-7` entre tarjetas, `mb-7` |
| `8` | 1.75rem | 28 px | — |
| `9` | 2rem | 32 px | — |
| `10` | 2.25rem | 36 px | — |
| `11` | 2.5rem | 40 px | — |
| `12` | 3rem | 48 px | `py-12` en la presentación |

Por ejemplo:

```html
<h2 class="mb-7">Próximos eventos</h2>
```

`gap-*` y `g-*` utilizan la misma escala. El valor `auto` también existe: `mt-auto`, `ms-auto`…

### Flexbox

```html
<div class="d-flex flex-column md:flex-row gap-5">
```

Este elemento:

- Utiliza Flexbox.
- Se organiza verticalmente en móvil.
- Cambia a una fila desde `md`.
- Mantiene una separación de `1rem` mediante `gap-5`.

### Alineación

```html
<div class="d-flex justify-content-between align-items-center">
```

### Tamaños y texto

```html
<a class="btn btn-solid theme-primary w-100 text-center" href="#">
    Ver evento
</a>
```

Los tamaños de texto usan una escala de tallas: `text-xs`, `text-sm`, `text-lg`, `text-xl`, `text-2xl`… hasta `text-6xl`. Las clases `text-*` fijan el tamaño y la altura de línea; las clases `fs-*` solo el tamaño.

```html
<h1 class="text-5xl fw-bold">Encuentra tu próximo plan</h1>
<p class="text-lg">Descubre propuestas cerca de ti.</p>
```

Las utilidades deben utilizarse con moderación. Una acumulación excesiva de clases puede dificultar la lectura del HTML.

## 6.7. Componentes

Bootstrap incorpora componentes visuales preparados.

### Botones

```html
<a class="btn btn-solid theme-primary" href="#">
    Ver evento
</a>

<button class="btn btn-outline theme-primary" type="button">
    Guardar
</button>
```

En Bootstrap 6 el botón combina dos clases:

- El **estilo**: `btn-solid` (relleno), `btn-outline` (con borde), `btn-subtle` o `btn-text`.
- El **color**, con una clase de tema: `theme-primary`, `theme-secondary`, `theme-success`, `theme-danger`…

Las clases de tema son las mismas para botones, insignias, alertas o tablas.

### Tarjetas

Una tarjeta de FestWeb puede construirse así:

```html
<article class="card h-100">
    <img
        src="imagenes/evento-musica.webp"
        class="card-img-top"
        alt="Escenario del Festival Mediterráneo"
        width="800"
        height="450"
    >

    <div class="card-body d-flex flex-column">
        <p class="badge theme-primary align-self-start">
            Música
        </p>

        <h2 class="h5">
            Festival Mediterráneo
        </h2>

        <p>
            14 de julio · Valencia
        </p>

        <p>
            Una jornada de música en directo junto al mar.
        </p>

        <div class="d-flex gap-3 mt-auto">
            <a class="btn btn-solid theme-primary" href="#">
                Ver evento
            </a>

            <button class="btn btn-outline theme-primary" type="button">
                Guardar
            </button>
        </div>
    </div>
</article>
```

En este ejemplo:

- `.card` crea la tarjeta.
- `.card-img-top` coloca la imagen.
- `.card-body` contiene la información.
- `.badge theme-primary` crea una insignia con el color principal.
- `.h-100` iguala la altura de las tarjetas.
- `.mt-auto` desplaza los botones hacia la parte inferior.

### Navegación

```html
<nav class="nav">
    <a class="nav-link" href="#">Inicio</a>
    <a class="nav-link" href="#">Eventos</a>
</nav>
```

En Bootstrap 6, cada `.nav-link` es un contenedor Flexbox: para alinear su contenido se usan las utilidades `justify-content-*`.

!!! salto-pagina-pdf ""

## 6.8. Personalización de FestWeb

No debemos editar directamente `bootstrap.min.css`.

Las personalizaciones se escribirán en nuestra hoja `estilos.css`, cargada después de Bootstrap.

```css
:root {
    --color-principal: #50c9e9;
    --color-secundario: #3b82e6;
    --color-fondo: #c6d8ff;
    --color-acento: #a3a313;
    --color-texto: #213fc2;
    --color-advertencia: #e8b718;
    --color-superficie: #ffffff;
}
```

Podemos crear una variante propia de botón redefiniendo las variables CSS del componente. Usamos los mismos colores que el botón principal de la UP02 (apartados 7.3 y 7.4), que cumplen las reglas de contraste de FestWeb:

```css
.btn-festweb {
    --bs-btn-color: var(--color-superficie);
    --bs-btn-bg: var(--color-texto);
    --bs-btn-border-color: var(--color-texto);
    --bs-btn-hover-color: var(--color-texto);
    --bs-btn-hover-bg: var(--color-fondo);
    --bs-btn-hover-border-color: var(--color-texto);
}

.btn-festweb:focus-visible {
    outline: 3px solid var(--color-texto);
    outline-offset: 3px;
}
```

!!! warning "Revisa el contraste de los colores de Bootstrap"

    Al personalizar, es fácil poner texto blanco sobre `--color-secundario` (3,8:1) o sobre `--color-principal` (1,9:1). Ninguno llega al 4,5:1 que necesita el texto. Sigue la regla de la UP02 (apartado 5.4): texto en `--color-texto` sobre blanco o `--color-fondo`, o blanco sobre `--color-texto`.

Y utilizarla en el HTML:

```html
<a class="btn btn-festweb" href="#">
    Ver evento
</a>
```

También podemos adaptar las imágenes de las tarjetas:

```css
.card-img-top {
    aspect-ratio: 16 / 10;
    object-fit: cover;
}
```

Bootstrap resuelve la estructura general, pero la guía de estilo de FestWeb debe seguir definiendo su identidad visual.

!!! salto-pagina-pdf ""

## 6.9. Bootstrap y CSS propio

Bootstrap resulta adecuado para:

- Crear rápidamente una cuadrícula responsive.
- Reutilizar componentes.
- Mantener separaciones coherentes.
- Desarrollar prototipos funcionales.
- Reducir la cantidad de CSS repetitivo.

El CSS propio sigue siendo necesario para:

- Aplicar la identidad visual.
- Crear componentes específicos.
- Ajustar comportamientos particulares.
- Evitar que la interfaz parezca genérica.
- Cumplir los requisitos concretos del proyecto.

## 6.10. Cambios respecto a Bootstrap 5

Muchos ejemplos que encontrarás en Internet están escritos para Bootstrap 5. Estas son las diferencias que afectan a lo que usamos en el módulo:

| Aspecto { .table-full-container .table-cl-secundario .table-bg-principal } | Bootstrap 5 { .table-cl-secundario .table-bg-principal } | Bootstrap 6 { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Clases responsive | `flex-md-row`, `col-lg-4`, `row-cols-md-2` | `md:flex-row`, `lg:col-4`, `md:row-cols-2` |
| Breakpoints | `lg` 992 px · `xl` 1200 px · `xxl` 1400 px | `lg` 1024 px · `xl` 1280 px · `2xl` 1536 px |
| Escala de espaciado | Niveles 0 a 5 (`3` = 1rem, `5` = 3rem) | Niveles 0 a 12 (`5` = 1rem, `12` = 3rem) |
| Separación de la cuadrícula | Relleno en las columnas y márgenes negativos en la fila | `gap` en la fila |
| Botones | `btn-primary`, `btn-outline-primary` | `btn-solid theme-primary`, `btn-outline theme-primary` |
| Insignias | `badge text-bg-primary` | `badge theme-primary` |
| Titulares y párrafo destacado | `display-1` … `display-6`, `lead` | `text-xs` … `text-6xl` |
| Prioridad de los estilos | Orden de carga y especificidad | Capas `@layer`: los estilos sin capa ganan |
| JavaScript | `<script src="…">` | `<script type="module" src="…">` |

La guía completa está en la documentación oficial: [Migración a Bootstrap 6](https://getbootstrap.com/docs/6.0/migration/).

!!! example "Práctica guiada · El listado de FestWeb con Bootstrap"

    1. En la carpeta de FestWeb, crea `bootstrap.html` con la estructura básica de un documento, el *viewport* y el enlace a Bootstrap 6 del apartado 6.2, seguido de `css/estilos.css`.
    2. Dentro de `<main class="container py-7">`, escribe un `<h2 class="mb-7">Próximos eventos</h2>` y esta fila:

        ```html
        <div class="row row-cols-1 md:row-cols-2 lg:row-cols-3 g-7">
            <div class="col"><article class="card h-100">…</article></div>
            <div class="col"><article class="card h-100">…</article></div>
            <div class="col"><article class="card h-100">…</article></div>
        </div>
        ```

    3. Rellena las tres tarjetas con el ejemplo del apartado 6.7 (cambia los textos: un evento de música, uno de deporte y uno de cultura). Pon una descripción más larga en una de ellas.
    4. Abre la página en el modo dispositivo. Antes de comprobarlo, anota cuántas tarjetas por fila esperas a `390`, `800`, `1000` y `1200` píxeles. Después, compruébalo.
    5. Inspecciona la fila: verás que es un contenedor **flex** con `gap`. Busca en el panel **Estilos** la *media query* que aplica `lg:row-cols-3`.
    6. Quita `h-100` de una tarjeta. ¿Qué cambia? Vuelve a ponerla.
    7. Añade a `estilos.css` la regla `.btn-festweb` del apartado 6.8 y cambia los botones **Ver evento** a `btn btn-festweb`. Comprueba el `:hover` y el foco con `Tab`.
    8. En el panel **Estilos**, observa que las reglas de Bootstrap aparecen dentro de `@layer` y las tuyas no. ¿Has necesitado `!important` para imponer tus colores?

!!! salto-pagina-pdf ""
