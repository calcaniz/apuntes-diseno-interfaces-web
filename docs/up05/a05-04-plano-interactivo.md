---
title: A05.04. Plano interactivo del recinto
---

# A05.04. Plano interactivo del recinto

**Duración:** 90 minutos  
**Modalidad:** Actividad **calificable**  
**Realización:** En casa, individual, con posible validación oral  
**Entrega:** ZIP del proyecto y ficha en PDF, en Aules, en la fecha indicada en la tarea  
**Criterios evaluados:** CE04-c, CE04-e, CE04-f y CE04-g

## 1. Objetivo

Quien visita el Festival Mediterráneo quiere saber dónde está cada cosa. Crearás una página con un **plano del recinto**: al elegir una zona, se resalta en el dibujo y aparece su información.

Al finalizar deberás haber:

- Dibujado en Inkscape un plano con zonas identificadas.
- Integrado el plano y un audio o un vídeo en una página de FestWeb.
- Programado la selección de zonas, con ratón y con teclado.
- Verificado el resultado en dos navegadores de motores distintos.

!!! warning "Puede haber una validación oral"

    Después de la entrega, el profesorado puede pedirte una validación de unos **3 minutos**: explicarás una parte de tu código y harás en directo un cambio pequeño, por ejemplo añadir una zona o cambiar cómo se resalta.

    No tiene nota propia. Sirve para comprobar que el trabajo es tuyo: los apartados que no sepas explicar se valorarán según lo que demuestres. Entrega solo código que entiendas.

## 2. Punto de partida

Trabaja sobre la carpeta `festweb` de la A05.03. Si no la tienes, usa el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }: partir de él no resta nota.

Al terminar, tu carpeta de entrega tendrá estos archivos nuevos:

```text
A05.04_Nombre_Apellido/
├── originales/
│   └── plano-recinto.svg        ← proyecto de Inkscape
└── festweb/
    ├── evento.html              ← con un enlace a plano.html
    ├── plano.html
    └── assets/
        ├── css/plano.css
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
3. Guarda el proyecto en `originales/plano-recinto.svg`.
4. Guarda una copia como **SVG plano** y límpiala con SVGOMG, conservando los `id` y el `viewBox` (apartado 6.3).

!!! warning "Los colores de Inkscape ganan a tu CSS"

    Inkscape escribe los colores dentro del atributo `style` de cada figura, y los estilos en línea tienen prioridad sobre tu hoja (UP02, apartado 4.3). Si una zona no cambia de aspecto, quita de su `style` la propiedad que quieres modificar y escríbela en `plano.css`.

## 5. La página

Crea `plano.html` con la cabecera, el pie y los estilos de FestWeb. Debe incluir:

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
2. **Navegadores:** nombre, versión, motor y dispositivo de los dos. Deben ser de **motores distintos**.
3. **Pruebas:** al menos **cinco**, con lo que se hace, lo que debe pasar y el resultado en cada navegador (apartado 9.5). Incluye una del audio o el vídeo, una con ratón o dedo, una con teclado, una a `360 px` de anchura y una con JavaScript desactivado.
4. **Evidencias:** una captura de `plano.html` en cada navegador, con una zona elegida y el nombre del navegador visible.
5. **Incidencia:** un problema que hayas encontrado, en qué navegador, su causa y si lo has corregido o lo aceptas, con la razón. Si todo ha funcionado igual en los dos, explica un fallo que hayas resuelto mientras programabas.

Guárdala como `A05.04_Ficha_Nombre_Apellido.pdf`.

## 8. Entrega

Sube a la tarea de Aules:

1. `A05.04_Nombre_Apellido.zip`, con las carpetas `originales` y `festweb`.
2. `A05.04_Ficha_Nombre_Apellido.pdf`.

Antes de entregar, comprueba que:

- [ ] Has descomprimido el ZIP en otra carpeta y `plano.html` funciona con Live Server.
- [ ] No hay errores en la consola.
- [ ] Los cuatro ID son los mismos en Inkscape y en la página.
- [ ] Has recorrido toda la página con el tabulador.
- [ ] La ficha corresponde a la versión que entregas.

## 9. Evaluación

Esta actividad evalúa cuatro criterios de la unidad. Los demás, CE04-a, CE04-b y CE04-d, se evalúan en el examen.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } |
|---|---|
| Plano creado con Inkscape | CE04-c |
| Integración del plano y del audio o el vídeo | CE04-e |
| Interactividad | CE04-f |
| Verificación | CE04-g |

Cada apartado se valora con estos niveles:

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Excelente (100 %) { .table-cl-secundario .table-bg-principal } | Adecuado (70 %) { .table-cl-secundario .table-bg-principal } | Mejorable (40 %) { .table-cl-secundario .table-bg-principal } | Insuficiente (0 %) { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|---|
| **Plano** | Cuatro zonas o más, con su ID, claras y con los colores de FestWeb. Se entrega el proyecto y el SVG de la página está limpio. | Están las cuatro zonas con su ID, pero falta limpiar el SVG o alguna zona cuesta de distinguir. | Faltan zonas o ID, o el plano no se entiende sin explicación. | No hay plano o no se entrega el proyecto de Inkscape. |
| **Integración** | El plano y el audio o vídeo se adaptan a la pantalla y tienen sus alternativas. La información coincide con el programa. | Todo se ve y se reproduce, pero falta una alternativa o algún dato no coincide. | El plano o el audio o vídeo no se adapta o no se reproduce bien. | Falta el plano o falta el audio o el vídeo. |
| **Interactividad** | Se cumplen los siete puntos del apartado 6. | Se cumplen cinco o seis, incluido el uso con teclado. | Se cumplen tres o cuatro, o no se puede usar con teclado. | Se cumplen menos de tres. |
| **Verificación** | Cinco pruebas concretas en dos motores, con evidencias, y una incidencia con causa y decisión razonada. | Las pruebas y las evidencias están completas, pero alguna es genérica o la incidencia no explica la causa. | Faltan pruebas o evidencias, o los dos navegadores usan el mismo motor. | No hay ficha o los resultados no corresponden a la página entregada. |

## 10. Errores que deben evitarse

- Insertar el plano con `<img>`: tu CSS y tu JavaScript no pueden llegar a sus zonas.
- Poner el ID a una figura suelta en lugar de al grupo completo.
- Borrar los `id` al limpiar el SVG.
- Ocultar la información con `hidden` en el HTML: sin JavaScript no se podría leer.
- Hacer que las zonas solo respondan en el dibujo: con teclado no se podría llegar a ellas.
- Verificar en Chrome y en Edge: usan el mismo motor.
