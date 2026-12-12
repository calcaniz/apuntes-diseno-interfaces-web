---
title: Diseño centrado en el usuario
---

# 3. Diseño centrado en el usuario

!!! abstract "Sesión 2 · El usuario y la información"

    **Apartados:** 3. Diseño centrado en el usuario · 4. Arquitectura de la información · 5. Diagrama jerárquico y mapa de navegación

    **Al terminar la sesión serás capaz de:**

    - Definir el objetivo principal y los objetivos secundarios de una web.
    - Crear un arquetipo de usuario a partir de datos reales.
    - Aplicar las fases del Design Thinking a un problema de diseño.
    - Elaborar un inventario de contenidos y organizar un card sorting.
    - Dibujar el diagrama jerárquico y el mapa de navegación de una web con diagrams.net.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada.

Uno de los errores más frecuentes al crear una web es diseñarla según los **gustos de quien la programa** o según la lista de deseos del cliente: «quiero un vídeo en la portada», «pon el menú a la derecha, que queda original». El resultado puede ser muy vistoso, pero si no responde a lo que necesitan las personas que la van a usar, fracasará.

El **diseño centrado en el usuario (DCU)** propone justo lo contrario: poner a las personas usuarias, con sus necesidades, sus limitaciones y su contexto, en el centro de **todas** las fases del proyecto. La idea de fondo es sencilla: la web debe adaptarse a cómo piensan las personas, y no obligarlas a pensar como el programador.

## 3.1. Los objetivos de la web

Toda web existe para algo. Antes de diseñar hay que escribir sus objetivos, porque de ellos dependerá qué ocupa el lugar más visible de cada pantalla.

- **Objetivo principal:** la razón de ser de la web. Debe ser concreto y medible.
- **Objetivos secundarios:** metas que aportan valor sin estorbar al principal.

!!! example "Objetivos de FestWeb"

    - **Principal:** que las personas encuentren un evento que les interese y compren su entrada. Se mide con el número de entradas vendidas.
    - **Secundarios:** que se registren para recibir novedades, que guarden eventos en favoritos y que compartan los eventos en redes sociales.

    Como la compra es el objetivo principal, el botón «Comprar entradas» será el elemento más destacado de la ficha de cada evento. El de compartir existirá, pero con mucho menos peso visual.

## 3.2. Las personas usuarias

Una web no puede diseñarse «para todo el mundo»: lo que facilita la vida a unas personas puede molestar a otras. Lo primero es reconocer los distintos tipos de usuarios:

- **Usuarios ocasionales o novatos:** entran de vez en cuando. Necesitan pocas opciones, textos claros y una interfaz que los guíe paso a paso.
- **Usuarios frecuentes o expertos:** entran a menudo y conocen la web. Valoran la rapidez: atajos, filtros avanzados, más información en menos espacio.

Para no diseñar pensando en un usuario imaginario e idealizado se crean **arquetipos**, también llamados ***personas***: perfiles ficticios, pero construidos con datos reales obtenidos de encuestas, entrevistas o estadísticas de uso. Un arquetipo recoge:

- **Datos y contexto:** edad, ocupación, dispositivo que usa y dónde lo usa.
- **Objetivo:** qué quiere conseguir en la web.
- **Frustraciones:** qué le molesta de las webs que usa ahora. En inglés se llaman *pain points*.

!!! example "Arquetipo de FestWeb · Lucía"

    | Ficha { .table-full-container .table-cl-secundario .table-bg-principal } | Lucía, 22 años { .table-cl-secundario .table-bg-principal } |
    |---|---|
    | **Contexto** | Estudiante universitaria. Consulta eventos desde el móvil, casi siempre en el autobús y con poca cobertura. |
    | **Objetivo** | Encontrar conciertos baratos para el fin de semana y comprar la entrada en menos de dos minutos. |
    | **Frustraciones** | Webs que tardan en cargar, precios que no aparecen hasta el último paso y formularios que la obligan a registrarse antes de comprar. |

    Lucía nos da decisiones de diseño concretas: el precio debe verse en la tarjeta del evento, las imágenes deben estar optimizadas y debe poder comprarse sin crear una cuenta.

Una web suele tener entre dos y cuatro arquetipos. En FestWeb podríamos añadir, por ejemplo, a una persona jubilada que busca teatro y prefiere el ordenador, o a un organizador que quiere publicar sus eventos.

## 3.3. Las tareas clave

Con los objetivos y los arquetipos ya definidos, hay que identificar las **tareas clave**: las acciones que las personas usuarias vienen a hacer y que la interfaz debe facilitar por encima de todo. En FestWeb son buscar un evento, consultar su ficha y comprar una entrada.

Para que esas tareas resulten fáciles, aplicamos tres criterios:

1. **Caminos cortos y seguros.** Las tareas clave deben estar a pocos pasos de la portada. Más importante que el número de clics es que, en cada paso, la persona **sepa que va por buen camino**: menús con nombres claros, títulos que confirman dónde está.
2. **Prioridad visual.** La acción principal de cada pantalla se destaca; las secundarias se muestran con menos peso: un enlace o un botón con solo el borde.
3. **Prevención de errores.** Si una acción no se puede deshacer, como cancelar una reserva, se pide confirmación. Si hay un error en un formulario, se indica exactamente dónde y sin borrar lo que ya estaba escrito.

!!! info "¿Y la regla de los tres clics?"

    Seguramente has oído que «cualquier contenido debe estar a tres clics como máximo». Los estudios de usabilidad han demostrado que no es una regla real: las personas no abandonan por hacer un cuarto clic, sino cuando **no saben si el siguiente clic las acerca a lo que buscan**. Tómala como una orientación para no esconder lo importante, no como una ley.

## 3.4. Design Thinking

El **Design Thinking** es una metodología para resolver problemas de diseño que pone en práctica el DCU. Organiza el trabajo en cinco fases:

| Fase { .table-full-container .table-cl-secundario .table-bg-principal } | Qué se hace { .table-cl-secundario .table-bg-principal } | En FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **1. Empatizar** | Investigar a las personas usuarias: quiénes son, qué necesitan, desde dónde se conectan. | Encuestar a estudiantes del centro sobre cómo buscan planes y compran entradas. |
| **2. Definir** | Resumir lo investigado en un problema concreto. | «Las personas jóvenes abandonan la compra porque el precio final no aparece hasta el último paso». |
| **3. Idear** | Proponer muchas soluciones sin descartar ninguna de entrada y elegir las mejores. | Mostrar el precio en la tarjeta, permitir comprar sin registro, guardar la tarjeta de pago… |
| **4. Prototipar** | Convertir las ideas elegidas en algo que se pueda ver y probar: bocetos, wireframes, prototipos. | Un prototipo del proceso de compra en Penpot (apartado 8). |
| **5. Testear** | Probar el prototipo con personas reales y observar dónde fallan. | Pedir a cinco compañeros que compren una entrada y anotar dónde dudan. |

Las fases **no son una línea recta**: lo que se descubre al testear suele obligar a volver a definir el problema o a idear otra solución. Ese ir y volver, llamado **iteración**, es lo que va mejorando el diseño.

!!! example "Práctica guiada · Crea un arquetipo para FestWeb"

    1. Pregunta a tres personas de tu entorno con perfiles diferentes (edad, estudios, aficiones) cómo buscan planes de ocio y cómo compran entradas. Anota qué dispositivo usan, qué buscan y qué les molesta.
    2. Agrupa las respuestas parecidas y elige un perfil distinto al de Lucía.
    3. Completa su ficha con los tres bloques del apartado 3.2: **contexto**, **objetivo** y **frustraciones**. Dale un nombre y una edad.
    4. Escribe **tres decisiones de diseño** para FestWeb que se deduzcan de su ficha, como hemos hecho con Lucía.
    5. Comprueba que cada decisión se puede justificar con un dato real de tus entrevistas, no con tu opinión.
