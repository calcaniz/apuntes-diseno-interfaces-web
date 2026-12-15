---
title: Verificar con herramientas
---

# 7. Verificar con herramientas

!!! abstract "Sesión 3 · Verificar y posicionar"

    **Apartados:** 7. Verificar con herramientas · 8. Probar con teclado, zoom y lectores de pantalla · 9. Visibilidad en los buscadores

    **Al terminar la sesión serás capaz de:**

    - Analizar una página con varias herramientas externas e interpretar sus resultados.
    - Distinguir un error seguro de un aviso que debe revisar una persona.
    - Probar una página con teclado, zoom y lector de pantalla en distintos navegadores.
    - Redactar un informe y declarar el nivel alcanzado.
    - Preparar una página para que los buscadores la entiendan y la muestren bien.

    **Tiempo orientativo:** 1 h 45 min de lectura y práctica guiada.

Para afirmar que una página cumple un nivel hay que **comprobarlo**. Se hace en dos partes: primero, herramientas automáticas, que son rápidas; después, pruebas manuales, que encuentran lo que las herramientas no ven.

## 7.1. Qué puede decidir un programa

| Un programa comprueba… { .table-full-container .table-cl-secundario .table-bg-principal } | …pero no sabe { .table-cl-secundario .table-bg-principal } |
|---|---|
| si la imagen tiene `alt`. | si ese `alt` describe la imagen. |
| si hay un `h1`. | si el título dice de qué trata la página. |
| si el campo tiene etiqueta. | si la etiqueta se entiende. |
| el contraste de un texto sobre un color. | a veces, el de un texto sobre una fotografía. |
| si un elemento puede recibir el foco. | si el orden tiene sentido. |

Las herramientas detectan **solo una parte** de los problemas. Un resultado sin errores significa «no he encontrado ninguno», no «la página es accesible».

## 7.2. Las herramientas

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Dónde se usa { .table-cl-secundario .table-bg-principal } | Qué aporta { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **[WAVE](https://wave.webaim.org/)** | Web y extensión del navegador | Marca los errores **sobre la propia página**. Ideal para empezar. |
| **[axe DevTools](https://www.deque.com/axe/devtools/)** | Extensión del navegador | Muy fiable: señala pocos falsos errores y explica cada uno. |
| **Lighthouse** | Herramientas de desarrollo de Chrome | Nota de 0 a 100 en accesibilidad, rendimiento, buenas prácticas y SEO. |
| **[TAW](https://www.tawdis.net/)** | Web | Analiza una dirección y clasifica los resultados por principios de las WCAG. En español. |
| **[Validador del W3C](https://validator.w3.org/nu/)** | Web | Encuentra errores de HTML, como un `id` repetido. |
| **[Accessibility Insights](https://accessibilityinsights.io/)** | Extensión del navegador | Guía paso a paso las comprobaciones manuales. |

!!! info "Tu página todavía no está publicada"

    Las herramientas que piden una dirección web no pueden abrir `localhost`. Usa las **extensiones**, que analizan la pestaña abierta, o publica la página en GitHub Pages.

!!! salto-pagina-pdf ""

## 7.3. Interpretar los resultados

No todos los avisos son iguales:

- **Error** (*violation*, *error*): incumple un criterio. Se corrige.
- **Por revisar** (*needs review*, *alert*): el programa duda. Decide una persona.
- **Recomendación** (*best practice*): mejora la página, pero no es obligatorio.

Para cada uno, sigue siempre los mismos pasos:

1. **Localiza** el elemento en la página y en el código.
2. **Lee** qué criterio señala y búscalo en la guía rápida.
3. **Comprueba** si es un problema real. A veces es un falso positivo.
4. **Corrige** en el origen y **vuelve a analizar**.

!!! warning "Un 100 en Lighthouse no es un certificado"

    La nota resume solo las comprobaciones automáticas. Una página con `alt="foto"` en todas sus imágenes puede sacar un 100. Además, la nota no indica un nivel A o AA.

Conviene usar **dos herramientas** distintas: cada una detecta cosas que la otra no.

!!! salto-pagina-pdf ""

## 7.4. El informe

Los resultados se recogen en un documento que otra persona pueda entender y repetir:

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Contenido { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Alcance** | Qué páginas se han revisado y por qué. |
| **Referencia** | WCAG 2.2, nivel AA. |
| **Método** | Herramientas, navegadores y tecnologías, con su versión y la fecha. |
| **Resultados** | Cada error: criterio, dónde está, a quién afecta, prioridad y solución. |
| **Conclusión** | Qué nivel se cumple y qué falta. |

Un resultado bien descrito permite corregirlo sin preguntar:

> **1.4.3 Contraste (AA) · Importante.** En `evento.html`, la fecha de las tarjetas (`.tarjeta-evento__datos`) tiene un contraste de 3,2:1 y necesita 4,5:1. Afecta a personas con baja visión. **Solución:** usar `--color-texto`.

## 7.5. La declaración de accesibilidad

Es la página donde una organización cuenta, en lenguaje claro, en qué situación está su web. El sector público debe publicarla; para los demás, es una buena práctica. Incluye:

1. El compromiso y la norma que se sigue.
2. La situación: **conforme**, **parcialmente conforme** o **no conforme**.
3. El contenido que no es accesible, el motivo y la alternativa.
4. La fecha y el método de la evaluación.
5. Una forma de **contacto** para comunicar problemas.

Reconocer lo que falta, con una alternativa, es más útil que afirmar que todo está perfecto.

!!! example "Práctica guiada · Dos herramientas, una página"

    1. Instala las extensiones **WAVE** y **axe DevTools** en tu navegador.
    2. Analiza tu `evento.html` con las dos. Anota cuántos errores y cuántos avisos por revisar da cada una.
    3. ¿Coinciden? Busca un resultado que aparezca solo en una de ellas.
    4. Elige un error, sigue los cuatro pasos del apartado 7.3 y redáctalo como en el ejemplo del informe.
    5. Cambia a propósito un `alt` por `alt="foto"` y repite el análisis. ¿Lo detecta alguna?
    6. Valida el HTML en el validador del W3C, con la opción de **subir archivo** (*file upload*).

!!! salto-pagina-pdf ""
