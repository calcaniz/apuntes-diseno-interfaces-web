---
title: Sass y organización de estilos
---

# 7. Sass y organización de estilos

La hoja de FestWeb ya tiene cientos de líneas. Los mismos colores, los mismos puntos de ruptura y los mismos grupos de declaraciones aparecen una y otra vez. Para ordenar una hoja así, existen los **preprocesadores**.

Un **preprocesador CSS** es un programa que lee un lenguaje **parecido a CSS, pero con más herramientas**, y lo traduce a CSS estándar, que es lo único que entiende el navegador. Los más conocidos son **Sass**, Less y Stylus. Sass es el más usado, y es el que emplea el propio Bootstrap para generar su hoja.

Sass incorpora herramientas para organizar, reutilizar y generar estilos.

Permite utilizar:

- Variables.
- Anidamiento.
- Archivos parciales.
- Módulos.
- Mixins.
- Funciones.
- Operaciones y estructuras de control.

El navegador no interpreta directamente los archivos Sass. Primero deben compilarse para generar un archivo CSS estándar.

```text
Archivos SCSS → Compilador Sass → Archivo CSS → Navegador
```

!!! info "¿Sigue haciendo falta Sass?"

    CSS ha incorporado algunas ideas que nacieron en Sass: las **propiedades personalizadas** (`--color-texto`) y, en los navegadores actuales, el **anidamiento**. Aun así, Sass sigue aportando cosas que CSS no tiene: dividir los estilos en **módulos** que se unen en un único archivo, **mixins** y **funciones** propias, y variables que se pueden usar en las condiciones de las *media queries*. Además, muchos proyectos y frameworks, como Bootstrap, lo siguen usando para generar sus hojas.

## 7.1. Sass y SCSS

Sass dispone de dos sintaxis:

| Sintaxis { .table-full-container .table-cl-secundario .table-bg-principal } | Extensión { .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|
| SCSS | `.scss` | Utiliza llaves y punto y coma, como CSS. |
| Sass | `.sass` | Utiliza sangrado y omite llaves y punto y coma. |

En esta unidad utilizaremos **SCSS**, porque cualquier código CSS válido también es código SCSS válido.

```scss
.tarjeta-evento {
    padding: 1.5rem;
    border-radius: 0.75rem;
}
```

!!! salto-pagina-pdf ""

## 7.2. Instalación y compilación

Crea o abre el proyecto desde una terminal e instala Sass:

```bash
npm install --save-dev sass
```

Organiza el proyecto de esta forma:

```text
festweb-diw/
├── index.html
├── package.json
├── node_modules/         ← Sass instalado con npm (no se guarda en Git)
├── scss/
│   └── estilos.scss      ← lo que editamos
└── assets/
    ├── css/
    │   └── estilos.css   ← lo que genera Sass y carga el navegador
    └── img/
```

Para compilar el archivo:

```bash
npx sass scss/estilos.scss assets/css/estilos.css
```

Para recompilar automáticamente cada vez que guardemos un cambio:

```bash
npx sass scss/estilos.scss assets/css/estilos.css --watch
```

El HTML debe continuar enlazando el archivo CSS generado:

```html
<link rel="stylesheet" href="assets/css/estilos.css">
```

No debemos enlazar directamente el archivo `.scss`, ya que el navegador no lo interpreta.

## 7.3. Variables Sass

Las variables Sass comienzan con el símbolo `$`.

```scss
$color-principal: #50c9e9;
$color-secundario: #3b82e6;
$color-fondo: #c6d8ff;
$color-texto: #213fc2;
$color-superficie: #ffffff;

$espacio-md: 1rem;
$espacio-lg: 1.5rem;
$radio-md: 0.75rem;
```

Después podemos reutilizarlas:

```scss
.tarjeta-evento {
    padding: $espacio-lg;
    color: $color-texto;
    background-color: $color-superficie;
    border: 2px solid $color-principal;
    border-radius: $radio-md;
}
```

El CSS compilado contiene los valores resultantes:

```css
.tarjeta-evento {
    padding: 1.5rem;
    color: #213fc2;
    background-color: #ffffff;
    border: 2px solid #50c9e9;
    border-radius: 0.75rem;
}
```

### Variables Sass y propiedades personalizadas

No son exactamente lo mismo:

| Variable Sass { .table-full-container .table-cl-secundario .table-bg-principal } | Propiedad personalizada CSS { .table-cl-secundario .table-bg-principal } |
|---|---|
| Comienza con `$`. | Comienza con `--`. |
| Se resuelve durante la compilación. | Se conserva en el CSS. |
| No puede modificarse desde el navegador. | Puede cambiar durante la ejecución. |
| Ayuda a generar y organizar CSS. | Participa en la cascada y la herencia. |

Ambas pueden combinarse:

```scss
$color-principal: #50c9e9;
$color-texto: #213fc2;

:root {
    --color-principal: #{$color-principal};
    --color-texto: #{$color-texto};
}
```

El resultado será:

```css
:root {
    --color-principal: #50c9e9;
    --color-texto: #213fc2;
}
```

La construcción `#{}` se denomina **interpolación**.

## 7.4. Anidamiento

SCSS permite escribir selectores relacionados dentro de un mismo bloque.

```scss
.navegacion {
    display: flex;
    gap: 1rem;

    a {
        color: $color-texto;
        text-decoration: none;
    }
}
```

Sass genera:

```css
.navegacion {
    display: flex;
    gap: 1rem;
}

.navegacion a {
    color: #213fc2;
    text-decoration: none;
}
```

El símbolo `&` representa el selector actual.

```scss
.boton {
    padding: 0.75rem 1.25rem;

    &:hover {
        transform: translateY(-2px);
    }

    &:focus-visible {
        outline: 3px solid $color-texto;
    }

    &--principal {
        color: $color-superficie;
        background-color: $color-texto;
    }
}
```

El resultado incluye:

```css
.boton:hover {
    transform: translateY(-2px);
}

.boton:focus-visible {
    outline: 3px solid #213fc2;
}

.boton--principal {
    color: #ffffff;
    background-color: #213fc2;
}
```

El anidamiento debe utilizarse con moderación. Si se anidan demasiados niveles se generan selectores largos y difíciles de mantener.

```scss
/* Debe evitarse */

.cabecera {
    .navegacion {
        div {
            ul {
                li {
                    a {
                        /* Demasiados niveles */
                    }
                }
            }
        }
    }
}
```

## 7.5. Archivos parciales y módulos

Cuando una hoja de estilos crece, podemos dividirla en archivos parciales.

Los archivos parciales comienzan con `_`:

```text
scss/
├── _variables.scss
├── _mixins.scss
├── _componentes.scss
└── estilos.scss
```

El guion bajo indica que el archivo forma parte de otro fichero y no debe compilarse por separado.

### Archivo de variables

```scss
// _variables.scss

$color-principal: #50c9e9;
$color-secundario: #3b82e6;
$color-fondo: #c6d8ff;
$color-texto: #213fc2;
$color-superficie: #ffffff;

$espacio-md: 1rem;
$espacio-lg: 1.5rem;
$radio-md: 0.75rem;

$breakpoint-md: 48rem;
$breakpoint-lg: 64rem;
```

### Utilización con `@use`

```scss
// _componentes.scss

@use "variables" as v;

.tarjeta-evento {
    padding: v.$espacio-lg;
    color: v.$color-texto;
    background-color: v.$color-superficie;
    border: 2px solid v.$color-principal;
    border-radius: v.$radio-md;
}
```

El archivo principal cargará los módulos:

```scss
// estilos.scss

@use "variables";
@use "mixins";
@use "componentes";
```

Para acceder a una variable se utiliza el espacio de nombres del módulo:

```scss
v.$color-principal
```

No se escribe la extensión `.scss` ni el guion bajo del archivo parcial.

!!! warning "Importante"

    No utilizaremos `@import` para cargar archivos Sass. El sistema actual se basa en `@use` y `@forward`.

!!! salto-pagina-pdf ""

## 7.6. Mixins

Un **mixin** almacena un conjunto de declaraciones reutilizables.

Se define con `@mixin` y se aplica con `@include`.

```scss
@mixin superficie {
    background-color: $color-superficie;
    border: 2px solid $color-principal;
    border-radius: $radio-md;
    box-shadow: 0 4px 12px rgb(33 63 194 / 15%);
}
```

Podemos reutilizarlo en diferentes componentes:

```scss
.tarjeta-evento {
    @include superficie;
}

.aviso {
    @include superficie;
}
```

### Mixins con parámetros

Los mixins también pueden recibir valores.

```scss
@mixin boton($fondo, $texto) {
    padding: 0.75rem 1.25rem;
    color: $texto;
    background-color: $fondo;
    border: 2px solid $fondo;
    border-radius: 0.5rem;
}
```

Después podemos generar distintas variantes:

```scss
.boton--principal {
    @include boton($color-texto, $color-superficie);
}

.boton--secundario {
    @include boton($color-superficie, $color-texto);
}
```

!!! salto-pagina-pdf ""

## 7.7. Mixin para media queries

Podemos encapsular los breakpoints de FestWeb en un mixin.

```scss
// _mixins.scss

@mixin desde($anchura) {
    @media (min-width: $anchura) {
        @content;
    }
}
```

El bloque `@content` representa las reglas incluidas al utilizar el mixin.

```scss
@use "variables" as v;
@use "mixins" as m;

.listado-eventos {
    display: grid;
    grid-template-columns: 1fr;
    gap: v.$espacio-lg;

    @include m.desde(v.$breakpoint-md) {
        grid-template-columns: repeat(2, 1fr);
    }

    @include m.desde(v.$breakpoint-lg) {
        grid-template-columns: repeat(3, 1fr);
    }
}
```

Sass generará las media queries correspondientes en el archivo CSS.

## 7.8. Funciones

Una función Sass recibe valores y devuelve un resultado.

```scss
@use "sass:math";

@function convertir-rem($pixeles) {
    @return math.div($pixeles, 16) * 1rem;
}
```

Podemos utilizarla en cualquier propiedad:

```scss
.tarjeta-evento {
    padding: convertir-rem(24);
    border-radius: convertir-rem(12);
}
```

El CSS generado será:

```css
.tarjeta-evento {
    padding: 1.5rem;
    border-radius: 0.75rem;
}
```

La diferencia principal es:

- Un **mixin** genera un conjunto de declaraciones.
- Una **función** devuelve un valor.

## 7.9. Compilación para desarrollo y producción

Durante el desarrollo utilizaremos:

```bash
npx sass scss/estilos.scss assets/css/estilos.css --watch
```

Para generar una versión comprimida:

```bash
npx sass scss/estilos.scss assets/css/estilos.min.css \
    --style=compressed \
    --no-source-map
```

La versión comprimida reduce el tamaño del archivo, pero resulta más difícil de leer.

No debemos modificar manualmente el CSS generado, porque los cambios desaparecerán en la siguiente compilación.

El flujo correcto es:

```text
Modificar SCSS → Compilar → Generar CSS → Comprobar en el navegador
```

## 7.10. Sass y Bootstrap

Bootstrap puede utilizarse junto con una hoja Sass propia.

El orden será:

```html
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css"
>

<link rel="stylesheet" href="assets/css/estilos.css">
```

Nuestro archivo `estilos.css` será generado a partir de:

```text
scss/estilos.scss
```

De esta forma podemos:

- Utilizar la cuadrícula y los componentes de Bootstrap.
- Mantener la identidad visual de FestWeb.
- Organizar nuestros estilos mediante módulos.
- Crear mixins y funciones propias.
- Evitar modificar los archivos de Bootstrap.

!!! example "Práctica guiada · Tu primera hoja Sass"

    Necesitas [Node.js](https://nodejs.org/) instalado. Compruébalo escribiendo `node -v` en una terminal.

    1. Abre la carpeta de FestWeb en Visual Studio Code y abre una terminal (**Terminal › Nuevo terminal**).
    2. Si no hay un archivo `package.json`, ejecuta `npm init -y`. Después, instala Sass con `npm install --save-dev sass`.
    3. Crea la carpeta `scss` con `_variables.scss` (apartado 7.5) y `_mixins.scss` (con el mixin `desde` del apartado 7.7).
    4. Crea `scss/prueba.scss` con este contenido:

        ```scss
        @use "variables" as v;
        @use "mixins" as m;

        .listado-eventos {
            display: grid;
            gap: v.$espacio-lg;

            @include m.desde(v.$breakpoint-md) {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        ```

    5. Compílalo con `npx sass scss/prueba.scss css/prueba.css` y abre `css/prueba.css`. ¿Dónde ha quedado la *media query*? ¿Aparecen las variables con `$`?
    6. Lanza la compilación en modo observación añadiendo `--watch`. Cambia `$espacio-lg` a `2rem` en `_variables.scss`, guarda y vuelve a mirar `css/prueba.css`.
    7. Provoca un error: borra un punto y coma o escribe mal el nombre de una variable. Lee el mensaje de la terminal: indica el **archivo**, la **línea** y la **causa**.
    8. Corrige el error, detén la compilación con `Ctrl` + `C` y borra `prueba.scss` y `prueba.css`: en la actividad A03.03 construiremos la hoja completa.

---

## Resumen de la sesión 4

- Un **framework CSS** como Bootstrap ofrece una cuadrícula, utilidades y componentes ya hechos. Acelera el desarrollo, pero añade peso y, sin personalizar, un aspecto genérico.
- La cuadrícula de Bootstrap se basa en `.container`, `.row` y `.col`, con 12 columnas virtuales. En Bootstrap 6 los prefijos de punto de ruptura van delante (`md:col-6`) y se aplican **desde** esa anchura: es mobile first.
- Bootstrap 6 declara sus estilos en **capas** (`@layer`); nuestros estilos, sin capa, se imponen sin `!important`. Nunca se edita `bootstrap.min.css`.
- Los componentes de Bootstrap se personalizan redefiniendo sus variables (`--bs-btn-bg`…) con los colores de FestWeb, respetando el contraste.
- Un **preprocesador** como Sass traduce un lenguaje ampliado a CSS estándar. El navegador solo lee el CSS **compilado**, que no se edita a mano.
- Sass aporta **variables** (`$`), **anidamiento** (`&`), **parciales** (`_archivo.scss`) unidos con `@use`, **mixins** (`@mixin` / `@include`) que generan declaraciones y **funciones** que devuelven valores.
- Se compila con `npx sass entrada.scss salida.css`; con `--watch` se recompila al guardar y con `--style=compressed` se genera la versión de producción.

## Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Cuántas tarjetas por fila muestra `row-cols-1 md:row-cols-2 lg:row-cols-3` a 390, 800, 1000 y 1200 px?"

    A 390 px, una. A 800 px se aplica `md` (desde 768 px): dos. A 1000 px todavía no se llega a `lg` (1024 px): dos. A 1200 px, tres (apartado 6.5).

??? question "2. Un compañero copia de Internet la clase `row-cols-md-2` y no funciona. ¿Por qué? ¿Cómo debe escribirla?"

    Porque es la sintaxis de Bootstrap 5. En Bootstrap 6, el punto de ruptura va delante, seguido de dos puntos: `md:row-cols-2` (apartado 6.10).

??? question "3. ¿Por qué nuestras reglas de `estilos.css` se imponen a las de Bootstrap 6 sin necesidad de `!important`?"

    Porque Bootstrap 6 declara sus estilos dentro de capas (`@layer`), y los estilos que no están en ninguna capa tienen prioridad sobre cualquier capa, sea cual sea su especificidad (apartado 6.2).

??? question "4. ¿Para qué sirve `h-100` en las tarjetas de un listado?"

    Hace que cada tarjeta ocupe toda la altura de su columna, así que todas las tarjetas de una fila miden lo mismo aunque tengan textos de longitudes distintas (apartado 6.7).

??? question "5. Alguien propone personalizar Bootstrap editando directamente `bootstrap.min.css`. ¿Qué le dirías?"

    Que no lo haga: los cambios se perderían al actualizar Bootstrap y no se sabría qué se ha modificado. Las personalizaciones van en nuestra hoja, cargada después, redefiniendo las variables de los componentes (apartado 6.8).

??? question "6. ¿Qué diferencia hay entre `$color-texto` y `--color-texto`?"

    `$color-texto` es una variable de Sass: se sustituye por su valor al compilar y no existe en el CSS final. `--color-texto` es una propiedad personalizada de CSS: llega al navegador, participa en la cascada y se puede cambiar mientras la página está abierta (apartado 7.3).

??? question "7. ¿Qué significa `@use "variables" as v;` y por qué después se escribe `v.$espacio-md`?"

    Carga el parcial `_variables.scss` como un módulo con el espacio de nombres `v`. Las variables de ese módulo se usan con el prefijo `v.`, de modo que queda claro de dónde viene cada una (apartado 7.5).

??? question "8. ¿Qué diferencia hay entre un mixin y una función de Sass?"

    Un mixin genera un **conjunto de declaraciones** y se aplica con `@include`. Una función devuelve **un valor** que se usa dentro de una declaración (apartados 7.6 y 7.8).

??? question "9. ¿Qué archivo se enlaza desde el HTML: `scss/estilos.scss` o `assets/css/estilos.css`? ¿Por qué no se edita el otro?"

    Se enlaza `assets/css/estilos.css`, porque el navegador no entiende SCSS. Ese archivo no se edita a mano, porque Sass lo vuelve a generar en cada compilación y los cambios se perderían: se edita el `.scss` (apartados 7.2 y 7.9).

!!! salto-pagina-pdf ""
