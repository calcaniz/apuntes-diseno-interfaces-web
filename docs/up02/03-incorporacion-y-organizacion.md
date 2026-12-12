---
title: Incorporación y organización de estilos
---

# 2. Incorporación y organización de estilos

Ya sabemos escribir una regla CSS. Ahora hay que decidir **dónde** escribirla. CSS puede incorporarse de tres formas: en línea, en una hoja interna o en una hoja externa. Las tres funcionan, pero no son igual de cómodas cuando la web tiene muchas páginas.

## 2.1. Tres formas de incorporar CSS

### Estilos en línea

Se escriben en el atributo `style` de una etiqueta y solo afectan a ese elemento:

```html
<h2 style="color: #213fc2;">Festival Mediterráneo</h2>
```

Son útiles para probar algo rápido o para valores que genera JavaScript, pero tienen muchos inconvenientes: mezclan contenido y presentación, obligan a repetir los estilos en cada elemento y **no admiten pseudoclases** como `:hover` o `:focus`, porque estas necesitan una regla completa con selector.

### Hoja de estilos interna

Se escribe dentro de un elemento `<style>` en el `<head>` y afecta a todo ese documento:

```html
<head>
  <meta charset="UTF-8">
  <title>FestWeb</title>
  <style>
    .tarjeta-evento {
      padding: 1.5rem;
      border: 2px solid #50c9e9;
    }
  </style>
</head>
```

Admite cualquier selector y es cómoda para ejemplos o páginas sueltas. Pero sus reglas **solo sirven para ese documento**: si FestWeb tiene diez páginas, habría que copiar los estilos diez veces y mantenerlos iguales a mano.

### Hoja de estilos externa

Las reglas se guardan en un archivo aparte con extensión `.css`, y cada página lo enlaza con un elemento `<link>` en el `<head>`:

```html
<head>
  <meta charset="UTF-8">
  <title>FestWeb</title>
  <link rel="stylesheet" href="css/estilos.css">
</head>
```

- `rel="stylesheet"` indica que el archivo enlazado es una hoja de estilos.
- `href` indica la ruta del archivo.

Es la opción profesional: todas las páginas comparten el mismo archivo, cualquier cambio se aplica a toda la web y el navegador guarda el archivo en caché, así que solo lo descarga una vez. Su único punto débil es que, si la ruta está mal, la página se queda sin estilos.

### Comparación

| Forma { .table-full-container .table-cl-secundario .table-bg-principal } | Dónde se escribe { .table-cl-secundario .table-bg-principal } | A qué afecta { .table-cl-secundario .table-bg-principal } | Cuándo usarla { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **En línea** | Atributo `style` | A un solo elemento | Pruebas rápidas o valores generados por JavaScript |
| **Interna** | Elemento `<style>` | A un solo documento | Ejemplos y páginas independientes |
| **Externa** | Archivo `.css` enlazado con `<link>` | A todas las páginas que la enlacen | Cualquier web con varias páginas, como FestWeb |

En FestWeb usaremos una **hoja externa**. Las otras dos las probaremos en la actividad A02.01 para entender sus limitaciones.

## 2.2. Rutas hacia la hoja de estilos

La ruta de `href` se escribe **desde la carpeta donde está el archivo HTML**. Con esta estructura:

```text
festweb/
├── index.html
├── eventos.html
├── css/
│   └── estilos.css
└── imagenes/
    └── evento-musica.svg
```

Desde `index.html`, la hoja se enlaza así:

```html
<link rel="stylesheet" href="css/estilos.css">
```

Es decir: desde donde estoy, entra en la carpeta `css` y carga `estilos.css`. Si el HTML estuviera dentro de una subcarpeta, por ejemplo `paginas/evento.html`, habría que subir antes un nivel con `../`:

```html
<link rel="stylesheet" href="../css/estilos.css">
```

!!! warning "Mayúsculas, minúsculas y nombres"

    En los servidores web, `Estilos.css` y `estilos.css` son archivos distintos. Escribe siempre los nombres de archivos y carpetas en minúsculas, sin espacios ni tildes, para evitar errores que en tu ordenador no aparecen y en el servidor sí.

## 2.3. ¿Se ha cargado la hoja?

Si la página se ve sin estilos, lo más probable es que la hoja no se haya cargado. Para comprobarlo:

1. Revisa que el nombre del archivo y la ruta de `href` coinciden exactamente, letra a letra.
2. Comprueba que el `<link>` está dentro del `<head>`.
3. Abre las herramientas de desarrollo (`F12`), ve a la pestaña **Red** y recarga la página. Si junto a `estilos.css` aparece un error **404**, el navegador no ha encontrado el archivo.

Un truco rápido: añade al final de la hoja una regla muy visible, como `body { background-color: red; }`. Si el fondo no se vuelve rojo, la hoja no se está cargando. Bórrala después.

## 2.4. Varias hojas de estilo y hojas alternativas

Una página puede enlazar más de una hoja:

```html
<link rel="stylesheet" href="css/estilos.css">
<link rel="stylesheet" href="css/conflictos.css">
```

El navegador las lee **en el orden en que aparecen**. Si dos reglas iguales chocan, gana la de la hoja enlazada después. Es una de las reglas de la cascada, que estudiaremos en el apartado 4.

En un proyecto pequeño como FestWeb basta con **una sola hoja principal bien organizada**. Pero hay dos casos en los que tiene sentido añadir otras.

### Una hoja para imprimir: el atributo `media`

El atributo `media` indica **en qué medio** se aplica una hoja. Con `media="print"`, la hoja solo se usa al imprimir la página o guardarla como PDF:

```html
<link rel="stylesheet" href="css/estilos.css">
<link rel="stylesheet" href="css/impresion.css" media="print">
```

En papel sobran el menú y los botones, y conviene ahorrar tinta:

```css
/* impresion.css: solo se aplica al imprimir */

nav,
.boton {
  display: none;
}

body {
  color: #000000;
  background-color: #ffffff;
}
```

### Hojas alternativas

Una página puede ofrecer **varios estilos** para que la persona elija. Las hojas alternativas se enlazan con `rel="alternate stylesheet"` y un `title`, que es el nombre que verá la persona:

```html
<link rel="stylesheet" href="css/estilos.css">
<link rel="alternate stylesheet" href="css/alto-contraste.css" title="Alto contraste">
```

La hoja alternativa empieza **desactivada**. En Firefox se activa desde el menú **Ver › Estilo de página** (pulsa `Alt` si no ves la barra de menús). Al activarla, se aplica **además** de `estilos.css` y, como está enlazada después, sus reglas ganan (apartado 4.5). Por eso basta con escribir lo que cambia:

```css
/* alto-contraste.css */

body {
  color: #000000;
  background-color: #ffffff;
}
```

!!! info "Hojas alternativas en otros navegadores"

    Chrome, Edge y Safari no muestran ningún selector de estilos, así que las webs que ofrecen un modo de alto contraste o un modo oscuro suelen añadir un botón que cambia de hoja con JavaScript. También pueden aplicarlo automáticamente según las preferencias del sistema de la persona, algo que veremos al estudiar las *media queries* en la UP03.

## 2.5. Organizar la hoja de estilos

CSS permite escribir las reglas en cualquier orden, pero una hoja desordenada es muy difícil de mantener. Conviene dividirla siempre en las mismas secciones, de lo más general a lo más concreto:

```css
/* 1. Propiedades personalizadas: la guía de estilo (apartado 5) */

/* 2. Configuración global: body, box-sizing… (apartado 6) */

/* 3. Tipografía: títulos y textos (apartado 5) */

/* 4. Componentes: botones, etiquetas, tarjetas… (apartado 7) */

/* 5. Utilidades: clases pequeñas de un solo uso */
```

De momento solo conocemos parte de estas secciones; las iremos llenando a lo largo de la unidad. En la actividad A02.02 usarás esta misma organización, con una sección para cada componente.

## 2.6. Formato y nombres

### Formato

Las dos reglas siguientes hacen lo mismo, pero solo una se puede leer y corregir con facilidad:

```css
.tarjeta-evento{padding:1.5rem;color:#213fc2;border:2px solid #50c9e9;}
```

```css
.tarjeta-evento {
  padding: 1.5rem;
  color: #213fc2;
  border: 2px solid #50c9e9;
}
```

Una declaración por línea, sangría uniforme, una línea en blanco entre reglas y comentarios para separar las secciones.

### Nombres de las clases

El nombre de una clase debe decir **qué es** el elemento, no **cómo se ve**:

| Nombre { .table-full-container .table-cl-secundario .table-bg-principal } | ¿Es adecuado? { .table-cl-secundario .table-bg-principal } |
|---|---|
| `.caja-azul` | ❌ Si mañana la tarjeta pasa a ser blanca, el nombre mentirá. |
| `.caja1`, `.texto2` | ❌ No dicen nada: dentro de un mes nadie sabrá qué son. |
| `.tarjeta-evento` | ✅ Describe qué es, aunque cambie su aspecto. |
| `.boton--principal` | ✅ Describe su función. |

En el apartado 7 veremos una forma sistemática de poner nombres: la convención **BEM**.

!!! example "Práctica guiada · Crear el proyecto de FestWeb"

    1. Crea una carpeta llamada `festweb` y, dentro, una carpeta `css`. Ábrela en Visual Studio Code con **Archivo › Abrir carpeta**.
    2. Crea `index.html`. Escribe `!` y pulsa `Tab` para generar la estructura básica. Cambia `lang="en"` por `lang="es"` y el título por *FestWeb*.
    3. Dentro de `<body>`, copia la tarjeta del apartado 1.1.
    4. Crea `css/estilos.css` con las cinco secciones comentadas del apartado 2.5 y, en la sección 4, la regla `.tarjeta-evento` del apartado 1.1.
    5. Enlaza la hoja en el `<head>` de `index.html` y abre la página en el navegador. La tarjeta debe aparecer con borde y esquinas redondeadas.
    6. Provoca un error: cambia el `href` por `css/estilo.css` (sin la *s*) y recarga. Abre la pestaña **Red** de las herramientas de desarrollo y localiza el error 404.
    7. Corrige la ruta y comprueba que los estilos vuelven.
    8. Crea `css/impresion.css` con la regla de `body` del apartado 2.4 y enlázala con `media="print"`. Pulsa `Ctrl + P` (`Cmd + P` en Mac) y comprueba en la vista previa que el fondo sale blanco y el texto negro, aunque en pantalla todo sigue igual. Guarda este proyecto: lo usarás en la siguiente sesión.

---

## Resumen de la sesión 1

- **HTML** define el contenido; **CSS**, la presentación; **JavaScript**, el comportamiento. Separarlos permite cambiar el diseño en un solo sitio.
- El navegador construye el **DOM** a partir del HTML y el **CSSOM** a partir del CSS, los combina y calcula, pinta y compone la página.
- Una **regla** tiene un **selector** y un bloque de **declaraciones** `propiedad: valor;`. Los comentarios se escriben entre `/*` y `*/`.
- CSS puede escribirse **en línea**, en una **hoja interna** o en una **hoja externa**. En una web con varias páginas se usa la externa, enlazada con `<link>`.
- La ruta de `href` se escribe desde la carpeta del HTML. Si no se carga, la pestaña **Red** muestra un error 404.
- Con `media="print"` una hoja solo se aplica al imprimir; con `rel="alternate stylesheet"` y `title`, la persona puede elegir un estilo alternativo.
- La hoja se organiza por secciones y las clases se nombran por **lo que son**, no por cómo se ven.

## Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué ventaja tiene escribir el color de los títulos en una regla CSS en lugar de en el atributo `style` de cada título?"

    Que la decisión queda en un solo sitio: para cambiar el color de todos los títulos basta con modificar una línea, y no hay riesgo de que alguno se quede con otro color (apartado 1.2).

??? question "2. Un elemento tiene `display: none`. ¿Forma parte del DOM? ¿Y del árbol de representación?"

    Sí forma parte del DOM, porque está en el HTML. No forma parte del árbol de representación, porque no se va a dibujar (apartado 1.4).

??? question "3. En la declaración `border: 2px solid #50c9e9;`, ¿cuál es la propiedad y cuál el valor?"

    La propiedad es `border` y el valor es `2px solid #50c9e9` (apartado 1.5).

??? question "4. ¿Por qué esta línea provoca un error? `// Estilos de la tarjeta`"

    Porque CSS no admite comentarios con `//`. Hay que escribirlo así: `/* Estilos de la tarjeta */` (apartado 1.6).

??? question "5. Quieres que un enlace cambie de color al pasar el ratón por encima. ¿Puedes hacerlo con el atributo `style`?"

    No, porque `:hover` es una pseudoclase y necesita una regla completa con selector, en una hoja interna o externa (apartado 2.1).

??? question "6. El archivo `evento.html` está en la carpeta `paginas` y la hoja en `css/estilos.css`, ambas carpetas dentro de `festweb`. ¿Qué escribirías en `href`?"

    `../css/estilos.css`: primero se sube un nivel con `../` hasta `festweb` y después se entra en `css` (apartado 2.2).

??? question "7. La página se ve sin estilos y en la pestaña Red aparece `estilos.css` con un error 404. ¿Qué significa?"

    Que el navegador no ha encontrado el archivo: la ruta de `href` o el nombre del archivo están mal escritos (apartado 2.3).

??? question "8. Quieres que, al imprimir la ficha de un evento, no salgan el menú ni los botones. ¿Cómo lo harías sin cambiar el aspecto en pantalla?"

    Con una segunda hoja enlazada con `media="print"` que oculte el menú y los botones con `display: none`. Solo se aplica al imprimir (apartado 2.4).

??? question "9. ¿Por qué `.caja-azul` es un mal nombre de clase?"

    Porque describe el aspecto y no la función. Si la caja cambia de color, el nombre dejará de ser cierto (apartado 2.6).
