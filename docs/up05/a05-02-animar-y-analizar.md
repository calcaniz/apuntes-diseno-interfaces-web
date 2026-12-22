---
title: A05.02. Animar y analizar código generado
---

# A05.02. Animar y analizar código generado

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 2  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE04-c, CE04-d y CE04-f

## 1. Objetivo

La ficha del festival muestra mucho, pero todo está quieto. En esta actividad le daremos movimiento de tres formas: con CSS escrito a mano, con código de un generador y con un dibujo propio. Después haremos de especialistas y revisaremos código que ha creado otra herramienta.

Al finalizar deberemos haber:

- Escrito una transición que funciona con ratón y con teclado.
- Generado una animación con Animista, y analizado y adaptado su código.
- Dibujado un icono en Inkscape, y limpiado el archivo para publicarlo.
- Animado una parte de ese dibujo dentro de la página.
- Localizado los problemas de un código ajeno y decidido qué hacer con él.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con lo que integraste en `develop` en la A05.01. Si no lo tienes, puedes empezar con el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }: esta actividad no depende del mapa ni de la fachada. Antes de empezar, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a05-02-animar-y-analizar`, y deja Sass compilando.

Comprueba que tu `evento.html` tiene estos dos elementos, porque el laboratorio los busca por su clase:

- Las tarjetas, con la clase `tarjeta-evento`.
- El aviso, debajo de la fecha: `<p class="aviso">Últimas entradas</p>`.

Herramientas: Visual Studio Code con **Live Server**, [Inkscape](https://inkscape.org/es/) instalado, y [Animista](https://animista.net/) y [SVGOMG](https://jakearchibald.github.io/svgomg/) en el navegador.

Al terminar, tendrás estos archivos nuevos:

```text
a0502/originales/
└── faro.svg                     ← proyecto de Inkscape: fuera del repositorio
festweb-diw/
├── evento.html                  ← con el faro dentro
├── scss/
│   ├── estilos.scss             ← con @use "animaciones";
│   └── _animaciones.scss        ← todo el movimiento de la página
└── assets/
    └── img/iconos/
        └── faro.svg             ← el dibujo limpio
```

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 4 min | Presentación y preparación del repositorio. |
| 9 min | Bloque 1. Da vida a la tarjeta. |
| 14 min | Bloque 2. Animista. |
| 15 min | Bloque 3. El faro. |
| 8 min | Bloque 4. Código ajeno (retos 4.1 y 4.2). |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Reto 4.3. Tu análisis, sin mirar los apuntes. | 15 min |
| Completar lo pendiente y descargar el informe. | 10 min |

## 4. Laboratorio

El laboratorio lee tu carpeta, muestra la página y **mide** sus animaciones con y sin movimiento reducido. Los archivos no se envían a ningún sitio.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up05/laboratorio-a0502.html){ .md-button target="_blank" }

<iframe src="../../assets/up05/laboratorio-a0502.html"
        title="Laboratorio de animación y código generado"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Da vida a la tarjeta | Definir las duraciones comunes y escribir la transición de las tarjetas. |
| 2. Animista | Generar la entrada del aviso, responder preguntas sobre **tu** código y adaptarlo. |
| 3. El faro | Dibujarlo, limpiarlo, incluirlo en la página y animar su luz. |
| 4. Código ajeno | Clasificar diez líneas, tomar cuatro decisiones y escribir un análisis completo. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. Puedes escribir en Visual Studio Code y volver a seleccionar la carpeta, o usar el editor del laboratorio y descargar los archivos al terminar.
3. Tras dos intentos fallidos podrás pedir una pista.
4. El progreso y el código se guardan en el navegador, pero los archivos no: si recargas la página, vuelve a seleccionar la carpeta.

## 5. Da vida a la tarjeta

1. Crea el parcial `scss/_animaciones.scss` y cárgalo en `scss/estilos.scss` con `@use "animaciones";`, debajo de los otros `@use`.
2. Define en `:root` las tres variables del apartado 4.4: `--duracion-rapida`, `--duracion-media` y `--ritmo`.
3. Escribe la transición y los estados de la tarjeta (apartado 4.1). La transición debe aplicarse solo a quien no ha pedido menos movimiento (apartado 4.6).
4. Añade a una tarjeta un enlace, por ejemplo «Comprar entrada», y compruébalo con la tecla **Tabulador**.

## 6. Animista

Sigue la práctica guiada del apartado 5.3 para generar la entrada del aviso. El orden importa:

1. **Genera:** pega el código **sin tocarlo** en el reto 2.1.
2. **Analiza:** responde a las preguntas del reto 2.2. El laboratorio compara tus respuestas con el código que has pegado, así que serán distintas de las de otras personas.
3. **Adapta:** pásalo a `_animaciones.scss` como en el apartado 6.2. Cambia el nombre, usa tus variables, quita los prefijos, respeta el movimiento reducido y conserva el reconocimiento de la licencia. Escríbelo como comentario `/* … */`: Sass elimina los comentarios `//` al compilar, y la licencia debe llegar al CSS publicado.

## 7. El faro

Sigue la práctica guiada del apartado 5.4. No hace falta que sea complicado: con seis figuras básicas es suficiente.

1. **Dibuja** el faro y pon los identificadores `faro-torre` y `faro-luz`.
2. **Guarda** el proyecto en `a0502/originales`, fuera del repositorio, como **SVG de Inkscape**.
3. **Limpia** ese archivo con SVGOMG. Antes de descargar, desactiva **Clean up IDs** y comprueba que el `viewBox` sigue ahí.
4. **Incluye** el código del archivo limpio en `evento.html`, junto al título del festival, con la clase, el `role` y el `<title>` del apartado 6.3.
5. **Anima** la luz desde `_animaciones.scss`. Elige tú el efecto, siempre que sea lento y termine antes de 5 segundos.

!!! tip "Si el color no cambia"

    El estilo que Inkscape escribe en el atributo `style` tiene prioridad sobre tu hoja de estilos. Para controlar el color desde el CSS, borra `fill` de ese atributo.

## 8. Código ajeno

Los retos 4.1 y 4.2 se hacen en clase. El **4.3 se hace en casa** y prepara el tipo de ejercicio que encontrarás en el examen:

1. Lee el código y escribe qué hace, qué problemas tiene y qué harías con él, **sin mirar los apuntes**.
2. Al comprobar, aparece la lista de problemas. Tu respuesta queda guardada y ya no se puede cambiar.
3. Marca solo lo que habías mencionado. Es para ti: te indica qué debes repasar.

## 9. Comprobaciones finales

Antes de descargar el informe, revisa que:

- `evento.html` y `_animaciones.scss` están guardados en tu repositorio, con la misma versión que has comprobado, y Sass ha vuelto a generar `assets/css/estilos.css`.
- Con el movimiento reducido simulado (apartado 2), la página está quieta y no falta nada.
- El proyecto de Inkscape está fuera del repositorio.
- Has confirmado los cambios en SourceTree con un mensaje que explique lo que has hecho y has pulsado **Git Flow → Finalizar funcionalidad**.
- `creditos.txt` tiene una línea para `faro.svg` y otra para la animación de Animista, con su licencia.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A05.02_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

## 10. Errores que deben evitarse

- Escribir `transition` dentro de `:hover`: al salir, la tarjeta vuelve de golpe.
- Usar `transition: all`: se animan también propiedades que no esperabas.
- Adaptar el código de Animista antes de pegarlo en el reto 2.1.
- Borrar el aviso de la licencia junto con el código sobrante.
- Incluir el faro con `<img>`: se ve, pero el CSS de la página no puede animar sus partes.
- Pegar en la página el proyecto de Inkscape en lugar del archivo limpio.
- Dejar una animación en bucle infinito sin un botón para pausarla.

## 11. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué sobraba en el código de Animista? ¿Os ha salido a todos lo mismo?
- ¿Cuánto ha bajado el peso del faro al limpiarlo?
- ¿Cuándo compensa usar un generador y cuándo es más rápido escribir el código?

!!! salto-pagina-pdf ""
