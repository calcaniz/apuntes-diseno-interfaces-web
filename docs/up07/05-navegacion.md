---
title: Una navegación que se reconoce
---

# 4. Una navegación que se reconoce

!!! abstract "Sesión 2 · Mejorar"

    **Apartados:** 4. Una navegación que se reconoce · 5. Contenido y acciones · 6. Respuesta, errores y velocidad

    **Al terminar la sesión serás capaz de:**

    - Diseñar menús, migas de pan y filtros que orienten.
    - Escribir textos que se puedan ojear y botones que digan lo que hacen.
    - Destacar la acción principal sin engañar a nadie.
    - Dar respuesta a cada acción, también cuando la conexión es lenta.
    - Prevenir los errores y ayudar a corregirlos.

    **Tiempo orientativo:** 1 h 45 min de lectura y práctica guiada.

En cualquier página, una persona debería poder responder a tres preguntas: **¿dónde estoy?**, **¿adónde puedo ir?** y **¿cómo vuelvo?**

![Página de FestWeb con las pistas que orientan: logotipo que lleva al inicio, enlace del menú marcado, migas de pan, título, filtro activo y número de resultados](../assets/up07/donde-estoy.svg){ .imagen-contenido }

## 4.1. Recordar o volver a descubrir

Cuando volvemos a una web pasa una de estas dos cosas:

- **Navegación recordada:** reconocemos el camino a la primera, porque los nombres son claros y todo sigue en su sitio.
- **Navegación redescubierta:** tenemos que explorar otra vez, como si fuera la primera visita.

La diferencia no está en la memoria de la persona, sino en las **pistas** que da la web. Es más fácil reconocer algo al verlo que recordarlo sin ayuda (principio 6):

| Obliga a recordar { .table-full-container .table-cl-secundario .table-bg-principal } | Permite reconocer { .table-cl-secundario .table-bg-principal } |
|---|---|
| Un icono sin texto. | El icono con su nombre al lado. |
| Un menú que cambia de orden según la página. | El mismo menú en el mismo lugar. |
| «Introduce el código del evento». | Una lista de eventos para elegir. |
| Todos los enlaces del mismo color. | Los visitados, con otro color (`:visited`). |
| Empezar la búsqueda de cero. | Los filtros siguen como los dejaste. |

!!! salto-pagina-pdf ""

## 4.2. El menú

- **Pocas opciones y con nombres concretos.** «Conciertos» dice más que «Experiencias».
- **Palabras del público,** no de la organización. Se averiguan con un *card sorting* (UP01, apartado 4.3).
- **Lo más importante, al principio** o al final: son los lugares en los que más nos fijamos.
- **La página actual, marcada,** con `aria-current="page"` y un cambio que no sea solo de color (UP06, apartado 6.4).
- **Visible si cabe.** Un menú escondido tras ☰ se usa menos: lo que no se ve, se olvida. En el móvil, cuatro enlaces pueden ir a la vista.

## 4.3. Migas de pan

Muestran el lugar de la página dentro de la web y permiten subir de nivel:

```html
<nav aria-label="Migas de pan">
  <ol class="migas">
    <li><a href="index.html">Inicio</a></li>
    <li><a href="index.html#programa">Programa</a></li>
    <li aria-current="page">Taller de guitarra</li>
  </ol>
</nav>
```

```css
.migas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espacio-sm);
  padding: 0;
  list-style: none;
}

.migas li + li::before {
  content: "›";
  margin-right: var(--espacio-sm);
}
```

La página actual aparece al final y **no es un enlace**. Son útiles a partir de tres niveles; en una web de cuatro páginas sobran.

## 4.4. Buscar y filtrar

El buscador sirve a quien **sabe lo que quiere**; los filtros, a quien está **explorando**. Un buen filtro cumple cuatro condiciones:

1. Se ve **cuál está activo**.
2. Se ve **cuántos resultados** hay.
3. Se puede **quitar** con un gesto.
4. Si no hay resultados, **lo dice y propone algo**.

```html
<p id="resultado" role="status">3 eventos de teatro</p>

<div id="vacio" hidden>
  <p>No hay eventos de danza este fin de semana.</p>
  <button type="button" id="quitar-filtros">Ver todos los eventos</button>
</div>
```

Un hueco en blanco no significa «no hay resultados»: para muchas personas significa «se ha estropeado».

!!! salto-pagina-pdf ""

### Que tolere cómo escribimos

Quien busca «musica» espera encontrar «Música». Se consigue comparando los textos sin tildes y en minúsculas:

```js
function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

const coincide = normalizar("Música").includes(normalizar("musica"));   // true
```

### Que recuerde

Si alguien filtra, entra en una ficha y vuelve, espera encontrar su filtro. Se puede guardar mientras la pestaña esté abierta:

```js
sessionStorage.setItem("filtro", "teatro");            // al filtrar

const guardado = sessionStorage.getItem("filtro") ?? "todas";   // al cargar la página
```

## 4.5. Enlaces y botones

- Un **enlace** lleva a un lugar. Un **botón** hace algo. No se deben disfrazar el uno del otro.
- Lo que parece pulsable debe **serlo**. Si toda la tarjeta parece un botón, el título y la fotografía tienen que llevar a la ficha, no solo un icono pequeño.
- Cuanto más pequeño y más lejos está algo, más se tarda en alcanzarlo: es la **ley de Fitts**. La acción principal, grande y cerca de lo que se acaba de leer.
- El botón **Atrás** del navegador debe funcionar siempre.

Para que una tarjeta entera lleve a la ficha, sin repetir enlaces, basta con extender el del título:

```css
.tarjeta-evento {
  position: relative;
}

.tarjeta-evento__titulo a::after {
  content: "";
  position: absolute;
  inset: 0;
}
```

!!! example "Práctica guiada · Pistas para no perderse"

    1. Abre tu `evento.html` y tapa el menú y el título. ¿Sabrías en qué página estás?
    2. Marca la página actual en el menú.
    3. Añade a `reserva.html` unas migas de pan que lleven a la ficha.
    4. Haz que el título de cada tarjeta del programa sea un enlace y extiéndelo a toda la tarjeta.
    5. Guarda el filtro con `sessionStorage` y compruébalo: filtra por «Teatro», ve a otra página y vuelve.
    6. Filtra por una categoría sin eventos. ¿Qué se ve? Añade el mensaje que falta.

!!! salto-pagina-pdf ""
