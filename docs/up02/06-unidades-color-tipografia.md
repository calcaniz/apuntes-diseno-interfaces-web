---
title: Unidades, color y tipografía
---

# 5. Unidades, color y tipografía

!!! abstract "Sesión 3 · De la guía de estilo al componente"

    **Apartados:** 5. Unidades, color y tipografía · 6. Modelo de caja · 7. Componentes reutilizables

    **Al terminar la sesión serás capaz de:**

    - Elegir la unidad adecuada para cada medida: `px`, `rem`, `em`, `%`, `vw` o `vh`.
    - Escribir colores en los formatos de CSS y comprobar su contraste.
    - Guardar la guía de estilo en propiedades personalizadas y usarlas con `var()`.
    - Aplicar una tipografía web y una escala tipográfica.
    - Controlar el tamaño y los espacios de un elemento con el modelo de caja.
    - Crear componentes con una clase base, variantes y estados.

    **Tiempo orientativo:** 2 h 30 min de lectura y práctica guiada, más la actividad A02.02.

En la UP01 elegimos la paleta, la tipografía y la escala de tamaños de FestWeb (apartados 7 y 9). En este apartado las convertimos en CSS.

## 5.1. Unidades de medida

Muchas propiedades necesitan un número con su unidad: `2rem`, `90%`, `2px`. Las unidades se dividen en dos grupos.

### Unidades absolutas: el píxel

El **píxel** (`px`) es una medida fija. Es útil para detalles pequeños que no deben cambiar: el grosor de un borde, un radio de esquina o el tamaño de un icono.

```css
.tarjeta-evento {
  border: 2px solid #50c9e9;
}
```

### Unidades relativas

Se calculan a partir de otro valor:

| Unidad { .table-full-container .table-cl-secundario .table-bg-principal } | Se calcula a partir de… { .table-cl-secundario .table-bg-principal } | Uso habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `rem` | El tamaño de letra del documento (normalmente `16px`). | Tamaños de texto y espaciados. |
| `em` | El tamaño de letra del propio elemento. | Espacios que deben crecer con el texto del componente, como el relleno de un botón. |
| `%` | El tamaño del elemento contenedor. | Anchuras flexibles. |
| `vw` / `vh` | El 1 % del ancho / alto de la ventana. | Secciones a pantalla completa, como una portada. |

Con el tamaño por defecto de `16px`, `1rem` son `16px`, `1.5rem` son `24px` y `2rem` son `32px`.

!!! warning "No fijes el tamaño de letra del documento en píxeles"

    Algunas personas aumentan el tamaño de letra de su navegador porque ven mal. Si escribes `html { font-size: 16px; }`, anulas esa preferencia y toda tu web ignorará su configuración. Si no tocas el tamaño de `html` y usas `rem`, todos los textos y espacios crecerán en proporción.

**Regla práctica:** `rem` para textos y espacios, `%` para anchuras flexibles y `px` para bordes y detalles pequeños.

## 5.2. Colores en CSS

Un mismo color se puede escribir de varias formas:

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Nombre** | `white` | Fácil de leer, pero solo hay unos 140 colores con nombre. |
| **Hexadecimal** | `#213fc2` | El más habitual en las guías de estilo. Dos cifras para el rojo, dos para el verde y dos para el azul. |
| **RGB** | `rgb(33 63 194)` | Cantidad de rojo, verde y azul, de 0 a 255. |
| **HSL** | `hsl(229 71% 45%)` | Tono, saturación y luminosidad (UP01, apartado 7.1). Facilita crear variantes más claras u oscuras. |

Para añadir **transparencia** se escribe un cuarto valor tras una barra: `rgb(33 63 194 / 50%)` es el azul de texto al 50 %.

!!! info "Sintaxis antigua"

    En muchos tutoriales verás `rgb(33, 63, 194)` o `rgba(33, 63, 194, 0.5)`, con comas. Funcionan igual; la sintaxis con espacios es la actual.

## 5.3. La guía de estilo en propiedades personalizadas

Si escribimos `#213fc2` en cincuenta reglas y un día cambia el azul, habrá que buscarlo cincuenta veces. Las **propiedades personalizadas**, también llamadas **variables CSS**, guardan cada valor de la guía de estilo con un nombre. Son los **tokens de diseño** de la UP01 (apartado 9.1) convertidos en código.

Se declaran en `:root`, que representa el documento entero, y su nombre empieza por dos guiones:

```css
/* 1. Propiedades personalizadas */

:root {
  /* Paleta */
  --color-principal: #50c9e9;
  --color-secundario: #3b82e6;
  --color-fondo: #c6d8ff;
  --color-superficie: #ffffff;
  --color-texto: #213fc2;
  --color-acento: #a3a313;
  --color-advertencia: #e8b718;

  /* Espaciado */
  --espacio-xs: 0.25rem;   /*  4 px */
  --espacio-sm: 0.5rem;    /*  8 px */
  --espacio-md: 1rem;      /* 16 px */
  --espacio-lg: 1.5rem;    /* 24 px */
  --espacio-xl: 2rem;      /* 32 px */

  /* Esquinas */
  --radio-sm: 0.375rem;
  --radio-md: 0.75rem;
}
```

Se usan con la función `var()`:

```css
body {
  color: var(--color-texto);
  background-color: var(--color-fondo);
}
```

Ahora, para cambiar un color en toda la web, basta con cambiarlo en `:root`.

!!! tip "Nombres por función, no por aspecto"

    `--color-principal` seguirá teniendo sentido aunque el color pase a ser verde; `--azul-claro`, no. Es la misma idea que con los nombres de las clases (apartado 2.6).

## 5.4. Contraste: qué combinaciones podemos usar

En la UP01 (apartado 7.4) comprobamos el contraste de la paleta de FestWeb. Este es el resultado, que debe respetar todo nuestro CSS:

| Texto { .table-full-container .table-cl-secundario .table-bg-principal } | Fondo { .table-cl-secundario .table-bg-principal } | Contraste { .table-cl-secundario .table-bg-principal } | ¿Texto normal? { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|:---:|
| `--color-texto` | `--color-superficie` (blanco) | 8,22:1 | ✅ |
| `--color-superficie` (blanco) | `--color-texto` | 8,22:1 | ✅ |
| `--color-texto` | `--color-fondo` | 5,74:1 | ✅ |
| `--color-texto` | `--color-principal` | 4,26:1 | ❌ Solo texto grande |
| `--color-texto` | `--color-advertencia` | 4,39:1 | ❌ Solo texto grande |
| `--color-superficie` (blanco) | `--color-secundario` | 3,80:1 | ❌ Solo texto grande |
| `--color-superficie` (blanco) | `--color-principal` | 1,93:1 | ❌ |
| `--color-superficie` (blanco) | `--color-acento` | 2,69:1 | ❌ |

De aquí salen **las reglas de color de FestWeb**:

- El **texto** va siempre en `--color-texto` sobre blanco o sobre `--color-fondo`, o en blanco sobre `--color-texto`.
- `--color-principal`, `--color-secundario`, `--color-acento` y `--color-advertencia` se usan para **bordes, franjas, iconos y detalles**, nunca como fondo de texto pequeño.

Por eso el botón principal de FestWeb es azul oscuro con texto blanco, y no cian con texto azul.

## 5.5. Tipografía

### La fuente de FestWeb

FestWeb usa **Poppins**, una fuente de [Google Fonts](https://fonts.google.com/specimen/Poppins). Para usarla hay que enlazarla en el `<head>`, **antes** de nuestra hoja de estilos. Google Fonts genera el código al elegir los pesos que necesitamos (400, 600 y 700):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap">
<link rel="stylesheet" href="css/estilos.css">
```

Después se aplica con `font-family`, siempre con **alternativas** por si la fuente no carga:

```css
body {
  font-family: "Poppins", Arial, sans-serif;
}
```

El navegador intenta usar Poppins; si no puede, usa Arial; y si tampoco, cualquier fuente `sans-serif` del sistema. La última alternativa debe ser siempre una **familia genérica**: `sans-serif`, `serif` o `monospace`.

### Propiedades tipográficas

| Propiedad { .table-full-container .table-cl-secundario .table-bg-principal } | Controla… { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `font-family` | La familia tipográfica | `"Poppins", Arial, sans-serif` |
| `font-size` | El tamaño | `1rem` |
| `font-weight` | El grosor, de 100 a 900 | `400` (normal), `700` (negrita) |
| `font-style` | La cursiva | `italic` |
| `line-height` | El interlineado. Se escribe sin unidad. | `1.5` |
| `letter-spacing` | El espacio entre letras | `0.05em` |
| `text-align` | La alineación | `left`, `center` |
| `text-decoration` | El subrayado | `none`, `underline` |
| `text-transform` | Mayúsculas y minúsculas | `uppercase` |

!!! tip "`line-height` sin unidad"

    Con `line-height: 1.5`, el interlineado es 1,5 veces el tamaño de letra de **cada** elemento, también de sus descendientes. Si escribes `line-height: 24px`, todos los descendientes heredan 24 px aunque tengan un texto mucho más grande.

### La escala tipográfica de FestWeb

Convertimos la escala de la UP01 (apartado 7.5) en clases. Son las mismas que usarás en la actividad A02.02:

```css
/* 3. Tipografía */

body {
  font-family: "Poppins", Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--color-texto);
}

.titulo-pagina {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
}

.titulo-seccion {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
}

.titulo-tarjeta {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.texto-secundario {
  font-size: 0.875rem;
}
```

Pocos niveles, siempre los mismos: así la jerarquía se reconoce en todas las páginas.

!!! example "Práctica guiada · La guía de estilo en tu hoja"

    1. En la sección 1 de `estilos.css`, escribe el bloque `:root` del apartado 5.3.
    2. Enlaza Poppins en `index.html` como en el apartado 5.5, antes de `estilos.css`.
    3. En la sección 3, escribe la regla de `body` del apartado 5.5. Sustituye en toda la hoja los colores escritos en hexadecimal por su variable.
    4. Recarga la página y comprueba que el texto aparece en Poppins. En el inspector, selecciona un párrafo y busca `font-family` en la pestaña **Calculado**.
    5. En el panel **Estilos**, haz clic en el cuadradito de color de `color` y comprueba el contraste con el fondo que indica el selector de color.
    6. Cambia temporalmente el valor de `--color-texto` en `:root` y observa cómo cambia todo a la vez. Después déjalo como estaba.
