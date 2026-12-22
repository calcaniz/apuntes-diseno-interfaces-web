---
title: A03.03. FestWeb con Bootstrap y Sass
---

# A03.03. FestWeb con Bootstrap y Sass

**Duración:** 55 minutos  
**Modalidad:** Trabajo individual guiado, en sesión síncrona  
**Apartados relacionados:** 6 y 7  
**Criterios trabajados:** CE02-i y CE02-j  
**Entrega:** Informe PDF del laboratorio y captura del historial del repositorio, en Aules

## 1. Objetivo

En esta actividad utilizaremos Bootstrap para reconstruir la distribución responsive de FestWeb y Sass para organizar sus personalizaciones visuales.

Al finalizar deberemos haber utilizado:

- El sistema de cuadrícula de Bootstrap.
- Clases responsive.
- Utilidades de espaciado y Flexbox.
- Componentes de tarjeta y botón.
- Variables Sass.
- Archivos parciales.
- El sistema de módulos con `@use`.
- Un mixin reutilizable.
- La compilación de SCSS a CSS.

## 2. Punto de partida

Continúa en tu repositorio `festweb-diw`, con lo que integraste en `develop` en la A03.02. Pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a03-03-bootstrap-sass`.

No hace falta copiar el proyecto para conservar la versión anterior: está guardada en `develop`, y SourceTree te la muestra cuando quieras.

A partir de esta actividad, FestWeb se construye **sobre Bootstrap** y sus estilos propios se escriben **en Sass**. Así seguirá hasta el final del curso:

- `scss/` contiene los estilos propios de FestWeb, en parciales. Es lo que editas.
- `assets/css/estilos.css` lo genera Sass. No se modifica a mano, pero **se guarda en el repositorio**: es la hoja que carga el navegador.
- `node_modules/` contiene Sass, instalado con npm. **No se guarda**: ya está en `.gitignore`, y se recupera con `npm install`.

Antes de tocar `index.html`, haz estos cambios en la carpeta `assets/css`:

1. Renombra `estilos.css`, la hoja de la UP02, a `componentes.css`, y cambia el enlace de `componentes.html` para que la cargue. El catálogo de componentes conserva así su aspecto.
2. Borra `maquetacion.css` y `conflictos.css`: a partir de ahora la distribución la resuelve Bootstrap. Git conserva su historia en las versiones anteriores.

La estructura final será:

```text
festweb-diw/
├── .gitignore
├── index.html
├── componentes.html
├── package.json
├── package-lock.json
├── node_modules/          ← no se guarda en Git
├── scss/
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _componentes.scss
│   └── estilos.scss
└── assets/
    ├── css/
    │   ├── componentes.css  ← la hoja de la UP02, para componentes.html
    │   └── estilos.css      ← generada por Sass
    └── img/
        └── eventos/
```

## 3. Organización de la sesión

| Fase { .table-full-container .table-cl-secundario .table-bg-principal } | Trabajo previsto { .table-cl-secundario .table-bg-principal } | Tiempo { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|
| 1 | Incorporación de Bootstrap | 5 min |
| 2 | Adaptación de la cabecera y presentación | 10 min |
| 3 | Cuadrícula y tarjetas | 15 min |
| 4 | Organización de Sass | 15 min |
| 5 | Compilación y comprobaciones | 10 min |

## 4. Laboratorio de Bootstrap y Sass

Antes o a la vez que trabajas en tu proyecto, practica en el laboratorio. Tiene FestWeb con Bootstrap cargado y un compilador de **Sass real**: lo que escribas se aplica en la vista previa y se comprueba **midiendo la página** a distintas anchuras.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up03/laboratorio-bootstrap-sass.html){ .md-button target="_blank" }

<iframe src="../../assets/up03/laboratorio-bootstrap-sass.html"
        title="Laboratorio de Bootstrap y Sass"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Cabecera y presentación | Completar las clases de Bootstrap de la cabecera, la navegación y la presentación. |
| 2. Caza el breakpoint 🎯 | Encontrar con el deslizador la anchura exacta en la que cambia la interfaz. Cuanto más cerca, más puntos. |
| 3. Cuadrícula y tarjetas | Convertir el listado en una fila responsive y adaptar las tarjetas. |
| 4. Taller Sass | Escribir los parciales y el archivo principal. Se compila al escribir, como con `--watch`. |
| 5. Comprobaciones finales | Las comprobaciones del apartado 16 sobre tu código y la puesta en común. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. Las clases se comprueban por su **efecto**: no importa el orden en que las escribas.
3. En el taller Sass, despliega **css/estilos.css** para ver el CSS generado. Si hay un error, verás el mensaje real de Sass.
4. Tras dos intentos fallidos podrás pedir una pista.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A03.03_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

## 5. Incorporación de Bootstrap

Utilizaremos **Bootstrap 6** (`6.0.0-alpha.2`). Si consultas ejemplos en Internet, comprueba que no sean de Bootstrap 5: las clases responsive y la escala de espaciado han cambiado (apartado 6.10 de la teoría).

En el `<head>` de `index.html`, borra los enlaces a `maquetacion.css`, `estilos.css` y `conflictos.css`, y añade la hoja de estilos de Bootstrap:

```html
<link
    href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ"
    crossorigin="anonymous"
>

<link rel="stylesheet" href="assets/css/estilos.css">
```

Nuestra hoja se carga después de Bootstrap. Todavía no existe: la generará Sass en el apartado 15.

Añade también el archivo JavaScript antes de cerrar `</body>`. En Bootstrap 6 es un módulo, por eso lleva `type="module"`:

```html
<script
    type="module"
    src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+"
    crossorigin="anonymous"
></script>
```

En esta actividad no utilizaremos todavía componentes JavaScript, pero dejaremos preparado el proyecto para poder incorporar posteriormente menús plegables, modales o desplegables.

## 6. Adaptación de la cabecera

Modifica las clases del contenedor de la cabecera:

```html
<div
    class="
        container
        cabecera__contenido
        d-flex
        flex-column
        lg:flex-row
        align-items-stretch
        lg:align-items-center
        gap-5
        py-5
    "
>
```

El elemento se organizará:

- Verticalmente en móvil.
- Horizontalmente desde el breakpoint `lg` (1024 px).
- Con una separación de `1rem` (`gap-5`).
- Con un espaciado vertical de `1rem` (`py-5`).

Añade clases Bootstrap al logotipo:

```html
<a class="logotipo navbar-brand m-0" href="#">
    FestWeb
</a>
```

Adapta la navegación:

```html
<nav
    class="
        navegacion
        d-flex
        flex-column
        md:flex-row
        justify-content-center
        flex-grow-1
        gap-3
    "
    aria-label="Navegación principal"
>
```

Los enlaces pueden recibir las siguientes clases. En Bootstrap 6, `nav-link` es un contenedor Flexbox, así que su texto se centra con `justify-content-center`:

```html
<a class="nav-link justify-content-center" href="#">Inicio</a>
<a class="nav-link justify-content-center" href="#">Eventos</a>
<a class="nav-link justify-content-center" href="#">Categorías</a>
<a class="nav-link justify-content-center" href="#">Contacto</a>
```

El botón de acceso utilizará una variante propia que crearemos mediante Sass:

```html
<a class="btn btn-festweb" href="#">
    Acceder
</a>
```

## 7. Adaptación de la presentación

Añade las utilidades de Bootstrap a la sección:

```html
<section class="presentacion py-12">
```

Sustituye la clase `contenedor` por el contenedor de Bootstrap:

```html
<div class="container">
```

La categoría puede mostrarse como una insignia:

```html
<p class="etiqueta badge mb-5">
    Agenda de eventos
</p>
```

El título mantendrá su clase propia y añadirá separación:

```html
<h1 class="presentacion__titulo text-5xl fw-bold mb-5">
    Encuentra tu próximo plan
</h1>
```

La descripción tendrá una anchura de lectura controlada mediante nuestra hoja Sass:

```html
<p class="presentacion__descripcion text-lg mb-0">
    Descubre propuestas musicales, deportivas y culturales
    cerca de ti.
</p>
```

## 8. Cuadrícula de eventos

Modifica la cabecera de la sección:

```html
<div
    class="
        eventos__cabecera
        d-flex
        flex-column
        sm:flex-row
        justify-content-between
        sm:align-items-center
        gap-3
        mb-7
    "
>
```

Transforma el listado en una fila responsive de Bootstrap:

```html
<div
    class="
        listado-eventos
        row
        row-cols-1
        md:row-cols-2
        lg:row-cols-3
        g-7
    "
>
```

Sustituye también la clase `contenedor` por `container` en la sección de eventos, en la del boletín y en el pie, y añade `py-7` a las secciones de eventos y del boletín para separarlas.

La cuadrícula mostrará:

- Una tarjeta por fila en móvil.
- Dos tarjetas desde `md` (768 px).
- Tres tarjetas desde `lg` (1024 px).

La separación entre tarjetas, `g-7`, es de `1.5rem`.

## 9. Adaptación de las tarjetas

Cada tarjeta debe quedar dentro de una columna Bootstrap.

La estructura será:

```html
<div class="col">
    <article class="tarjeta-evento card h-100">
        <!-- Contenido de la tarjeta -->
    </article>
</div>
```

Por tanto, envuelve cada uno de los tres elementos `<article>` existentes con:

```html
<div class="col">
```

y cierra el contenedor después de `</article>`:

```html
</div>
```

La imagen utilizará:

```html
<img
    class="tarjeta-evento__imagen card-img-top"
    src="assets/img/eventos/evento-musica.svg"
    alt="Escenario del Festival Mediterráneo"
    width="800"
    height="440"
>
```

El contenido de la tarjeta será:

```html
<div class="tarjeta-evento__contenido card-body d-flex flex-column">
```

Adapta la etiqueta:

```html
<p class="etiqueta badge align-self-start mb-5">
    Música
</p>
```

Adapta el título:

```html
<h3 class="tarjeta-evento__titulo h5">
    Festival Mediterráneo
</h3>
```

Los datos secundarios pueden utilizar:

```html
<p class="tarjeta-evento__datos small mb-3">
    14 de julio · Valencia
</p>
```

La descripción utilizará:

```html
<p class="tarjeta-evento__descripcion">
    Una jornada de música en directo junto al mar.
</p>
```

Las acciones se situarán al final de la tarjeta:

```html
<div
    class="
        tarjeta-evento__acciones
        d-flex
        flex-column
        sm:flex-row
        gap-3
        mt-auto
    "
>
```

Los botones quedarán así:

```html
<a class="btn btn-festweb" href="#">
    Ver evento
</a>

<button
    class="btn btn-outline-festweb"
    type="button"
>
    Guardar
</button>
```

Repite la misma estructura en las tres tarjetas.

## 10. Instalación de Sass

Abre una terminal en la carpeta `festweb-diw` e instala Sass:

```bash
npm install --save-dev sass
```

Si el proyecto todavía no dispone de `package.json`, ejecuta primero:

```bash
npm init -y
```

En SourceTree aparecerán `package.json` y `package-lock.json`, que sí se guardan, pero no la carpeta `node_modules`, porque `.gitignore` la excluye.

## 11. Variables de FestWeb

Crea el archivo:

```text
scss/_variables.scss
```

Añade:

```scss
$color-principal: #50c9e9;
$color-secundario: #3b82e6;
$color-fondo: #c6d8ff;
$color-acento: #a3a313;
$color-texto: #213fc2;
$color-advertencia: #e8b718;
$color-superficie: #ffffff;

$espacio-md: 1rem;
$espacio-lg: 1.5rem;

$radio-md: 0.75rem;
```

## 12. Mixin de foco

Crea:

```text
scss/_mixins.scss
```

Añade un mixin para mantener un foco de teclado visible:

```scss
@mixin foco-visible($color) {
    &:focus-visible {
        outline: 3px solid $color;
        outline-offset: 3px;
    }
}
```

Este mixin podrá aplicarse a diferentes componentes interactivos. Lo usaremos con `$color-texto`: un contorno en `$color-principal` apenas se vería sobre el blanco (1,9:1, y un indicador de foco necesita al menos 3:1).

## 13. Componentes personalizados

Crea:

```text
scss/_componentes.scss
```

Carga las variables y los mixins:

```scss
@use "variables" as v;
@use "mixins" as m;
```

Personaliza el logotipo. Es texto grande y en negrita, así que puede ir en `$color-texto` sobre `$color-principal` (4,26:1, válido para texto grande según la UP02, apartado 5.4):

```scss
.logotipo {
    padding: 0.5rem 1rem;
    color: v.$color-texto;
    background-color: v.$color-principal;
    border-radius: v.$radio-md;
    font-weight: 700;
}
```

Crea la etiqueta:

```scss
.etiqueta {
    color: v.$color-texto;
    background-color: v.$color-fondo;
    border-left: 4px solid v.$color-acento;
}
```

Crea el botón principal. Al pasar el ratón cambia a fondo claro con texto oscuro, como el `.boton--principal` de la UP02: texto blanco sobre `$color-secundario` no llegaría al contraste mínimo.

```scss
.btn-festweb {
    --bs-btn-color: #{v.$color-superficie};
    --bs-btn-bg: #{v.$color-texto};
    --bs-btn-border-color: #{v.$color-texto};
    --bs-btn-hover-color: #{v.$color-texto};
    --bs-btn-hover-bg: #{v.$color-fondo};
    --bs-btn-hover-border-color: #{v.$color-texto};

    @include m.foco-visible(v.$color-texto);
}
```

Crea el botón secundario:

```scss
.btn-outline-festweb {
    --bs-btn-color: #{v.$color-texto};
    --bs-btn-border-color: #{v.$color-texto};
    --bs-btn-hover-color: #{v.$color-superficie};
    --bs-btn-hover-bg: #{v.$color-texto};
    --bs-btn-hover-border-color: #{v.$color-texto};

    @include m.foco-visible(v.$color-texto);
}
```

Personaliza las tarjetas:

```scss
.tarjeta-evento {
    border-color: v.$color-principal;
    border-radius: v.$radio-md;
    overflow: hidden;
}

.tarjeta-evento__imagen {
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
}
```

!!! note "¿Por qué `height: auto`?"

    La imagen tiene el atributo `height="440"` en el HTML y `.card-img-top` solo ajusta la anchura. Si no indicamos `height: auto`, la imagen conserva 440 px de alto y `aspect-ratio` no tiene efecto.

## 14. Archivo principal Sass

Crea:

```text
scss/estilos.scss
```

Carga los módulos:

```scss
@use "variables" as v;
@use "componentes";

body {
    color: v.$color-texto;
    background-color: v.$color-fondo;
}

.cabecera,
.presentacion,
.tarjeta-evento {
    background-color: v.$color-superficie;
}

.presentacion__descripcion {
    max-width: 42rem;
}

.pie {
    padding-block: 2rem;
    color: v.$color-superficie;
    background-color: v.$color-texto;
}
```

## 15. Compilación

Ejecuta Sass en modo observación:

```bash
npx sass scss/estilos.scss assets/css/estilos.css --watch
```

Mantén la terminal abierta mientras trabajas.

Cada vez que guardes un archivo SCSS, Sass actualizará:

```text
assets/css/estilos.css
```

No modifiques directamente el archivo generado.

## 16. Comprobaciones finales

Revisa FestWeb en:

| Anchura { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado esperado { .table-cl-secundario .table-bg-principal } |
|---|---|
| `390px` | Cabecera vertical, una tarjeta por fila y botones apilados. |
| `768px` | Navegación horizontal y dos tarjetas por fila. |
| `1280px` | Cabecera horizontal y tres tarjetas por fila. |

Comprueba también que:

- Bootstrap se carga correctamente.
- `estilos.css` aparece después de Bootstrap.
- Las tarjetas mantienen la misma altura.
- Las imágenes no se deforman.
- Los botones utilizan los colores de FestWeb.
- El foco de teclado resulta visible.
- Sass recompila al guardar.
- No aparecen errores en la terminal.
- No existe desplazamiento horizontal.
- `componentes.html` sigue mostrando el catálogo de la UP02.
- SourceTree no muestra ningún archivo de `node_modules`.

## 17. Puesta en común

Al finalizar, responde oralmente:

1. ¿Qué partes de la interfaz resuelve Bootstrap?
2. ¿Qué estilos siguen siendo responsabilidad de FestWeb?
3. ¿Qué significan `row-cols-1`, `md:row-cols-2` y `lg:row-cols-3`?
4. ¿Por qué se utiliza un contenedor `.col` alrededor de cada tarjeta?
5. ¿Qué función realiza el mixin `foco-visible`?
6. ¿Qué archivo se modifica y cuál se genera?
7. ¿Por qué nuestra hoja CSS se carga después de Bootstrap?

## 18. Ampliación

Si terminas antes, añade un efecto visual reutilizable mediante un mixin:

```scss
@mixin elevacion($sombra) {
    box-shadow: $sombra;
    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-4px);
    }
}
```

Aplícalo a las tarjetas:

```scss
.tarjeta-evento {
    @include m.elevacion(
        0 4px 12px rgb(33 63 194 / 15%)
    );
}
```

## 19. Guardar el trabajo y cerrar la versión de la unidad

1. En SourceTree, confirma todos los cambios: el renombrado, los archivos borrados, `index.html`, `componentes.html`, `package.json`, `package-lock.json`, la carpeta `scss` y el `estilos.css` generado. Usa un mensaje que explique el cambio, por ejemplo «Reconstruir FestWeb con Bootstrap y Sass».
2. Pulsa **Git Flow → Finalizar funcionalidad**.
3. Cierra la unidad: pulsa **Git Flow → Iniciar nueva versión** con el nombre `up03`, comprueba de nuevo `index.html` en las tres anchuras y pulsa **Git Flow → Finalizar versión** con la etiqueta `v0.3.0`.
4. Haz una captura del gráfico de SourceTree en la que se vean las ramas de la UP03 integradas y las etiquetas `v0.2.0` y `v0.3.0`. Súbela a Aules junto con el informe del laboratorio.
