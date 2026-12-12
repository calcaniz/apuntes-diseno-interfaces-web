---
title: La interfaz web
---

# 1. La interfaz web

!!! abstract "Sesión 1 · La interfaz web"

    **Apartados:** 1. La interfaz web · 2. Estructura y componentes de una interfaz

    **Al terminar la sesión serás capaz de:**

    - Explicar por qué una interfaz es un medio de comunicación y no solo una capa estética.
    - Distinguir una página, un sitio y una aplicación web.
    - Reconocer la usabilidad y la accesibilidad como medidas de calidad de una interfaz.
    - Identificar las zonas y los componentes habituales de una interfaz web.
    - Reconocer los patrones de lectura y de organización más comunes.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

Es fácil pensar que la interfaz es «la parte bonita» de una web, la capa de colores que se añade al final. Pero la interfaz es mucho más: es el **único punto de contacto** entre la persona y el sistema. Todo lo que la aplicación sabe hacer, la persona solo puede descubrirlo y utilizarlo a través de ella.

Piensa en un coche. El *backend* sería el motor, y la interfaz, el salpicadero, el volante y los pedales. Por muy potente que sea el motor, el coche no sirve de nada si no sabemos cómo arrancarlo ni a qué velocidad vamos.

## 1.1. Qué es una interfaz web

Una **interfaz web** es el entorno visual e interactivo, construido con HTML, CSS y JavaScript, a través del cual una persona se comunica con un sistema informático.

Su función es **traducir**. El sistema trabaja con datos, peticiones al servidor y bases de datos; la persona entiende textos, imágenes, iconos y botones. La interfaz convierte lo primero en lo segundo y, en sentido contrario, convierte los clics y lo que escribimos en órdenes que el sistema entiende.

!!! example "La interfaz como traductora en FestWeb"

    En la base de datos de FestWeb, un evento es un registro con campos como `id_evento: 214`, `fecha: 2027-07-14` y `aforo_disponible: 37`. La interfaz lo convierte en una tarjeta con una fotografía, el título «Festival Mediterráneo», la fecha «14 de julio» y un aviso en amarillo: «¡Últimas entradas!».

    La información es la misma, pero solo la segunda versión la entiende cualquier persona.

## 1.2. Página, sitio y aplicación web

En el lenguaje de la calle estos tres términos se usan como sinónimos, pero no significan lo mismo:

| Concepto { .table-full-container .table-cl-secundario .table-bg-principal } | Qué es { .table-cl-secundario .table-bg-principal } | Papel de la persona usuaria { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Página web** | Un único documento con su propia URL. Es la unidad mínima de la web. | Lee o consulta. |
| **Sitio web** | Un conjunto de páginas enlazadas entre sí que comparten un mismo dominio. Suele ser informativo. | Lee y navega. |
| **Aplicación web** | Un programa que se ejecuta en el navegador. Gestiona datos, usuarios y procesos: guarda información, pide iniciar sesión, se comunica con el servidor sin recargar la página. | Actúa: busca, filtra, compra, publica. |

FestWeb empezará como un **sitio web** con páginas de eventos, pero cuando permita registrarse, guardar eventos favoritos y comprar entradas se convertirá en una **aplicación web**. Cuanto más interactiva es una web, más importante es planificar bien su interfaz.

## 1.3. Usabilidad y accesibilidad

La **interacción persona-ordenador (IPO)** es la disciplina que estudia cómo diseñar sistemas informáticos que se adapten a las personas, y no al revés. Para medir si una interfaz está bien diseñada se fija en dos cualidades:

- **Usabilidad:** facilidad con la que una persona consigue su objetivo. Una interfaz usable se aprende rápido, permite hacer las tareas sin rodeos, evita errores y deja una sensación agradable.
- **Accesibilidad:** posibilidad de que **cualquier persona** pueda percibir, entender y utilizar la interfaz, sea cual sea su capacidad visual, auditiva, motriz o cognitiva, y sea cual sea su dispositivo o conexión.

Las dos cualidades se trabajan a fondo en las UP06 y UP07, pero se deciden desde el principio: un contraste insuficiente o un menú confuso son errores de diseño, no de programación.

!!! question "Piénsalo"

    Recuerda la última vez que no encontraste algo en una web o que no supiste qué botón pulsar. ¿El problema era de usabilidad o de accesibilidad? ¿Qué habrías cambiado?

## 1.4. La interfaz como punto de encuentro

En toda interfaz se encuentran tres elementos:

- **La persona usuaria**, con sus objetivos, sus conocimientos y sus expectativas.
- **La información**: los contenidos y datos que ofrece la web.
- **La funcionalidad**: lo que la web permite hacer.

Una interfaz está bien diseñada cuando la persona encuentra la información y usa las funciones **sin tener que pensar en la propia interfaz**. Cuando nadie se fija en el menú porque funciona como se espera, el diseño ha cumplido su función: la tecnología se vuelve «invisible».

## 1.5. Qué pasa si no se planifica

Saltarse la planificación y empezar directamente a programar parece ahorrar tiempo, pero sale caro. Una interfaz mal planificada provoca:

1. **Desorientación:** la persona no sabe dónde está, qué puede hacer ni si su acción ha funcionado.
2. **Abandono:** si en los primeros segundos no encuentra lo que busca, cierra la página y se va a otra web.
3. **Errores y costes:** datos mal introducidos, compras duplicadas o reservas canceladas por error, que luego tiene que resolver el servicio de atención al cliente.
4. **Rehacer el trabajo:** cada cambio de estructura descubierto después de programar obliga a reescribir HTML y CSS que ya estaban terminados.

!!! warning "Cambiar un dibujo es barato; cambiar el código, no"

    Mover una sección en un boceto cuesta un minuto. Moverla cuando la web ya está programada puede obligar a cambiar las rutas, el menú, los estilos y los enlaces de todas las páginas. Por eso, en esta unidad diseñaremos FestWeb antes de programarlo.
