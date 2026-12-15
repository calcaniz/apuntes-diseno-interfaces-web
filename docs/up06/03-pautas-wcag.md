---
title: Las pautas WCAG
---

# 2. Las pautas WCAG

Las **WCAG** (*Web Content Accessibility Guidelines*, pautas de accesibilidad para el contenido web) son el estándar internacional. Las publica el **W3C**, el mismo organismo que define CSS.

La versión vigente es la **WCAG 2.2**. Cada versión conserva lo anterior y añade criterios, así que cumplir la 2.2 es cumplir también la 2.1. Las WCAG 3.0 todavía son un borrador: se pueden leer, pero no sirven para declarar que una web cumple.

## 2.1. De los principios a los criterios

Las pautas se organizan en tres niveles de detalle:

1. **4 principios:** qué debe ser la página.
2. **13 pautas:** los objetivos de cada principio.
3. **86 criterios de conformidad:** lo que se comprueba. Cada uno se cumple o no se cumple.

![Los cuatro principios de las WCAG: perceptible, operable, comprensible y robusto, cada uno con su pregunta y un ejemplo](../assets/up06/principios-wcag.svg){ .imagen-contenido }

El número de un criterio indica dónde está. En el **1.4.3 Contraste (mínimo)**, el 1 es el principio (perceptible), el 4 es la pauta (distinguible) y el 3, el criterio.

!!! salto-pagina-pdf ""

## 2.2. Los cuatro principios

| Principio { .table-full-container .table-cl-secundario .table-bg-principal } | Pregunta { .table-cl-secundario .table-bg-principal } | Criterios que más usaremos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **1. Perceptible** | ¿Puede percibirse con distintos sentidos? | 1.1.1 Contenido no textual · 1.2.2 Subtítulos · 1.3.1 Información y relaciones · 1.4.3 Contraste · 1.4.10 Reajuste |
| **2. Operable** | ¿Puede manejarse de distintas formas? | 2.1.1 Teclado · 2.2.2 Pausar, detener, ocultar · 2.4.1 Evitar bloques · 2.4.7 Foco visible · 2.5.8 Tamaño del objetivo |
| **3. Comprensible** | ¿Se entiende lo que dice y lo que hace? | 3.1.1 Idioma de la página · 3.3.1 Identificación de errores · 3.3.2 Etiquetas o instrucciones |
| **4. Robusto** | ¿Lo interpretan bien distintos programas? | 4.1.2 Nombre, función, valor · 4.1.3 Mensajes de estado |

!!! salto-pagina-pdf ""

## 2.3. Los niveles de conformidad

Cada criterio tiene un nivel, según lo grave que es incumplirlo y lo que cuesta aplicarlo:

| Nivel { .table-full-container .table-cl-secundario .table-bg-principal } | Criterios { .table-cl-secundario .table-bg-principal } | Qué significa { .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|---|
| **A** | 31 | Lo imprescindible. Si falla, hay personas que no pueden usar la página. | Funciona con teclado. |
| **AA** | 24 | Elimina las barreras importantes. Es el que exigen las normas. | Contraste de 4,5:1. |
| **AAA** | 31 | El más alto. No se pide para una web entera, porque algunos contenidos no pueden cumplirlo. | Contraste de 7:1. |

Los niveles **se suman**. Para cumplir el nivel AA hay que cumplir los 31 criterios A **y** los 24 AA: **55 en total**. Un solo criterio A incumplido impide declarar cualquier nivel.

!!! info "¿Y las prioridades 1, 2 y 3?"

    Las WCAG 1.0, de 1999, no hablaban de criterios sino de **puntos de verificación**, con prioridad 1, 2 o 3. Todavía aparecen en documentos y herramientas antiguas. La equivalencia es sencilla: cumplir la prioridad 1 daba el nivel **A**; la 1 y la 2, el **AA**; las tres, el **AAA**.

!!! salto-pagina-pdf ""

## 2.4. Qué significa «cumplir»

Decir que una página es conforme con las WCAG 2.2 en nivel AA exige cinco cosas:

1. Cumple **todos** los criterios A y AA, o tiene una versión alternativa que los cumple.
2. Los cumple la **página completa**, no solo una parte.
3. Los cumple el **proceso completo**: no sirve una ficha accesible si el pago no lo es.
4. Las tecnologías utilizadas funcionan con las tecnologías de apoyo.
5. Lo que no es accesible **no impide** usar el resto. Por ejemplo, un vídeo que suena solo tapa la voz del lector de pantalla.

Por eso, una frase como «la web es accesible al 90 %» no significa nada en las WCAG. Se indica **qué** se ha revisado, con qué **versión**, en qué **nivel** y qué criterios fallan.

!!! salto-pagina-pdf ""

## 2.5. Lo que añadió la versión 2.2

Son nueve criterios nuevos. Estos son los seis de nivel A y AA:

| Criterio { .table-full-container .table-cl-secundario .table-bg-principal } | Nivel { .table-cl-secundario .table-bg-principal } | Qué pide { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|
| **2.4.11** Foco no oculto (mínimo) | AA | Una cabecera fija no puede tapar del todo el elemento con el foco. |
| **2.5.7** Movimientos de arrastre | AA | Lo que se arrastra puede hacerse también pulsando. |
| **2.5.8** Tamaño del objetivo (mínimo) | AA | Lo que se pulsa mide al menos `24 × 24 px` o tiene espacio alrededor. |
| **3.2.6** Ayuda coherente | A | Si hay ayuda o contacto, está en el mismo orden en todas las páginas. |
| **3.3.7** Entrada redundante | A | No se vuelve a pedir un dato ya escrito en el mismo proceso. |
| **3.3.8** Autenticación accesible (mínimo) | AA | Para entrar no es obligatorio memorizar ni resolver un acertijo: se puede pegar la contraseña. |

También desapareció el 4.1.1, que pedía un código sin ciertos errores: los navegadores actuales ya los resuelven. Validar el HTML sigue siendo útil, porque muchos errores de código acaban en un fallo de accesibilidad.

!!! salto-pagina-pdf ""

## 2.6. Cómo se lee un criterio

La [guía rápida de las WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) (en inglés) permite filtrar los criterios por nivel y por tema. Para cada uno ofrece:

- **El texto del criterio**, con sus excepciones.
- **Técnicas suficientes** (*sufficient*): formas conocidas de cumplirlo.
- **Técnicas recomendables** (*advisory*): van más allá.
- **Fallos** (*failures*): ejemplos que lo incumplen con seguridad.

!!! example "Práctica guiada · Leer tres criterios"

    1. Abre la guía rápida. En los filtros, deja marcados solo los niveles **A** y **AA**.
    2. Busca los criterios **1.1.1**, **2.4.4** y **2.5.8**.
    3. De cada uno, anota: principio, nivel, qué pide con **tus palabras** y una excepción, si la tiene.
    4. Lee un **fallo** de cada uno y busca si ocurre en tu `evento.html`.
    5. ¿Cuál de los tres puede comprobar un programa y cuál necesita que decida una persona?

!!! salto-pagina-pdf ""
