---
title: A05.03. Interactuar y verificar
---

# A05.03. Interactuar y verificar

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 3  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE04-f y CE04-g

## 1. Objetivo

La ficha del festival tiene contenido y movimiento. Falta que responda: que el banner se pueda parar, que el programa se pueda filtrar y que las fotografías se puedan ver en grande. Después comprobaremos que todo funciona también fuera de nuestro navegador.

Al finalizar deberemos haber:

- Creado unas preguntas frecuentes que se despliegan sin JavaScript.
- Programado un botón de pausa, un filtro y una ventana para ampliar fotografías.
- Comprobado que esos elementos funcionan con teclado y comunican su estado.
- Repetido las mismas pruebas en dos navegadores de motores distintos.
- Documentado una incidencia y justificado si se corrige o se acepta.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con lo que integraste en `develop` en la A05.02. Si no lo tienes, puedes empezar con el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }. Antes de empezar, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a05-03-interactuar-y-verificar`, y deja Sass compilando. Solo el reto de ampliación necesita algo anterior: la fachada de la A05.01.

Herramientas: Visual Studio Code con **Live Server** y **dos navegadores de motores distintos** (apartado 9.1), por ejemplo Chrome y Firefox. Si no tienes Firefox, instálalo antes de la sesión.

Al terminar, tendrás dos archivos nuevos:

```text
festweb-diw/
├── evento.html
├── scss/
│   ├── estilos.scss             ← con @use "interaccion";
│   └── _interaccion.scss        ← aspecto de los estados
└── assets/
    └── js/
        └── evento.js            ← comportamiento
```

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 4 min | Presentación y preparación del repositorio. |
| 7 min | Bloque 1. Sin JavaScript. |
| 26 min | Bloque 2. Con JavaScript: banner, filtro y fotografías. |
| 13 min | Bloque 3. Verifica: escribir las pruebas y hacerlas en los dos navegadores. |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Retos 3.2 y 3.3: compatibilidad, decisión y casos. | 15 min |
| Completar lo pendiente y descargar el informe. | 10 min |

El reto 2.4 «El vídeo externo, al pulsarlo» es de **ampliación**.

## 4. Laboratorio

El laboratorio abre tu página, **pulsa sus botones** y mira qué ocurre: no compara tu código con una solución, sino lo que hace. Los archivos no se envían a ningún sitio.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up05/laboratorio-a0503.html){ .md-button target="_blank" }

<iframe src="../../assets/up05/laboratorio-a0503.html"
        title="Laboratorio de interactividad y verificación"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Sin JavaScript | Añadir tres preguntas frecuentes propias con `<details>`. |
| 2. Con JavaScript | Pausar el banner, filtrar el programa y ampliar las fotografías. |
| 3. Verifica | Completar la ficha de verificación, documentar una incidencia y resolver seis casos. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. Puedes escribir en Visual Studio Code y volver a seleccionar la carpeta, o usar el editor del laboratorio y descargar los archivos al terminar.
3. Si tu código tiene un error, el laboratorio muestra el mismo mensaje que la consola.
4. Tras dos intentos fallidos podrás pedir una pista.
5. El progreso y el código se guardan en el navegador, pero los archivos no: si recargas la página, vuelve a seleccionar la carpeta.

## 5. Preguntas frecuentes

1. Crea el parcial `scss/_interaccion.scss` y cárgalo en `scss/estilos.scss` con `@use "interaccion";`, debajo de los otros `@use`.
2. Añade al final de `<main>` la sección del apartado 7.1, con **tres** preguntas que de verdad se haría alguien que va al festival.
3. Da un aspecto distinto a la pregunta abierta.
4. Recórrelas con **Tabulador**, **Intro** y **Espacio**.

## 6. Tres respuestas con JavaScript

Crea `assets/js/evento.js` y enlázalo en el `<head>` con `defer`.

!!! tip "De uno en uno"

    Añade primero el HTML de cada elemento y después su JavaScript, y comprueba antes de pasar al siguiente. Si el código busca un elemento que todavía no existe, se produce un error y **todo lo que viene detrás deja de ejecutarse**.

### Pausar el banner

Sustituye el `<picture>` del banner por el `<figure>` del apartado 8.4, y añade el código. Pruébalo también simulando el movimiento reducido: debe empezar parado.

### Filtrar el programa

1. Pon `data-categoria` a cada tarjeta, según su etiqueta.
2. Añade encima los botones y el mensaje del apartado 8.5. Tiene que haber un botón por cada categoría de tu programa.
3. Diseña el filtro activo con `.filtro[aria-pressed="true"]`.

### Ampliar las fotografías

Añade una sección «Galería» con tres miniaturas y un solo `<dialog>` (apartado 8.7). Usa las versiones de 600 píxeles en las miniaturas y las de 1200 en `data-grande`. Ciérralo de las dos formas: con el botón y con **Escape**.

## 7. Verifica

1. **Escribe las cinco pruebas** antes de empezar: qué se hace y qué debe pasar. «Probar el vídeo» no es una prueba; «Reproducir el tráiler» → «Se ve, se oye y salen los subtítulos» sí lo es.
2. Abre la página con **Live Server** en tu navegador principal y anota los resultados.
3. Copia la dirección en el otro navegador y **repite las mismas pruebas**.
4. Mira la **Consola** en los dos.
5. Si algo falla, corrígelo y vuelve a probar en ambos.
6. En casa, repite dos pruebas en un **móvil o una tableta** (UP03, apartado 5.8) y apunta el resultado. Te servirá para la A05.04.

En el reto 3.2, busca en [Can I use](https://caniuse.com/) la característica más reciente que hayas utilizado. Si no has encontrado ninguna diferencia entre tus navegadores, explica qué ocurriría en uno antiguo que no la reconozca.

!!! info "Las pruebas las haces tú"

    El laboratorio revisa que la ficha esté completa, pero no puede saber si has hecho las pruebas. Anota lo que has visto, también cuando algo no funciona: una incidencia bien documentada vale más que una ficha perfecta.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que:

- `evento.html`, `evento.js` e `_interaccion.scss` están guardados en tu repositorio, con la misma versión que has comprobado, y Sass ha vuelto a generar `assets/css/estilos.css`.
- Toda la página se puede usar solo con el teclado y siempre se ve dónde está el foco.
- No hay errores en la consola de ninguno de los dos navegadores.
- Si desactivas JavaScript, el programa, las fotografías y las preguntas siguen ahí.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A05.03_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### Guardar el trabajo

1. En SourceTree, confirma los cambios con un mensaje que explique lo que has hecho, por ejemplo «Añadir preguntas frecuentes, pausa, filtro y visor».
2. Pulsa **Git Flow → Finalizar funcionalidad**.

La actividad calificable de la unidad parte de esta página.

## 9. Errores que deben evitarse

- Usar un `<div>` para algo que se pulsa.
- Dejar el `<picture>` alrededor del banner: el cambio de imagen no se ve.
- Escribir `data-categoria="Música"` en un sitio y `musica` en otro.
- Abrir la ventana con `show()`: no bloquea lo que hay detrás.
- Comprobar la página en Chrome y en Edge y darla por verificada.
- Inventar los resultados de la ficha.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué diferencias habéis encontrado entre navegadores?
- ¿Qué incidencias habéis decidido aceptar y cuáles no? ¿Por qué?
- ¿Qué parte de la página deja de funcionar sin JavaScript? ¿Se pierde información?

!!! salto-pagina-pdf ""
