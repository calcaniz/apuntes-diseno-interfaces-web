---
title: Color y tipografía
---

# 7. Color y tipografía

El color y la tipografía son las dos decisiones visuales que más se notan en una web. Elegirlos no es cuestión de gustos: un color mal elegido puede hacer que un texto no se lea o que un botón pase desapercibido, y una tipografía inadecuada puede cansar la vista en pocos minutos.

En este apartado aprenderemos a construir la paleta y la escala tipográfica de FestWeb con criterios que se pueden justificar: legibilidad, accesibilidad y coherencia.

## 7.1. Cómo se describe un color

Cualquier color se puede describir con tres propiedades:

- **Tono (*hue*):** la familia del color, su posición en el círculo cromático: rojo, naranja, verde, azul… Se mide en grados, de `0°` a `360°`.
- **Saturación:** la intensidad. Al `100 %` es un color puro y vivo; al `0 %` es un gris.
- **Luminosidad:** la cantidad de luz. Al `0 %` es negro y al `100 %`, blanco.

Estas tres propiedades son justamente las del modelo de color **HSL** de CSS, que veremos en la UP02. Es muy práctico para diseñar, porque para crear una versión más clara u oscura de un color basta con cambiar la luminosidad:

```css
--color-secundario:        hsl(215 77% 57%);   /* #3B82E6 */
--color-secundario-oscuro: hsl(215 77% 40%);   /* #1759B5: mismo tono, más oscuro */
```

## 7.2. Armonías de color

Las **armonías** son combinaciones de tonos que funcionan bien juntas porque guardan una relación en el círculo cromático:

| Armonía { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo se construye { .table-cl-secundario .table-bg-principal } | Efecto { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Monocromática** | Un solo tono con distintas saturaciones y luminosidades. | Ordenada y elegante. Hay que vigilar que haya contraste suficiente. |
| **Análoga** | Tonos vecinos en el círculo: azul, azul cian y verde azulado. | Armoniosa y tranquila. |
| **Complementaria** | Tonos opuestos en el círculo: azul y naranja. | Mucho contraste. Ideal para que una llamada a la acción destaque. |
| **Triádica** | Tres tonos separados por igual: rojo, amarillo y azul. | Viva y equilibrada si uno de los tres domina. |

La paleta de FestWeb es casi **análoga**: tres azules (cian, azul y azul oscuro) con un amarillo y un verde oliva como contrapunto.

![Círculo cromático con las cuatro armonías: monocromática, análoga, complementaria y triádica](../assets/up01/armonias-color.svg){ .imagen-contenido }

## 7.3. La paleta funcional

En una interfaz cada color tiene un **trabajo**. Antes de elegir colores hay que decidir qué funciones necesitamos:

- **Colores neutros:** fondos, superficies de tarjetas, bordes y textos. Son la base de la pantalla y ocupan la mayor parte.
- **Color principal:** el color de la marca. Aparece en la cabecera, en los elementos destacados y en los botones principales.
- **Color secundario:** acompaña al principal en elementos de apoyo: iconos, enlaces, detalles.
- **Color de acento:** se reserva para muy pocos elementos que deben llamar la atención.
- **Colores semánticos:** comunican el estado del sistema: verde para éxito, rojo para error, amarillo para advertencia, azul para información.

Una forma sencilla de repartirlos es la **regla 60-30-10**: aproximadamente un **60 %** de la pantalla para los neutros, un **30 %** para el principal y el secundario, y un **10 %** para el acento. Si el acento ocupa más, deja de destacar.

!!! example "La paleta de FestWeb"

    | Función { .table-full-container .table-cl-secundario .table-bg-principal } | Color { .table-cl-secundario .table-bg-principal } | Valor { .table-cl-secundario .table-bg-principal } |
    |---|---|---|
    | Principal | Azul cian | `#50C9E9` |
    | Secundario | Azul | `#3B82E6` |
    | Fondo (neutro) | Azul muy claro | `#C6D8FF` |
    | Superficie (neutro) | Blanco | `#FFFFFF` |
    | Texto | Azul oscuro | `#213FC2` |
    | Acento | Verde oliva | `#A3A313` |
    | Advertencia (semántico) | Amarillo | `#E8B718` |

    Estos son los colores que convertiremos en variables CSS en la UP02.

!!! warning "El color nunca debe ser la única pista"

    Aproximadamente uno de cada doce hombres y una de cada doscientas mujeres tienen alguna dificultad para distinguir colores. Si un campo con error solo se marca en rojo, muchas personas no lo verán. Acompaña siempre el color con un texto o un icono: un borde rojo **y** el mensaje «Introduce un correo válido».

## 7.4. Contraste y accesibilidad

El **contraste** es la diferencia de luminosidad entre un texto o un elemento y su fondo. Si es insuficiente, el texto no se lee bien, sobre todo para las personas con baja visión o cuando se usa el móvil a pleno sol.

Las pautas de accesibilidad **WCAG** lo miden con una **relación de contraste**, que va de `1:1` (mismo color, contraste nulo) a `21:1` (negro sobre blanco), y fijan estos mínimos:

| Elemento { .table-full-container .table-cl-secundario .table-bg-principal } | Nivel AA (mínimo exigido) { .table-cl-secundario .table-bg-principal } | Nivel AAA (reforzado) { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|
| **Texto normal** | 4,5:1 | 7:1 |
| **Texto grande** | 3:1 | 4,5:1 |
| **Componentes y gráficos**: bordes de campos, iconos, indicador de foco | 3:1 | — |

Se considera **texto grande** el que mide al menos `24 px`, o `18,66 px` si está en negrita. Para los componentes no existe nivel AAA: basta con 3:1.

!!! example "Práctica guiada · Comprobar el contraste de la paleta de FestWeb"

    1. Abre el [verificador de contraste de WebAIM](https://webaim.org/resources/contrastchecker/).
    2. Escribe `#FFFFFF` en **Foreground Color** (texto) y `#50C9E9` en **Background Color** (fondo). Anota la relación de contraste (*Contrast Ratio*) y qué niveles cumple (*Pass*) y cuáles no (*Fail*).
    3. Repite con estas combinaciones y completa una tabla:

        | Texto | Fondo |
        |---|---|
        | `#213FC2` | `#50C9E9` |
        | `#213FC2` | `#C6D8FF` |
        | `#FFFFFF` | `#213FC2` |
        | `#213FC2` | `#FFFFFF` |

    4. Responde: ¿se puede escribir texto blanco sobre el color principal?, ¿y texto azul oscuro? ¿En qué condiciones?
    5. Comprueba lo mismo en el navegador. Abre las herramientas de desarrollo (`F12`), selecciona cualquier texto en la pestaña **Elementos** y haz clic en el cuadradito de color de la propiedad `color` en el panel **Estilos**: el selector de color muestra su contraste con el fondo.

    Descubrirás que el color principal de FestWeb es demasiado claro para llevar texto blanco y que el azul oscuro sobre él solo cumple para texto grande. Por eso, en FestWeb, el texto normal irá en azul oscuro sobre el fondo o sobre blanco.

## 7.5. Tipografía

En una web, casi toda la información llega a través del texto. Por eso la tipografía es la herramienta de comunicación más importante de la interfaz.

### Familias tipográficas

| Familia { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo es { .table-cl-secundario .table-bg-principal } | Uso en pantalla { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Sans serif** (palo seco) | Sin remates en los extremos de las letras. | Textos de la interfaz y textos largos. Es la más habitual en la web. |
| **Serif** (con remates) | Con pequeños remates en los extremos. | Títulos o webs editoriales. Transmite tradición y elegancia. |
| **Monoespaciada** | Todas las letras ocupan el mismo ancho. | Código fuente y datos que deben alinearse. |
| **Display o decorativa** | Mucha personalidad. | Solo títulos grandes y logotipos; nunca textos largos ni botones. |

FestWeb usa **Poppins**, una sans serif geométrica, redondeada y cercana, que encaja con el tono alegre de un portal de festivales. Se puede descargar o enlazar gratis desde [Google Fonts](https://fonts.google.com/specimen/Poppins).

### La escala tipográfica

La jerarquía visual del texto se construye con una **escala tipográfica**: un conjunto cerrado de tamaños, pesos e interlineados, uno para cada nivel de texto. Así nadie inventa tamaños nuevos en cada página.

| Nivel { .table-full-container .table-cl-secundario .table-bg-principal } | Etiqueta { .table-cl-secundario .table-bg-principal } | Tamaño { .table-cl-secundario .table-bg-principal } | Peso { .table-cl-secundario .table-bg-principal } | Interlineado { .table-cl-secundario .table-bg-principal } |
|---|:---:|---|---|:---:|
| Título principal | `h1` | 2–3 rem (32–48 px) | 700 (bold) | 1,1–1,2 |
| Subtítulo | `h2` | 1,5–2 rem (24–32 px) | 600–700 | 1,2–1,3 |
| Título de tarjeta | `h3` | 1,25–1,5 rem (20–24 px) | 600 (semibold) | 1,3–1,4 |
| Texto | `p` | 1 rem (16 px) | 400 (regular) | 1,5–1,6 |
| Texto secundario | `small` | 0,875 rem (14 px) | 400 | 1,4–1,5 |
| Botones y etiquetas | `button`, `label` | 0,875–1 rem (14–16 px) | 500–600 | 1–1,2 |

La unidad `rem` es relativa al tamaño de letra del navegador (normalmente `16 px`). La veremos en la UP02.

### Reglas básicas

1. **Dos familias como máximo:** una para títulos y otra para el texto, o la misma para todo con distintos pesos, como FestWeb.
2. **Texto de al menos `16 px`** en el cuerpo de la página.
3. **Interlineado de 1,5** en los textos largos: facilita pasar de una línea a la siguiente.
4. **Líneas de entre 45 y 75 caracteres:** las líneas demasiado largas cansan y hacen perder el renglón.
5. **Alinear el texto a la izquierda**, sin justificar: el texto justificado crea huecos irregulares entre palabras.

---

## Resumen de la sesión 3

- El diseño visual es el **lenguaje no verbal** de la interfaz: une estética y funcionalidad para comunicar.
- La composición se apoya en el **equilibrio**, la **alineación**, la **proximidad** y la **repetición**.
- La **jerarquía visual** se crea con el tamaño, el contraste, la posición y el **espacio en blanco**.
- Cada color de la paleta tiene una **función**: neutros, principal, secundario, acento y semánticos, repartidos aproximadamente en un **60-30-10**.
- El texto normal necesita un **contraste mínimo de 4,5:1** (WCAG AA); el texto grande y los componentes, de **3:1**. El color nunca debe ser la única pista.
- Se usan **dos familias tipográficas como máximo** y una **escala tipográfica** cerrada, con texto de al menos `16 px` e interlineado de 1,5.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. En un formulario, cada etiqueta está a la misma distancia del campo de arriba que del de abajo. ¿Qué principio se incumple y qué problema causa?"

    El de proximidad: no se sabe a qué campo pertenece cada etiqueta. La etiqueta debe estar más cerca de su propio campo (apartado 6.2).

??? question "2. Nombra cuatro herramientas para destacar el botón «Comprar entradas» sobre el resto de la ficha del evento."

    Darle más tamaño, rellenarlo con un color de alto contraste, colocarlo en una posición visible y rodearlo de espacio en blanco (apartado 6.3).

??? question "3. Al hacer la prueba del desenfoque en una web, todos los bloques parecen iguales y no se distingue ningún botón. ¿Qué error de composición tiene?"

    Falta de jerarquía: todo tiene el mismo peso visual, así que nada destaca (apartados 6.3 y 6.5).

??? question "4. Según la regla 60-30-10, ¿qué ocurre si el color de acento se usa en la mitad de los elementos de la página?"

    Que deja de destacar. El acento solo funciona si se reserva para muy pocos elementos, alrededor del 10 % (apartado 7.3).

??? question "5. Un campo con error se marca solo con un borde rojo. ¿Qué problema tiene y cómo se soluciona?"

    Las personas que no distinguen bien los colores pueden no verlo. Hay que añadir un mensaje de texto o un icono que explique el error (apartado 7.3).

??? question "6. Un texto de 16 px tiene un contraste de 4,26:1 con su fondo. ¿Cumple el nivel AA? ¿Y si el texto midiera 24 px?"

    A 16 px no cumple, porque el texto normal necesita 4,5:1. A 24 px sí, porque es texto grande y basta con 3:1 (apartado 7.4).

??? question "7. ¿Qué tipo de familia tipográfica usarías para el texto de los botones de FestWeb? ¿Y para mostrar fragmentos de código?"

    Una sans serif para los botones, por su legibilidad en pantalla, y una monoespaciada para el código (apartado 7.5).

??? question "8. Un compañero propone usar cuatro tipografías distintas en FestWeb para que «tenga más personalidad». ¿Qué le responderías?"

    Que no se deben usar más de dos familias: demasiadas tipografías rompen la coherencia y la jerarquía visual. La personalidad se puede conseguir con una buena familia y sus distintos pesos (apartado 7.5).
