---
title: A06.03. Verificar y preparar la web para los buscadores
---

# A06.03. Verificar y preparar la web para los buscadores

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 3  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE05-f, CE05-g y CE05-h

## 1. Objetivo

Hemos corregido la web de la Noche de Jazz. Ahora hay que **demostrarlo**: con herramientas externas, con pruebas manuales y con un resultado bien redactado. Después la prepararemos para que se encuentre.

Al finalizar deberemos haber:

- Comparado la web original y la corregida con dos herramientas.
- Distinguido lo que detecta un programa de lo que solo detecta una persona.
- Redactado un error de forma que otra persona pueda corregirlo.
- Probado las mismas tareas con distintos navegadores y tecnologías.
- Preparado el título, la descripción, el enlace compartido y los datos estructurados.

## 2. Punto de partida

Necesitas el ZIP que descargaste al final de la **A06.02**. Descomprímelo y abre la carpeta en Visual Studio Code. La web original está aquí:

- [Web original, con barreras](../assets/up06/festweb-barreras/evento.html){ target="_blank" }

**Prepáralo antes de la sesión:**

- [ ] **Live Server** abre tu `evento.html` corregido.
- [ ] Tienes instaladas las extensiones [**WAVE**](https://wave.webaim.org/extension/) y [**axe DevTools**](https://www.deque.com/axe/devtools/).
- [ ] Tienes dos navegadores de **motores distintos**.
- [ ] Sabes activar y, sobre todo, **desactivar** tu lector de pantalla (apartado 8.4). En Windows, instala [NVDA](https://www.nvaccess.org/); en Mac, VoiceOver ya está incluido.
- [ ] Tienes **auriculares**.

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 3 min | Presentación y comprobación del material. |
| 18 min | Bloque 1. Analizar las dos versiones y redactar un resultado. |
| 19 min | Bloque 2. Hacer las nueve pruebas de la matriz. |
| 10 min | Reto 3.1. El resultado del buscador. |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Reto 2.2 y casos del 1.3 y el 3.5. | 15 min |
| Retos 3.2 y 3.3. Enlace compartido y datos estructurados. | 15 min |
| Completar lo pendiente y descargar el informe. | 5 min |

El reto 3.4 «La entrada gratuita» es de **ampliación**.

## 4. Laboratorio

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up06/laboratorio-a0603.html){ .md-button target="_blank" }

<iframe src="../../assets/up06/laboratorio-a0603.html"
        title="Laboratorio de verificación y buscadores"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Herramientas | Anotar los resultados antes y después, redactar uno e interpretar seis casos. |
| 2. Pruebas manuales | Completar la matriz y documentar una incidencia. |
| 3. Buscadores | Escribir el `<head>` de la página y resolver seis casos. |

!!! info "Los resultados los obtienes tú"

    El laboratorio comprueba que tus datos estén completos y sean coherentes, pero no puede saber si has hecho las pruebas. Anota lo que has visto, también cuando algo no funciona.

## 5. Antes y después

1. Elige **una** página: la ficha o el formulario.
2. Analiza la **original** con las dos herramientas y anota los errores y los avisos por revisar.
3. Analiza **la tuya**, abierta con Live Server, de la misma forma.
4. Compara: ¿qué señala una y la otra no?
5. Repasa tu informe de la A06.01: ¿qué barrera de la original **no ha señalado ninguna**?

!!! tip "Contar siempre igual"

    Cada herramienta agrupa a su manera: axe cuenta problemas y WAVE, apariciones. Por eso no se comparan los números de una con los de la otra, sino los de la **misma** herramienta antes y después.

    Analiza las dos versiones con la ventana igual de ancha: si el menú está cerrado, la herramienta no revisa sus enlaces.

Elige uno de los errores de la web original y redáctalo como una entrada de informe (apartado 7.4).

## 6. Las nueve pruebas

Prueba **tu versión** con tres combinaciones. Una propuesta:

| Combinación { .table-full-container .table-cl-secundario .table-bg-principal } | Windows { .table-cl-secundario .table-bg-principal } | Mac { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| 1 | Chrome + teclado | Chrome + teclado |
| 2 | Firefox + NVDA | Safari + VoiceOver |
| 3 | Chrome al 400 % | Chrome al 400 % |

Haz en cada una las tres tareas: dos vienen dadas y la tercera la escribes tú. Anota si se consigue, si cuesta o si no se consigue.

!!! warning "Sin mirar la pantalla"

    Con el lector de pantalla, intenta resolver la tarea **solo de oído**. Si la miras, sabrás dónde está todo y no notarás lo que falla. Si te pierdes, vuelve a la lista de encabezados.

## 7. Que se encuentre

En el editor tienes el `<head>` de partida y los datos del evento.

1. Escribe el título, la descripción y la dirección principal. Mira cómo quedaría el resultado.
2. Busca la etiqueta que impide que la página aparezca en los buscadores y quítala.
3. Añade las etiquetas para compartir el enlace.
4. Escribe los datos estructurados y compruébalos también en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results), con la opción de pegar **código**.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que:

- Las dos herramientas han analizado la **misma** página.
- Las versiones de los navegadores están anotadas.
- La incidencia dice en qué tarea y en qué combinación ocurre.
- Los datos estructurados coinciden con los de la página.

Abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A06.03_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

## 9. Errores que deben evitarse

- Escribir «la web es accesible» porque la herramienta da cero errores.
- Usar axe y Lighthouse como dos herramientas distintas: comparten el mismo motor de análisis.
- Probar con Chrome y Edge y contarlos como dos motores.
- Describir la tarea como «pulsar el botón» en lugar de lo que se quiere conseguir.
- Copiar los datos estructurados del ejemplo sin cambiar la fecha o el lugar.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué barreras graves no detecta ninguna herramienta?
- ¿Qué habéis descubierto con el lector de pantalla que no se veía?
- ¿Qué correcciones de la A06.02 ayudan también al buscador?

!!! salto-pagina-pdf ""
