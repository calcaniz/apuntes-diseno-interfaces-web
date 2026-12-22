---
title: A03.01. De la interfaz rígida a la composición flexible
---

# A03.01. De la interfaz rígida a la composición flexible

**Duración:** 55 minutos  
**Modalidad:** Trabajo individual guiado  
**Apartados relacionados:** 1, 2, 3 y 4  
**Criterio trabajado:** CE02-i  
**Carácter:** Actividad formativa

## 1. Objetivo

En esta actividad transformaremos una página rígida de FestWeb en una composición flexible utilizando:

- Unidades relativas.
- Contenedores fluidos.
- Imágenes adaptables.
- Flexbox.
- CSS Grid.

Todavía no utilizaremos media queries. La composición deberá adaptarse mediante las características propias de Flexbox y Grid.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con la versión `v0.2.0` de la UP02. Antes de empezar, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a03-01-composicion-flexible`.

```text
festweb-diw/
├── index.html
├── componentes.html
└── assets/
    ├── css/
    │   ├── maquetacion.css    ← la adaptas en esta unidad
    │   ├── estilos.css        ← colores y componentes de la UP02
    │   └── conflictos.css
    └── img/
        └── eventos/
            ├── evento-musica.svg
            ├── evento-deporte.svg
            └── evento-cultura.svg
```

La página `index.html` contiene:

- Una cabecera.
- Un logotipo.
- Una navegación.
- Un listado de eventos.
- Tres tarjetas.
- Un grupo de acciones dentro de cada tarjeta.

No modifiques la estructura HTML durante la primera parte de la actividad.

La distribución de la página está en `maquetacion.css`, la hoja heredada de la primera versión de FestWeb, pensada solo para una pantalla de 1200 px. **Todos los cambios de esta actividad se hacen en `maquetacion.css`**, salvo que se indique otra cosa.

## 3. Diagnóstico inicial

Abre `index.html` en el navegador y utiliza el modo dispositivo de DevTools para comprobar la página con estas anchuras:

| Comprobación { .table-full-container .table-cl-secundario .table-bg-principal } | Anchura { .table-cl-secundario .table-bg-principal } | Aspectos que debes observar { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|
| Móvil | `390px` | Desbordamiento, imágenes y navegación |
| Tableta | `768px` | Anchura de las tarjetas y espacios disponibles |
| Escritorio | `1280px` | Distribución general y anchura del contenedor |

Localiza en `maquetacion.css` las declaraciones responsables de los principales problemas.

!!! question "Puesta en común"

    Antes de modificar el código, identifica:

    1. Un elemento que provoque desplazamiento horizontal.
    2. Una imagen que supere su contenedor.
    3. Un grupo de elementos que debería utilizar Flexbox.
    4. Un listado que debería utilizar CSS Grid.

## 4. Preparar el modelo de caja

Comprueba que `estilos.css` ya incluye esta regla, que añadiste en la A02.02:

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

Si no la tiene, añádela al comienzo de `estilos.css`. Con el inspector, comprueba que el relleno y los bordes quedan incluidos dentro de las dimensiones declaradas (UP02, apartado 6.4).

## 5. Crear un contenedor fluido

Localiza la regla `.contenedor` y sustituye su anchura fija:

```css
.contenedor {
    width: 1200px;
    margin-inline: auto;
}
```

por una composición adaptable:

```css
.contenedor {
    width: min(100% - 2rem, 75rem);
    margin-inline: auto;
}
```

Comprueba nuevamente la página con una anchura de `390px`.

El contenido deberá mantener un margen mínimo a ambos lados sin superar los `75rem`.

El título y la descripción de la presentación también tienen anchuras fijas. Cambia `width` por `max-width` en `.presentacion__titulo` y `.presentacion__descripcion`: así no superan su anchura de lectura, pero pueden estrecharse.

## 6. Adaptar las imágenes

Añade una regla general para evitar que las imágenes superen sus contenedores:

```css
img,
video {
    display: block;
    max-width: 100%;
    height: auto;
}
```

Después, aplica una proporción común a las imágenes de los eventos:

```css
.tarjeta-evento__imagen {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
}
```

`height: auto` sustituye la altura fija heredada: sin él, `aspect-ratio` no tendría efecto.

Comprueba que todas las tarjetas mantienen una apariencia coherente aunque sus imágenes originales tengan tamaños diferentes.

## 7. Organizar la cabecera con Flexbox

Convierte el contenido de la cabecera en un contenedor flexible:

```css
.cabecera__contenido {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
}
```

Elimina la anchura fija de `.navegacion` y organiza también sus enlaces:

```css
.navegacion {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}
```

Comprueba que:

- El logotipo, la navegación y el acceso se distribuyen correctamente.
- Los elementos pueden pasar a otra línea.
- No aparece desplazamiento horizontal.

## 8. Crear el listado con CSS Grid

Localiza las reglas `.listado-eventos` y `.tarjeta-evento` y elimina sus anchuras fijas y el `flex: none`.

Aplica la siguiente composición:

```css
.listado-eventos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    gap: 1.5rem;
}
```

Cambia progresivamente la anchura del navegador y observa cuándo se reorganizan las tarjetas.

No hemos definido tamaños concretos de dispositivos: Grid crea las columnas según el espacio disponible. `min(100%, 16rem)` evita que una columna se salga si el listado mide menos de `16rem` (apartado 4.3).

## 9. Organizar las acciones de las tarjetas

Convierte el grupo de botones de cada tarjeta en un contenedor flexible:

```css
.tarjeta-evento__acciones {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}
```

Permite que los botones ocupen el espacio disponible:

```css
.tarjeta-evento__acciones .boton {
    flex: 1 1 10rem;
    text-align: center;
}
```

Los botones deberán permanecer legibles y pasar a otra línea cuando no dispongan de suficiente espacio.

## 10. Reto final

Selecciona una de estas mejoras:

### Opción A. Tarjetas de altura coherente

Convierte cada tarjeta en un contenedor flexible vertical y sitúa las acciones en su parte inferior (apartado 3.7):

```css
.tarjeta-evento {
    display: flex;
    flex-direction: column;
}

.tarjeta-evento__acciones {
    margin-top: auto;
}
```

### Opción B. Título adaptable

Utiliza `clamp()` para adaptar el título principal:

```css
.presentacion__titulo {
    font-size: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);
}
```

Explica al docente qué límites has establecido y por qué la parte ideal combina `rem` y `vw` (apartado 2.5). Comprueba que el título crece al ampliar la página con `Ctrl` + `+`.

## 11. Comprobación final

Antes de terminar, revisa la página con las siguientes anchuras:

| Anchura { .table-full-container .table-cl-secundario .table-bg-principal } | Resultado esperado { .table-cl-secundario .table-bg-principal } |
|:---:|---|
| `390px` | Una columna de tarjetas sin desbordamiento horizontal |
| `768px` | Una o dos columnas según el espacio disponible |
| `1280px` | Varias columnas y contenedor centrado |
| `1600px` | El contenido deja de crecer al alcanzar su anchura máxima |

Comprueba también que:

- Las imágenes mantienen su proporción.
- La navegación puede pasar a otra línea.
- Las tarjetas se reorganizan automáticamente.
- Los botones permanecen visibles y utilizables.
- No se ha utilizado `overflow-x: hidden` para ocultar errores.
- No se han añadido media queries.

## 12. Guardar el trabajo

1. En SourceTree, revisa en el panel de diferencias los cambios de `maquetacion.css`: cada línea roja es una medida fija que has sustituido.
2. Confírmalos con un mensaje que explique el cambio, por ejemplo «Composición flexible con Flexbox y Grid».
3. Pulsa **Git Flow → Finalizar funcionalidad**.


