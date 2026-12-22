---
title: A07.04. FestWeb a prueba
---

# A07.04. FestWeb a prueba

**Duración:** 90 minutos  
**Modalidad:** Actividad **calificable**  
**Realización:** En casa, individual, con una validación de 3 minutos en clase  
**Entrega:** ZIP del repositorio, captura de su historial e informe en PDF, en Aules, en la fecha indicada en la tarea  
**Criterio evaluado:** CE06-c. Las pruebas son la evidencia alternativa del CE06-d y el CE06-f

## 1. Objetivo

Es la última actividad del módulo y la prueba más sincera de tu web: **otras personas la van a usar**. Descubrirás qué les cuesta, lo mejorarás y comprobarás que ha funcionado.

Al finalizar deberás haber:

- Observado a dos personas usar tu FestWeb.
- Modificado la interfaz a partir de lo que has visto, para su público y su objetivo.
- Comprobado los cambios con una tercera persona.
- Verificado la navegación con distintos periféricos, navegadores y tecnologías.

!!! warning "Hay una validación individual"

    En las sesiones posteriores a la entrega harás una validación de unos **3 minutos**: explicarás un cambio, a qué observación responde, y harás en directo una modificación pequeña, por ejemplo cambiar un mensaje o añadir un dato al resumen de la reserva.

    No tiene nota propia: sirve para comprobar que el trabajo es tuyo. Solo se califica lo que demuestres. Si no la superas, los criterios afectados quedan **pendientes** hasta que revises el trabajo y hagas una nueva comprobación. Entrega solo código que entiendas.

## 2. Punto de partida

Trabaja en tu repositorio `festweb-diw`, con la versión `v0.6.0` de la A06.04: la ficha del Festival Mediterráneo y la reserva del taller de guitarra.

**No hace falta copiar la carpeta.** La versión que prueban P1 y P2 es la `v0.6.0`, y queda guardada en el historial. Al comparar `v0.6.0` con la versión final, SourceTree muestra exactamente qué has cambiado.

1. Antes de las pruebas, comprueba en SourceTree que estás en `develop` y que no hay cambios sin confirmar.
2. P1 y P2 prueban la web **tal como está**. Mientras tanto, haz capturas de las pantallas por las que pasan: te servirán para el «antes» del informe.
3. Antes de cambiar nada, pulsa **Git Flow → Iniciar nueva funcionalidad** con el nombre `a07-04-mejoras` y deja Sass compilando.
4. Confirma **cada cambio por separado**, con un mensaje que diga qué has cambiado y por qué, por ejemplo «Resumen antes de confirmar la reserva: P1 dudó de cuántas plazas había pedido».

Si no tienes la reserva, parte del [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" } y añade `reserva.html`, con un formulario sencillo: nombre, correo, número de plazas, de 1 a 4, y nivel. Confírmala y crea la versión `up06` con la etiqueta `v0.6.0` antes de las pruebas. Partir de él no resta nota.

!!! info "Si quieres tener a mano la versión anterior"

    Antes del paso 3, copia la carpeta `festweb-diw` a otra fuera del repositorio, por ejemplo `festweb-antes`. Sirve para repetir una captura, pero **no se entrega**.

No se puede entregar la web de FestWeb Entradas.

## 3. Organización

| Tiempo orientativo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Escribir tres tareas y comprobar el repositorio. |
| 25 min | Probar la web **sin cambios** con dos personas. |
| 30 min | Elegir y programar las mejoras. |
| 10 min | Comprobar las mejoras con una tercera persona. |
| 10 min | Repetir una tarea con distintos periféricos y navegadores. |
| 10 min | Completar el informe. |

Reserva antes la ayuda de las tres personas: cada una necesita unos diez minutos. Puede ser tu familia, tus amistades o alguien de otro grupo, en persona o por videollamada compartiendo la pantalla.

!!! warning "Personas reales, datos reales"

    Explica la prueba, pide permiso y usa **P1**, **P2** y **P3**. No grabes ni incluyas fotografías, nombres o voces. Quien participa usa datos inventados.

## 4. Las pruebas

Prepara **tres tareas** propias:

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Qué comprueba { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Encontrar un dato | Que la información importante se ve. |
| 2. Reservar plaza en el taller | Que el objetivo principal se consigue. |
| 3. La que tú elijas | Algo que creas que puede costar. |

Cuentan una situación, no usan las palabras de tu interfaz y tienen escrita su **condición de éxito**.

1. P1 y P2 hacen las tres tareas con la versión `v0.6.0`, antes de que empieces la rama de mejoras. Anota el resultado, el tiempo, los pasos, las dudas y las frases.
2. P3 hace las mismas tareas con la versión mejorada, sin haber visto la anterior. Para esta prueba, finaliza antes la funcionalidad: P3 prueba lo que hay en `develop`.

## 5. Las mejoras

### Cuatro cambios

Haz **cuatro cambios** en tu web. Como mínimo:

- **Tres** responden a algo que has **observado** en las pruebas.
- Uno mejora la **navegación** o ayuda a orientarse.
- Otro mejora el **contenido o las acciones**: qué se ve, dónde y con qué palabras.

Un mismo cambio puede cumplir dos condiciones. Justifica cada uno con la frase del apartado 5.2: «Como… necesita… cambio… para que…».

### La reserva, sin miedo

Además, todas las entregas deben incluir esto en `reserva.html`:

1. Antes de confirmar, se muestra un **resumen** con lo que se va a reservar.
2. Desde el resumen se puede **volver a cambiar** un dato sin perder los demás.
3. Al confirmar, la página muestra que está trabajando, impide repetir la reserva y termina con un mensaje que dice **qué se ha reservado**.
4. Si la reserva falla, se explica y se puede volver a intentar.

Para simular el envío, usa una función que tarde un par de segundos y que puedas hacer fallar:

```js
// Cambia a true para probar el error. Entrégalo en false.
const simularFallo = false;

function enviarReserva() {
  return new Promise((resolver, rechazar) => {
    setTimeout(() => {
      if (simularFallo) rechazar(new Error("Sin conexión"));
      else resolver();
    }, 2000);
  });
}
```

!!! info "Si nadie tiene dificultades"

    Puede ocurrir, sobre todo si las tareas son muy fáciles. Busca los momentos de duda, los clics de más y las preguntas. Si aun así no tienes tres observaciones, completa la lista con una evaluación heurística (apartado 3.2) e indícalo en el informe.

La web mejorada debe **seguir siendo accesible**: los mensajes nuevos se anuncian y todo funciona con teclado.

## 6. Periféricos, navegadores y tecnologías

Haz tú la tarea de la reserva con la versión **final** en **cuatro combinaciones**:

- Tres periféricos: **ratón** o panel táctil, **teclado** y **dedo**, mejor en un móvil real.
- Al menos **dos motores** de navegador.
- En una de ellas, una **conexión lenta** simulada con las herramientas de desarrollo.

Anota éxito, tiempo, pasos y observaciones, como en el apartado 9.4. Elige una incidencia, o la combinación más incómoda, y decide si se corrige o se acepta.

## 7. El informe

Prepara un PDF de **tres páginas como máximo**, sin contar las capturas:

1. **Objetivo y público:** qué quiere conseguir la web y para quién es.
2. **Método:** las tres tareas con su condición de éxito, y cómo son P1, P2 y P3 en pocas palabras, sin datos que las identifiquen.
3. **Resultados:** tabla con el éxito, el tiempo y los pasos de las tres personas.
4. **Problemas y cambios:** qué has visto, a cuántas personas, gravedad, principio, cambio y justificación.
5. **Después:** qué ha mejorado con P3, qué no, y qué no puedes afirmar con tan pocas personas.
6. **Periféricos y navegadores:** la tabla de las cuatro combinaciones, la incidencia y su decisión.
7. **Siguiente paso:** qué cambiarías si tuvieras otra semana.
8. **Uso de IA:** para qué la has utilizado y qué has revisado o cambiado tú. Declararlo no resta nota. Si no la has usado, indícalo.

**Capturas:** el antes y el después de dos cambios, el resumen de la reserva y la web en dos de las combinaciones.

Guárdalo como `A07.04_Informe_Nombre_Apellido.pdf`.

## 8. Entrega

Antes de entregar, cierra el módulo en tu repositorio:

1. Si has corregido algo después de la prueba con P3, hazlo en otra funcionalidad, por ejemplo `a07-04-ajustes`, y finalízala.
2. Pulsa **Git Flow → Iniciar nueva versión** con el nombre `up07`, comprueba todas las páginas con Live Server y pulsa **Git Flow → Finalizar versión** con la etiqueta `v1.0.0`.
3. Haz una captura del gráfico de SourceTree en la que se vean las etiquetas `v0.6.0` y `v1.0.0` y los commits de cada cambio entre ellas.

Sube a la tarea de Aules:

1. `A07.04_Nombre_Apellido.zip`, con la carpeta `festweb-diw`. **Borra antes `node_modules`**: se recupera con `npm install`. No incluyas `festweb-antes`.
2. `A07.04_Informe_Nombre_Apellido.pdf`.
3. La captura del historial.

Antes de entregar, comprueba que:

- [ ] Has descomprimido el ZIP en otra carpeta y las páginas funcionan con Live Server.
- [ ] No hay errores en la consola.
- [ ] `simularFallo` está en `false`.
- [ ] `assets/css/estilos.css` está compilado con tu versión final de los parciales.
- [ ] Cada uno de los cuatro cambios tiene su propio commit.
- [ ] Has reservado una plaza **sin ratón**.
- [ ] En el informe no hay nombres, fotografías ni correos de quienes han participado.

## 9. Evaluación

Esta actividad evalúa el CE06-c. El CE06-a, el CE06-b y el CE06-e se evalúan en el examen, y el CE06-d y el CE06-f, en la empresa.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } |
|---|---|
| Interfaz adaptada a su objetivo y a su público | CE06-c |
| Facilidad de navegación con distintos periféricos | CE06-d (evidencia alternativa) |
| Usabilidad en distintos navegadores y tecnologías, con pruebas | CE06-f (evidencia alternativa) |

!!! info "Las pruebas se entregan siempre"

    Sin ellas no puedes justificar los cambios del primer apartado. El CE06-d y el CE06-f se califican con lo que hagas en la formación en empresa. Si la empresa no puede ofrecerte esas tareas, se calificarán con las pruebas de esta actividad.

El profesorado te facilitará la rúbrica antes de empezar la actividad.

## 10. Errores que deben evitarse

- Cambiar la web antes de probarla: no sabrás qué ha mejorado.
- Escribir las mejoras primero y buscar después a quién atribuirlas.
- Pedir opiniones en lugar de proponer tareas.
- Probar la versión final con quien ya vio la anterior.
- Borrar el formulario al volver del resumen.
- Copiar los cambios de FestWeb Entradas sin que nadie haya tenido ese problema en tu web.

!!! salto-pagina-pdf ""
