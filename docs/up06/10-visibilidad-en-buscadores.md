---
title: Visibilidad en los buscadores
---

# 9. Visibilidad en los buscadores

Un buscador recorre la web con un programa, el **rastreador**, que lee el código y sigue los enlaces. No ve las fotografías ni oye el tráiler. Se parece bastante a una persona que usa un lector de pantalla: depende de que el **HTML tenga significado**.

El trabajo para aparecer mejor en los resultados se llama **SEO** (*Search Engine Optimization*, optimización para buscadores).

## 9.1. Lo que es bueno para las dos cosas

| Mejora { .table-full-container .table-cl-secundario .table-bg-principal } | Para la persona { .table-cl-secundario .table-bg-principal } | Para el buscador { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `<title>` claro | Sabe en qué pestaña está. | Suele ser el título del resultado. |
| Encabezados ordenados | Puede recorrer la página. | Entiende de qué trata cada parte. |
| `alt` descriptivo | Conoce la imagen sin verla. | Puede mostrarla en la búsqueda de imágenes. |
| Enlaces con sentido | Sabe adónde va. | Sabe de qué trata la página enlazada. |
| Transcripción y subtítulos | Accede al contenido del audio. | Encuentra texto que puede indexar. |
| Página rápida y adaptada al móvil | Espera y gasta menos. | Es uno de los aspectos que valora. |

La accesibilidad **no garantiza** un puesto alto: Google tiene en cuenta muchos otros factores, sobre todo si el contenido responde a lo que se busca. Pero sin esta base es más difícil.

!!! warning "Escribir para personas, no para el robot"

    Repetir palabras clave, llenar el `alt` de términos sueltos o esconder texto empeora la página y los buscadores lo penalizan. Un `alt="festival entradas baratas Valencia conciertos"` no sirve a nadie.

## 9.2. Cómo se ve el resultado

```html
<title>Festival Mediterráneo · 14 de julio en Valencia · FestWeb</title>
<meta name="description"
      content="Conciertos, teatro de calle y talleres junto al mar. Consulta el programa y reserva tu plaza.">
<link rel="canonical" href="https://www.festweb.example/eventos/festival-mediterraneo/">
```

- **`<title>`:** distinto en cada página, con lo más importante al principio.
- **`description`:** una o dos frases que animen a entrar. No mejora la posición, pero suele aparecer bajo el título.
- **`canonical`:** si la misma página tiene varias direcciones, indica cuál es la principal.

Para que el enlace se vea bien al **compartirlo** en redes y mensajería se añaden las etiquetas Open Graph:

```html
<meta property="og:title" content="Festival Mediterráneo">
<meta property="og:description" content="14 de julio, junto al mar de Valencia.">
<meta property="og:image" content="https://www.festweb.example/assets/img/portadas/festival-mediterraneo-portada.jpg">
<meta property="og:image:alt" content="Recinto del festival en la playa al atardecer">
```

La dirección de la imagen debe ser **completa**, con `https://`.

## 9.3. Datos estructurados

Los **datos estructurados** explican al buscador qué es cada cosa, con el vocabulario de [schema.org](https://schema.org/Event). Se escriben en formato **JSON-LD** dentro del `<head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Festival Mediterráneo",
  "startDate": "2027-07-14T17:00:00+02:00",
  "location": {
    "@type": "Place",
    "name": "Recinto del festival",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Valencia",
      "addressCountry": "ES"
    }
  },
  "image": "https://www.festweb.example/assets/img/portadas/festival-mediterraneo-portada.jpg",
  "description": "Conciertos, teatro de calle y talleres junto al mar."
}
</script>
```

Con ellos, la página **puede** aparecer en resultados especiales con la fecha y el lugar. El buscador decide si los muestra. Todo lo que se declara debe estar también **visible** en la página. Se comprueba con la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results) de Google, que permite pegar el código.

## 9.4. Que el buscador pueda entrar

| Archivo o etiqueta { .table-full-container .table-cl-secundario .table-bg-principal } | Función { .table-cl-secundario .table-bg-principal } |
|---|---|
| `sitemap.xml` | Lista las páginas que queremos que se conozcan. |
| `robots.txt` | Indica qué zonas no debe recorrer el rastreador. |
| `<meta name="robots" content="noindex">` | Pide que esa página no aparezca en los resultados. |

```text
User-agent: *
Disallow: /pruebas/

Sitemap: https://www.festweb.example/sitemap.xml
```

!!! warning "`robots.txt` no protege nada"

    Es un archivo público y una petición de buena educación, no un candado. Lo privado se protege con usuario y contraseña. Además, si bloqueas una página en `robots.txt`, el rastreador no llega a leer su `noindex`.

    `robots.txt` solo funciona en la **raíz del dominio**. Si publicas en `usuario.github.io/festweb/`, el buscador no leerá el que pongas dentro de `festweb`.

!!! salto-pagina-pdf ""

## 9.5. Herramientas

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Lighthouse**, categoría **SEO** | Revisar lo básico: título, descripción, enlaces y posibilidad de rastreo. |
| **[PageSpeed Insights](https://pagespeed.web.dev/)** | Medir la velocidad de una página publicada. |
| **[Prueba de resultados enriquecidos](https://search.google.com/test/rich-results)** | Comprobar los datos estructurados. |
| **[Google Search Console](https://search.google.com/search-console/about)** | Saber cómo aparece **tu** web: qué busca la gente, qué páginas están indexadas y qué errores hay. |

La velocidad se resume en tres medidas, las **Core Web Vitals**:

| Medida { .table-full-container .table-cl-secundario .table-bg-principal } | Qué mide { .table-cl-secundario .table-bg-principal } | Objetivo { .table-cl-secundario .table-bg-principal } | Qué hemos hecho ya { .table-cl-secundario .table-bg-principal } |
|---|---|:---:|---|
| **LCP** | Cuándo se ve lo más grande. | 2,5 s o menos | Comprimir la portada y no ponerle `loading="lazy"`. |
| **INP** | Cuánto tarda en responder. | 200 ms o menos | Poco JavaScript. |
| **CLS** | Cuánto se mueve el contenido al cargar. | 0,1 o menos | `width` y `height` en las imágenes. |

Como los datos cambian con el tiempo, el SEO se trabaja como la accesibilidad: se mide, se corrige y **se vuelve a medir**.

!!! example "Práctica guiada · La ficha que encuentra Google"

    1. Revisa el `<title>` y la descripción de `evento.html` y añade las etiquetas Open Graph.
    2. Añade los datos estructurados y pega el código en la prueba de resultados enriquecidos. ¿Reconoce el evento? ¿Qué campos recomienda añadir?
    3. Ejecuta **Lighthouse** con las categorías **Accesibilidad** y **SEO**. Anota las dos notas.
    4. Cambia el texto de un enlace por «aquí» y elimina la descripción. Vuelve a medir: ¿cuál de los dos cambios afecta a las personas y cuál, al buscador?
    5. Deshaz los cambios del paso 4.

---

## Resumen de la sesión 3

- Las **herramientas automáticas** son rápidas, pero detectan solo una parte. Se usan al menos dos.
- Un resultado puede ser un **error**, algo **por revisar** o una **recomendación**. Una nota de 100 no certifica nada.
- Las pruebas manuales incluyen **teclado**, **zoom** al 200 % y al 400 %, **preferencias** del sistema y **lector de pantalla**.
- Se prueban **tareas** reales en combinaciones de navegador y tecnología, y se anotan los resultados.
- El **informe** indica alcance, referencia, método, resultados y conclusión. La **declaración** lo cuenta al público.
- Los buscadores dependen del mismo HTML con significado que los lectores de pantalla.
- Título, descripción, datos estructurados y `sitemap.xml` ayudan a que la página **se encuentre**.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. Lighthouse da un 100 en accesibilidad. ¿Puedes declarar que la página cumple el nivel AA?"

    No. Solo indica que las comprobaciones **automáticas** no han encontrado errores. Falta la revisión manual (apartado 7.3).

??? question "2. Todas las imágenes tienen `alt`, y en todas dice «foto». ¿Lo detecta siempre una herramienta?"

    No necesariamente. El atributo existe; si sirve o no lo decide una **persona** (apartados 7.1 y 7.3).

??? question "3. ¿Por qué WAVE no puede analizar desde su web una página abierta con Live Server?"

    Porque `localhost` solo existe en tu ordenador. Se usa la **extensión** del navegador o se publica la página (apartado 7.2).

??? question "4. Al 400 % de zoom aparece una barra de desplazamiento horizontal. ¿Es un error?"

    Sí, si el contenido podría reorganizarse en una columna (criterio 1.4.10). Se exceptúan los mapas o las tablas de datos (apartado 8.2).

??? question "5. En el modo de colores forzados, un botón se queda sin forma. ¿Cómo se evita?"

    Con un **borde** en CSS, aunque sea transparente: el sistema le dará color (apartado 8.3).

??? question "6. ¿Es mejor probar «pulsar el botón Teatro» o «averiguar a qué hora es el teatro de calle»?"

    La segunda. Es lo que la persona quiere **conseguir**, y muestra si la página ayuda a hacerlo (apartado 8.5).

??? question "7. ¿Por qué un buen `alt` ayuda también al buscador?"

    Porque el rastreador no ve la imagen: el texto le dice qué contiene (apartado 9.1).

??? question "8. Una carpeta con datos privados se incluye en `robots.txt` para que nadie la vea. ¿Qué ocurre?"

    Que no queda protegida, y además se publica su dirección. Hace falta una contraseña (apartado 9.4).

??? question "9. ¿Qué medida empeora si una imagen sin `width` ni `height` empuja el texto al cargar?"

    El **CLS**, que mide cuánto se mueve el contenido (apartado 9.5).

!!! salto-pagina-pdf ""
