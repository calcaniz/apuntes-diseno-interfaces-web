---
title: Estructura y contenido accesibles
---

# 4. Estructura y contenido accesibles

!!! abstract "Sesión 2 · Corregir"

    **Apartados:** 4. Estructura y contenido accesibles · 5. Formularios accesibles · 6. Teclado, foco y componentes

    **Al terminar la sesión serás capaz de:**

    - Dar a una página una estructura que se entienda sin verla.
    - Escribir textos alternativos, enlaces y títulos que informen.
    - Crear formularios con etiquetas, ayudas y errores comprensibles.
    - Conseguir que todo funcione con teclado y que el foco se vea.
    - Decidir cuándo hace falta ARIA y cuándo no.

    **Tiempo orientativo:** 1 h 45 min de lectura y práctica guiada.

El navegador construye, a partir del HTML, el **árbol de accesibilidad**: una versión de la página con solo lo importante para una tecnología de apoyo. De cada elemento guarda su **función** (botón, encabezado, imagen), su **nombre** («Comprar entrada») y su **estado** (activado, abierto).

![El HTML se convierte en el árbol de accesibilidad, que guarda la función, el nombre y el estado de cada elemento, y de ahí lo toma el lector de pantalla](../assets/up06/arbol-accesibilidad.svg){ .imagen-contenido }

Si el HTML tiene significado, ese árbol sale casi solo. Con `<div>` para todo, sale vacío.

## 4.1. La base del documento

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Festival Mediterráneo · FestWeb</title>
</head>
```

- **`lang`** indica en qué idioma debe leer la voz. Sin él, un texto en castellano puede sonar con pronunciación inglesa. Un fragmento en otro idioma lleva su propio `lang`: `<p lang="en">Doors open at 7 pm</p>`.
- **`<title>`** es lo primero que se anuncia al entrar. Primero, lo propio de la página; después, el nombre del sitio.
- **`viewport`** no debe llevar `user-scalable=no` ni `maximum-scale=1`: impiden ampliar.

## 4.2. Zonas de la página

Las etiquetas de estructura crean **regiones** a las que se puede saltar directamente:

```html
<body>
  <a class="saltar" href="#contenido">Saltar al contenido</a>

  <header class="cabecera">
    <nav aria-label="Principal">…</nav>
  </header>

  <main id="contenido" tabindex="-1">…</main>

  <footer class="pie">…</footer>
</body>
```

El **enlace para saltar** evita recorrer todo el menú en cada página (criterio 2.4.1). Está oculto hasta que recibe el foco:

```css
.saltar {
  position: absolute;
  left: var(--espacio-md);
  top: -10rem;
  padding: var(--espacio-sm) var(--espacio-md);
  background-color: var(--color-texto);
  color: var(--color-superficie);
}

.saltar:focus {
  top: var(--espacio-md);
}
```

Solo debe haber un `<main>` visible. Si hay varios `<nav>`, cada uno necesita un nombre distinto con `aria-label`.

## 4.3. Encabezados: el índice de la página

Muchas personas que usan lector de pantalla recorren la página saltando de título en título. Por eso:

- Un **`h1`** que diga de qué trata la página.
- Cada nivel depende del anterior: después de un `h2` viene otro `h2` o un `h3`, no un `h4`.
- Se eligen por su **importancia**, no por su tamaño. El tamaño se cambia con CSS.
- Un texto en negrita que hace de título **no es** un título.

## 4.4. Textos alternativos

El `alt` sustituye a la imagen. La pregunta útil es: **si leyera la página por teléfono, ¿qué diría aquí?**

| La imagen… { .table-full-container .table-cl-secundario .table-bg-principal } | `alt` { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **informa** | Lo que aporta, en una frase. | `alt="Una banda toca en el escenario principal iluminado"` |
| **es un enlace o un botón** | Lo que ocurre al pulsar. | `alt="FestWeb, ir al inicio"` |
| **adorna** o repite el texto | Vacío. | `alt=""` |
| **contiene datos** (gráfico, plano) | Un resumen, y los datos en la página. | `alt="Plano del recinto. Las zonas se describen debajo"` |

No hace falta empezar por «imagen de»: el lector de pantalla ya lo dice. Y **no es lo mismo** `alt=""` que no poner `alt`: sin el atributo, algunos lectores leen el nombre del archivo.

!!! tip "La inteligencia artificial propone, tú decides"

    Una herramienta puede describir lo que se ve, pero no sabe **para qué** está la imagen en tu página. Úsala como borrador y revisa el resultado.

!!! salto-pagina-pdf ""

## 4.5. Enlaces, tablas y lenguaje

**Enlaces.** Su texto debe entenderse fuera de contexto, porque se pueden listar todos juntos:

| En lugar de… { .table-full-container .table-cl-secundario .table-bg-principal } | Mejor { .table-cl-secundario .table-bg-principal } |
|---|---|
| Para ver el programa, pulsa **aquí**. | Consulta el **programa del festival**. |
| **Leer más** | **Leer más sobre el taller de guitarra** |
| **Descargar** | **Descargar el plano (PDF, 2 MB)** |

Dentro de un texto, los enlaces se distinguen por algo más que el color: por ejemplo, el subrayado.

**Tablas.** Solo para datos, nunca para maquetar. Con título y celdas de encabezado:

```html
<table>
  <caption>Precios del Festival Mediterráneo</caption>
  <tr>
    <th scope="col">Entrada</th>
    <th scope="col">Precio</th>
  </tr>
  <tr>
    <th scope="row">General</th>
    <td>18 €</td>
  </tr>
</table>
```

**Lenguaje claro.** Frases cortas, palabras conocidas, una idea por párrafo y las siglas explicadas la primera vez. Ayuda a todo el mundo, y en especial a quien tiene dificultades de lectura o no domina el idioma.

!!! example "Práctica guiada · La página sin diseño"

    1. Abre tu `evento.html` con Live Server.
    2. En las herramientas de desarrollo de Chrome, abre la pestaña **Elementos** y, dentro, el panel **Accesibilidad**. Selecciona un botón: ¿cuáles son su **nombre** y su **función**?
    3. Selecciona el `<audio>` de la entrevista. ¿Tiene nombre? Añádele `aria-label="Entrevista a la organización"` y vuelve a mirar. Haz lo mismo con el tráiler.
    4. Escribe en un papel los encabezados de la página, sangrados por nivel. ¿Se entiende el índice?
    5. Añade el enlace para saltar al contenido y pruébalo con el tabulador.
    6. Revisa los `alt` con la pregunta del teléfono y corrige los que no aporten nada.

!!! salto-pagina-pdf ""
