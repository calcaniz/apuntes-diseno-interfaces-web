---
title: A05.04. Plano interactivo del recinto
---

# A05.04. Plano interactivo del recinto

**Duración:** 90 minutos  
**Modalidad:** Actividad **calificable**  
**Realización:** En casa, individual, con una validación de 3 minutos en clase  
**Entrega:** ZIP del repositorio, captura de su historial y ficha en PDF, en Aules, en la fecha indicada en la tarea  
**Criterios evaluados:** CE04-c, CE04-e y CE04-f. La verificación es la evidencia alternativa del CE04-g

## 1. Objetivo

Quien visita el Festival Mediterráneo quiere saber dónde está cada cosa. Crearás una página con un **plano del recinto**: al elegir una zona, se resalta en el dibujo y aparece su información.

Al finalizar deberás haber:

- Dibujado en Inkscape un plano con zonas identificadas.
- Integrado el plano y un audio o un vídeo en una página de FestWeb.
- Programado la selección de zonas, con ratón y con teclado.
- Verificado el resultado en dos navegadores de motores distintos y en un móvil o una tableta.

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás una parte de tu código y harás en directo un cambio pequeño, por ejemplo añadir una zona o cambiar cómo se resalta.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con lo que integraste en `develop` en la A05.03. Si no lo tienes, usa el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }: partir de él no resta nota. Antes de empezar, pulsa en SourceTree **Git Flow → Iniciar nueva funcionalidad** con el nombre `a05-04-plano-interactivo`.

Al terminar, tu carpeta de entrega tendrá estos archivos nuevos:

```text
A05.04_Nombre_Apellido/
├── originales/
│   └── plano-recinto.svg        ← proyecto de Inkscape, fuera del repositorio
└── festweb-diw/
    ├── evento.html              ← con un enlace a plano.html
    ├── plano.html
    ├── scss/
    │   ├── estilos.scss         ← con @use "plano";
    │   └── _plano.scss
    └── assets/
        ├── css/estilos.css      ← generada por Sass
        ├── js/plano.js
        └── …                    ← los recursos que ya tenías
```

## 3. Organización

| Tiempo orientativo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 25 min | Dibujar el plano y prepararlo para la web. |
| 20 min | Montar `plano.html` con la información y el audio o el vídeo. |
| 25 min | Programar la selección de zonas. |
| 20 min | Verificar, completar la ficha y preparar la entrega. |

## 4. El plano

El plano es un esquema, no una ilustración: bastan figuras sencillas, bien colocadas y con los colores de FestWeb.

Debe tener **al menos cuatro zonas**:

| Zona { .table-full-container .table-cl-secundario .table-bg-principal } | ID en Inkscape { .table-cl-secundario .table-bg-principal } |
|---|---|
| Escenario Mar | `zona-mar` |
| Escenario Faro | `zona-faro` |
| Zona de carpas | `zona-carpas` |
| Una elegida por ti: comida, aseos, accesos, punto accesible… | `zona-…` |

1. Dibuja el plano en Inkscape. Si una zona tiene varias figuras, **agrúpalas** (`Ctrl + G`).
2. Pon a cada zona su ID en **Objeto › Propiedades del objeto** (apartado 5.4).
3. Guarda el proyecto en `originales/plano-recinto.svg`, fuera del repositorio.
4. Guarda una copia como **SVG plano** y límpiala con SVGOMG, conservando los `id` y el `viewBox` (apartado 6.3).

!!! warning "Los colores de Inkscape ganan a tu CSS"

    Inkscape escribe los colores dentro del atributo `style` de cada figura, y los estilos en línea tienen prioridad sobre tu hoja (UP02, apartado 4.3). Si una zona no cambia de aspecto, quita de su `style` la propiedad que quieres modificar y escríbela en `_plano.scss`.

## 5. La página

Crea `plano.html` con la cabecera, el pie y los estilos de FestWeb: Bootstrap y `assets/css/estilos.css`, como `evento.html`. Sus estilos propios van en el parcial `scss/_plano.scss`, cargado en `scss/estilos.scss` con `@use "plano";`. Debe incluir:

- **El plano**, con el código SVG escrito dentro del HTML, un nombre accesible y adaptado a la anchura de la pantalla.
- **Un botón por zona**, con el nombre de la zona.
- **La información de cada zona:** nombre, qué se hace allí y un dato útil, como un horario. Debe coincidir con el programa de `evento.html`.
- **Un audio o un vídeo** en la información de una zona, relacionado con ella. Puedes usar el tráiler, la entrevista u otro recurso con licencia, anotado en `creditos.txt`. Necesita controles y una alternativa: subtítulos o transcripción.

Añade en `evento.html` un enlace al plano, y en `plano.html` otro para volver.

## 6. La interactividad

Escribe `plano.js` para que la página se comporte así:

1. Una zona se puede elegir **pulsándola en el plano** o **con su botón**. El resultado es el mismo.
2. Se muestra solo la información de la zona elegida.
3. La zona elegida se resalta en el plano, y su botón lo indica con `aria-pressed`.
4. Un mensaje con `role="status"` dice qué zona se está mostrando.
5. Al cambiar de zona, el audio o el vídeo **se detiene**.
6. Todo se puede hacer **solo con el teclado**, y el foco siempre se ve.
7. Si JavaScript no funciona, la información de **todas** las zonas sigue visible.

!!! tip "Es el mismo patrón que el filtro"

    Acción, evento y respuesta (apartado 8.1). Escribe una función que reciba el nombre de la zona y actualice toda la página, y llámala desde el plano y desde los botones. Revisa los apartados 8.4 y 8.5.

Si añades alguna animación, debe respetar el movimiento reducido.

## 7. La verificación

Prepara una ficha con este contenido:

1. **Plano:** una captura de Inkscape en la que se vea una zona seleccionada y su ID.
2. **Navegadores:** nombre, versión, motor y dispositivo de los dos. Deben ser de **motores distintos**. Repite además dos pruebas en un **móvil o una tableta** (UP03, apartado 5.8). Si no tienes ninguno, usa la simulación de dispositivos del navegador e indícalo.
3. **Pruebas:** al menos **cinco**, con lo que se hace, lo que debe pasar y el resultado en cada navegador (apartado 9.5). Incluye una del audio o el vídeo, una con ratón o dedo, una con teclado, una a `360 px` de anchura y una con JavaScript desactivado.
4. **Evidencias:** una captura de `plano.html` en cada navegador, con una zona elegida y el nombre del navegador visible.
5. **Incidencia:** un problema que hayas encontrado, en qué navegador, su causa y si lo has corregido o lo aceptas, con la razón. Si todo ha funcionado igual en los dos, explica un fallo que hayas resuelto mientras programabas.
6. **Uso de IA:** para qué la has utilizado y qué has revisado o cambiado tú. Declararlo no resta nota. Si no la has usado, indícalo.

Guárdala como `A05.04_Ficha_Nombre_Apellido.pdf`.

## 8. Entrega

Antes de entregar, cierra la unidad en tu repositorio:

1. Confirma los últimos cambios y pulsa **Git Flow → Finalizar funcionalidad**.
2. Pulsa **Git Flow → Iniciar nueva versión** con el nombre `up05`, comprueba `evento.html` y `plano.html` con Live Server y pulsa **Git Flow → Finalizar versión** con la etiqueta `v0.5.0`.
3. Haz una captura del gráfico de SourceTree en la que se vean las ramas de la UP05 y la etiqueta `v0.5.0`.

Sube a la tarea de Aules:

1. `A05.04_Nombre_Apellido.zip`, con las carpetas `originales` y `festweb-diw`. **Borra antes `node_modules`**: se recupera con `npm install`.
2. `A05.04_Ficha_Nombre_Apellido.pdf`.
3. La captura del historial.

Antes de entregar, comprueba que:

- [ ] Has descomprimido el ZIP en otra carpeta y `plano.html` funciona con Live Server.
- [ ] `assets/css/estilos.css` está compilado con tu versión final de `_plano.scss`.
- [ ] No hay errores en la consola.
- [ ] Los cuatro ID son los mismos en Inkscape y en la página.
- [ ] Has recorrido toda la página con el tabulador.
- [ ] La ficha corresponde a la versión que entregas e incluye el uso de IA.

## 9. Evaluación

Esta actividad evalúa tres criterios de la unidad. El CE04-a, el CE04-b y el CE04-d se evalúan en el examen, y el CE04-g, en la empresa.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } |
|---|---|
| Plano creado con Inkscape | CE04-c |
| Integración del plano y del audio o el vídeo | CE04-e |
| Interactividad | CE04-f |
| Verificación | CE04-g (evidencia alternativa) |

!!! info "La verificación se entrega siempre"

    El CE04-g se califica con lo que hagas en la formación en empresa. Si la empresa no puede ofrecerte esa tarea, se calificará con la verificación de esta actividad.

El profesorado te facilitará la rúbrica antes de empezar la actividad.

## 10. Errores que deben evitarse

- Insertar el plano con `<img>`: tu CSS y tu JavaScript no pueden llegar a sus zonas.
- Poner el ID a una figura suelta en lugar de al grupo completo.
- Borrar los `id` al limpiar el SVG.
- Ocultar la información con `hidden` en el HTML: sin JavaScript no se podría leer.
- Hacer que las zonas solo respondan en el dibujo: con teclado no se podría llegar a ellas.
- Verificar en Chrome y en Edge: usan el mismo motor.
