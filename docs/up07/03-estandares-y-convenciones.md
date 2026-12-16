---
title: Estándares y convenciones
---

# 2. Estándares y convenciones

Nadie lee un manual antes de entrar en una web. Sabemos usarla porque se parece a las demás. Ese parecido se apoya en dos tipos de normas: las **escritas** y las **costumbres**.

## 2.1. Estándares: las normas escritas

Un **estándar web** es una especificación pública, acordada por un organismo, que explica cómo debe funcionar una tecnología.

| Organismo { .table-full-container .table-cl-secundario .table-bg-principal } | Qué publica { .table-cl-secundario .table-bg-principal } |
|---|---|
| **W3C** | CSS, WCAG, ARIA, SVG… |
| **WHATWG** | HTML y DOM. |
| **Ecma International** | ECMAScript, la base de JavaScript. |
| **ISO** | Normas internacionales, como la ISO 9241 sobre la interacción de las personas con los sistemas. |

¿Qué ganamos si los seguimos?

- **Para quien usa la web:** funciona igual en cualquier navegador y dispositivo. Un `<input type="date">` abre el calendario que esa persona ya conoce.
- **Para quien la mantiene:** cualquier profesional entiende el código.
- **Para el futuro:** el HTML estándar de hace veinte años se sigue viendo. Las páginas hechas con tecnologías propias de una empresa, como Flash, dejaron de funcionar.
- **Para la accesibilidad y los buscadores:** los dos dependen de un HTML con significado (UP06, apartados 4 y 9).

Se comprueban con los validadores de [HTML](https://validator.w3.org/nu/) y de [CSS](https://jigsaw.w3.org/css-validator/) del W3C. Un código válido no garantiza una página fácil de usar, pero evita que cada navegador «adivine» a su manera.

!!! example "Reinventar sale caro"

    Un selector de fecha propio, hecho con `<div>`, tiene que resolver el teclado, el móvil, los idiomas, los lectores de pantalla y los años bisiestos. `<input type="date">` ya lo hace. Solo merece la pena crear uno si el estándar **no cubre** una necesidad real.

!!! salto-pagina-pdf ""

## 2.2. Convenciones: las costumbres

Ninguna norma obliga a poner el logotipo arriba a la izquierda ni a que lleve al inicio. Lo esperamos porque casi todas las webs lo hacen.

Jakob Nielsen lo resumió en la llamada **ley de Jakob**: las personas pasan la mayor parte del tiempo en **otras** webs, así que esperan que la tuya funcione como las que ya conocen.

| Elemento { .table-full-container .table-cl-secundario .table-bg-principal } | Lo que esperamos { .table-cl-secundario .table-bg-principal } |
|---|---|
| Logotipo | Arriba, normalmente a la izquierda, y lleva al inicio. |
| Lupa | Buscar. |
| Carrito o bolsa | Ver lo que vamos a comprar, con el número de artículos. |
| Texto subrayado | Es un enlace. |
| Botón relleno junto a otro con borde | El relleno es la acción principal. |
| ✕ en una esquina | Cerrar, sin consecuencias. |
| Contacto y textos legales | En el pie. |

!!! tip "¿Y la creatividad?"

    Sé original en lo que **cuentas**: las fotografías, los textos, los colores. Sé previsible en cómo se **maneja**. Un menú que sorprende es un menú que hay que aprender.

## 2.3. Consistencia dentro de la propia web

Una web debe parecerse a las demás y, sobre todo, **a sí misma**:

- La misma acción se llama siempre igual. Si en una página pone «Comprar», en otra no puede poner «Adquirir» y en otra «Conseguir entrada».
- El mismo color significa lo mismo.
- Las fechas, los precios y las horas tienen un único formato.
- El menú está siempre en el mismo lugar y en el mismo orden.

Es para lo que sirven la guía de estilo (UP01) y los componentes reutilizables (UP02): la consistencia no depende de acordarse.

## 2.4. Cuándo romper una convención

A veces hay una solución mejor. Antes de salirse de lo habitual, conviene responder que sí a las tres preguntas:

1. ¿Resuelve un problema que la solución conocida **no** resuelve?
2. ¿Se entiende **sin explicarla**?
3. ¿Lo hemos comprobado **con personas**?

!!! example "Práctica guiada · Tres webs, las mismas costumbres"

    1. Abre tres webs que vendan entradas o reservas.
    2. Busca en cada una el **buscador**, el **carrito** o la reserva, el **acceso** a la cuenta y el **contacto**. ¿Dónde están?
    3. Haz una tabla con lo que coincide en las tres. Esa es la convención de ese tipo de web.
    4. ¿Alguna se sale de lo habitual? ¿Ayuda o confunde?
    5. Pasa la portada de una de ellas por el validador de HTML. ¿Los errores que aparecen afectan a quien la usa?
    6. Revisa tu FestWeb: ¿llamas siempre igual a las mismas cosas?

!!! salto-pagina-pdf ""
