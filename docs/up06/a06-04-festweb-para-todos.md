---
title: A06.04. FestWeb para todas las personas
---

# A06.04. FestWeb para todas las personas

**Duración:** 90 minutos  
**Modalidad:** Actividad **calificable**  
**Realización:** En casa, individual, con una validación de 3 minutos en clase  
**Entrega:** ZIP del repositorio, captura de su historial e informe en PDF, en Aules, en la fecha indicada en la tarea  
**Criterios evaluados:** CE05-e, CE05-f y CE05-h. Las pruebas con navegadores son la evidencia alternativa del CE05-g

## 1. Objetivo

Hasta ahora has trabajado con una web preparada para practicar. En esta actividad lo harás con **la tuya**: la ficha del Festival Mediterráneo debe alcanzar el nivel **AA** de las WCAG 2.2, y tendrás que demostrarlo.

Al finalizar deberás haber:

- Corregido las barreras de tu ficha y creado un formulario accesible.
- Verificado el resultado con dos herramientas externas.
- Probado la web con distintos navegadores y tecnologías.
- Preparado la ficha para los buscadores.
- Publicado una declaración de accesibilidad sincera.

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás una corrección y harás en directo un cambio pequeño, por ejemplo añadir un campo con su etiqueta y su error.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con la versión `v0.5.0` de la UP05. Si no lo tienes, usa el [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" }: partir de él no resta nota. No hace falta copiar la carpeta: la versión `v0.5.0` queda guardada en el historial.

No se puede entregar la web de la Noche de Jazz.

1. En SourceTree, comprueba que estás en `develop` y pulsa **Git Flow → Iniciar nueva funcionalidad** con el nombre `a06-04-festweb-para-todos`.
2. Deja Sass compilando: `npx sass scss/estilos.scss assets/css/estilos.css --watch`.
3. Haz el análisis inicial (apartado 6, punto 2) **antes** de cambiar nada.
4. Confirma los cambios al terminar cada bloque del apartado 4 y del 5, con un mensaje que diga qué has corregido.

Al terminar, tu repositorio tendrá:

```text
festweb-diw/
├── index.html, componentes.html
├── evento.html                  ← corregida, con menú
├── reserva.html                 ← nueva
├── accesibilidad.html           ← nueva
├── sitemap.xml                  ← nuevo
├── scss/
│   ├── estilos.scss             ← con los @use de los parciales nuevos
│   ├── _variables.scss          ← aquí se corrigen los colores
│   └── _reserva.scss …          ← un parcial por cada parte nueva
└── assets/
    ├── css/estilos.css          ← generada por Sass
    ├── js/reserva.js            ← nuevo
    └── …                        ← tus recursos
```

Si tienes `plano.html`, mantenla y enlázala en el menú. Lo mismo vale para `index.html`. No hace falta que revises esas páginas: si no lo haces, indícalo en la declaración.

!!! tip "Los colores se corrigen en un solo sitio"

    Si un color no tiene contraste suficiente, cámbialo en `scss/_variables.scss`, no en cada regla. Sass lo aplica en todas las páginas al compilar. Comprueba también los componentes de Bootstrap que uses en el formulario: su aspecto por defecto no garantiza el nivel AA.

## 3. Organización

| Tiempo orientativo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 10 min | Analizar tu ficha **antes** de tocar nada, con las herramientas y con tu revisión. |
| 40 min | Corregir la ficha y crear el formulario. |
| 20 min | Verificar con herramientas y pruebas manuales. |
| 10 min | Preparar la ficha para los buscadores. |
| 10 min | Escribir la declaración y completar el informe. |

## 4. La web

### La ficha, `evento.html`

1. Idioma, título, zonas de la página, enlace para saltar al contenido y encabezados en orden.
2. Un **menú** con los enlaces a la ficha, la reserva y la declaración, que funcione con teclado también en el móvil.
3. Cada imagen, enlace, botón, audio y vídeo tiene un nombre que informa. El audio conserva su transcripción y el vídeo, sus subtítulos.
4. Contraste suficiente, foco visible en toda la página y botones de al menos `24 × 24 px`.
5. A `320 px` de anchura no hay desplazamiento horizontal.
6. Lo que se mueve solo durante más de cinco segundos se puede parar.

### El formulario, `reserva.html`

Reserva de plaza en el **taller de guitarra**, con estos datos:

| Campo { .table-full-container .table-cl-secundario .table-bg-principal } | Condición { .table-cl-secundario .table-bg-principal } |
|---|---|
| Nombre | Obligatorio. |
| Correo electrónico | Obligatorio, con un formato válido. |
| Número de plazas | Obligatorio, de 1 a 4. El límite se explica **antes** de escribir. |
| Nivel: principiante, medio o avanzado | Una opción, agrupada con su pregunta. |

- El correo y el número de plazas tienen su **propio mensaje de error**, que dice cómo corregirlo.
- Al enviar, el foco va al **primer** campo que falla y no se pierde lo escrito.
- Si todo está bien, aparece una confirmación que también se anuncia.

No se envía ningún dato: basta con mostrar el resultado en la página.

!!! tip "Dos campos, la misma función"

    En la A06.02 comprobaste un solo campo. Ahora son dos. En lugar de repetir el código, escribe una función que reciba el campo y su mensaje, y llámala para cada uno.

### La declaración, `accesibilidad.html`

Con los cinco puntos del apartado 7.5, en lenguaje claro y con un contacto ficticio. Debe decir **la verdad** sobre tu web: si algo no se cumple o no se ha revisado, aparece con su motivo y su alternativa.

## 5. Los buscadores

En `evento.html`:

- Título y descripción propios.
- Dirección `canonical` y etiquetas para compartir el enlace.
- Datos estructurados del festival, que coincidan con lo que se ve en la página.

Como la web no está publicada, usa las direcciones de ejemplo de `www.festweb.example`.

Añade `sitemap.xml` a la raíz de `festweb-diw`, con las direcciones de las tres páginas.

## 6. El informe

Prepara un PDF de **cuatro páginas como máximo**, sin contar las capturas, con este contenido:

1. **Alcance y método:** páginas revisadas, referencia (WCAG 2.2 AA), herramientas, navegadores y versiones, y fecha.
2. **Análisis inicial de `evento.html`:** resultado de **dos** herramientas, de las que una sea WAVE o TAW, y barreras que has encontrado **tú** con los ocho pasos del apartado 3.2.
3. **Correcciones:** las **cuatro** más importantes, redactadas como en el apartado 7.4: criterio, dónde estaba, a quién afectaba, prioridad y solución. Indica en cada una si la había señalado alguna herramienta.
4. **Verificación externa final:** resultado de las dos herramientas en las **tres** páginas. Para cada aviso que quede, explica si es un problema o no.
5. **Matriz de pruebas:** tres tareas en tres combinaciones, con dos motores distintos y un lector de pantalla. Una de las tareas es reservar una plaza. Incluye una incidencia con su decisión.
6. **Buscadores:** resultado de Lighthouse en la categoría **SEO** y de la prueba de resultados enriquecidos, con una mejora que harías si la web se publicara.
7. **Conclusión:** qué nivel se alcanza y qué falta.
8. **Uso de IA:** para qué la has utilizado y qué has revisado o cambiado tú. Declararlo no resta nota. Si no la has usado, indícalo.

**Capturas:** los resultados de las dos herramientas al principio y al final, y la web con el foco visible en dos navegadores.

Guárdalo como `A06.04_Informe_Nombre_Apellido.pdf`.

!!! info "Es normal que las herramientas den cero errores al principio"

    Si tu ficha ya tenía buen HTML, los alt y el contraste, los programas encontrarán poco o nada. **No significa que cumpla el nivel AA.** Comprueba, por ejemplo, si se puede saltar al contenido, si el audio y el vídeo dicen qué son o si todo lo que se mueve se puede parar.

## 7. Entrega

Antes de entregar, cierra la unidad en tu repositorio:

1. Confirma los últimos cambios y pulsa **Git Flow → Finalizar funcionalidad**.
2. Pulsa **Git Flow → Iniciar nueva versión** con el nombre `up06`, comprueba las tres páginas con Live Server y pulsa **Git Flow → Finalizar versión** con la etiqueta `v0.6.0`.
3. Haz una captura del gráfico de SourceTree en la que se vean las ramas de la UP06 y la etiqueta `v0.6.0`.

Sube a la tarea de Aules:

1. `A06.04_Nombre_Apellido.zip`, con la carpeta `festweb-diw`. **Borra antes `node_modules`**: se recupera con `npm install`.
2. `A06.04_Informe_Nombre_Apellido.pdf`.
3. La captura del historial.

Antes de entregar, comprueba que:

- [ ] Has descomprimido el ZIP en otra carpeta y las tres páginas funcionan con Live Server.
- [ ] `assets/css/estilos.css` está compilado con tu versión final de los parciales.
- [ ] No hay errores en la consola.
- [ ] Has reservado una plaza **sin ratón**.
- [ ] El informe y la declaración dicen lo mismo.
- [ ] Los resultados corresponden a la versión que entregas.

## 8. Evaluación

Esta actividad evalúa tres criterios de la unidad. El CE05-a, el CE05-b, el CE05-c y el CE05-d se evalúan en el examen, y el CE05-g, en la empresa.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } |
|---|---|
| Nivel alcanzado en la ficha, el formulario y la declaración | CE05-e |
| Verificación con herramientas externas | CE05-f |
| Pruebas con navegadores y tecnologías | CE05-g (evidencia alternativa) |
| Visibilidad en los buscadores | CE05-h |

!!! info "Las pruebas con navegadores se entregan siempre"

    El CE05-g se califica con lo que hagas en la formación en empresa. Si la empresa no puede ofrecerte esa tarea, se calificará con las pruebas de esta actividad.

El profesorado te facilitará la rúbrica antes de empezar la actividad.

## 9. Errores que deben evitarse

- Empezar a corregir sin guardar antes los resultados iniciales.
- Declarar «conforme» porque las herramientas dan cero errores.
- Copiar el formulario de la Noche de Jazz: los campos y las condiciones son otros.
- Mostrar el mismo mensaje para cualquier error.
- Decir en la declaración algo distinto de lo que dice el informe.
- Instalar un complemento que promete hacer la web accesible «automáticamente»: no corrige el código.

!!! salto-pagina-pdf ""
