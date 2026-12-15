---
title: Por qué diseñar una web accesible
---

# 1. Por qué diseñar una web accesible

!!! abstract "Sesión 1 · Reconocer y analizar"

    **Apartados:** 1. Por qué diseñar una web accesible · 2. Las pautas WCAG · 3. Errores frecuentes y prioridades

    **Al terminar la sesión serás capaz de:**

    - Explicar a quién afecta una barrera web y por qué hay que eliminarla.
    - Relacionar cada persona con la tecnología que utiliza.
    - Interpretar un criterio de las WCAG y su nivel.
    - Analizar una página y localizar sus errores más frecuentes.
    - Ordenar esos errores por prioridad.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Una web es **accesible** cuando cualquier persona puede percibirla, entenderla y utilizarla, con la tecnología que necesite. Lo vimos como idea en la UP01 (apartado 1.3); ahora aprenderemos a conseguirlo y a comprobarlo.

## 1.1. La barrera está en la página

Una persona ciega puede comprar una entrada por Internet sin ayuda. Si no lo consigue porque el botón es una imagen sin texto, el problema no es su ceguera: es el **botón**. Cada decisión de diseño crea una barrera o la evita.

| Situación { .table-full-container .table-cl-secundario .table-bg-principal } | Barrera en FestWeb { .table-cl-secundario .table-bg-principal } | Solución { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| No ve la pantalla. | Las fotografías no tienen texto alternativo. | `alt` que explica lo que aportan. |
| Ve poco o no distingue algunos colores. | El texto gris claro no se lee; los errores solo se marcan en rojo. | Contraste suficiente, y un texto además del color. |
| No puede usar el ratón. | El filtro no responde al teclado. | Botones reales y foco visible. |
| No oye. | El tráiler no tiene subtítulos. | Subtítulos y transcripción. |
| Le cuesta leer o concentrarse. | Frases largas, animaciones constantes, instrucciones confusas. | Lenguaje claro, pausa y pasos cortos. |

## 1.2. Permanente, temporal o situacional

La misma solución ayuda a personas en circunstancias muy distintas:

| Permanente { .table-full-container .table-cl-secundario .table-bg-principal } | Temporal { .table-cl-secundario .table-bg-principal } | Situacional { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Una persona con un solo brazo. | Alguien con el brazo escayolado. | Quien lleva un bebé en brazos. |
| Una persona sorda. | Alguien con otitis. | Quien ve el tráiler en el autobús sin auriculares. |
| Una persona con baja visión. | Alguien recién operado de la vista. | Quien mira el móvil a pleno sol. |

No hablamos de pocas personas. La Organización Mundial de la Salud calcula que **una de cada seis** en el mundo vive con una discapacidad importante, y la mayoría de nosotros tendremos limitaciones al envejecer.

!!! salto-pagina-pdf ""

## 1.3. Con qué se navega

Las **tecnologías de apoyo** son programas o aparatos que adaptan el ordenador o el móvil:

| Tecnología { .table-full-container .table-cl-secundario .table-bg-principal } | Qué hace { .table-cl-secundario .table-bg-principal } | Qué necesita de nuestra página { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Lector de pantalla** | Lee en voz alta o envía el texto a una línea braille. | HTML con significado y textos alternativos. |
| **Ampliador o zoom** | Agranda una parte de la pantalla. | Un diseño que se reorganice sin cortar el texto. |
| **Teclado o pulsador** | Recorre los elementos uno a uno. | Un orden lógico y un foco visible. |
| **Control por voz** | Pulsa lo que se nombra: «clic en Comprar». | Que el nombre del botón sea el texto que se ve. |
| **Ajustes del sistema** | Más contraste, menos movimiento, letra mayor. | Que respetemos esas preferencias. |

## 1.4. Qué obliga la ley

En España hay dos normas principales:

- **Real Decreto 1112/2018:** afecta a las webs y aplicaciones del **sector público**. Deben ser accesibles, publicar una **declaración de accesibilidad** y ofrecer una forma de comunicar problemas.
- **Ley 11/2023:** incorpora la directiva europea de accesibilidad y afecta a determinados productos y servicios **privados** dirigidos a consumidores, como la banca, el transporte de viajeros o el **comercio electrónico**. Se aplica desde el 28 de junio de 2025. Las microempresas que prestan servicios están exentas de estos requisitos.

¿Cómo se demuestra que se cumple? La referencia técnica europea es la norma **EN 301 549**, que para las webs recoge los criterios de las **WCAG**. Su versión 3.2.1 exige las WCAG 2.1 en nivel AA, y la 4.1.1, publicada en septiembre de 2026, incorpora las WCAG 2.2.

!!! question "Piénsalo"

    FestWeb vende entradas por Internet a cualquier persona. ¿Le afecta alguna de las dos normas? ¿Cambiaría la respuesta si la empresa tuviera cinco trabajadores?

Aunque la ley no obligue, hay otras razones: más personas pueden comprar, la página se usa mejor en el móvil, el código es más fácil de mantener y los buscadores la entienden mejor (apartado 9).

!!! example "Práctica guiada · Diez minutos sin ratón"

    1. Abre la web de un festival, un teatro o un cine que conozcas.
    2. Deja el ratón a un lado. Usa **Tabulador**, **Mayús + Tabulador**, **Intro**, **Espacio** y las flechas.
    3. Intenta llegar a la ficha de un evento y al botón de compra. **No completes la compra.**
    4. Anota: ¿se ve siempre dónde estás?, ¿cuántas veces has pulsado el tabulador?, ¿has quedado atrapado en algún sitio?
    5. Vuelve a empezar con el zoom del navegador al **200 %**. ¿Se corta algo?
    6. Describe la peor barrera que hayas encontrado y di a qué personas afecta.

!!! salto-pagina-pdf ""
