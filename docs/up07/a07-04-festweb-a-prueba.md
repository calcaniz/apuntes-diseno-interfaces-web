---
title: A07.04. FestWeb a prueba
---

# A07.04. FestWeb a prueba

**Duración:** 90 minutos  
**Modalidad:** Actividad **calificable**  
**Realización:** En casa, individual, con posible validación oral  
**Entrega:** ZIP del proyecto e informe en PDF, en Aules, en la fecha indicada en la tarea  
**Criterios evaluados:** CE06-c, CE06-d y CE06-f

## 1. Objetivo

Es la última actividad del módulo y la prueba más sincera de tu web: **otras personas la van a usar**. Descubrirás qué les cuesta, lo mejorarás y comprobarás que ha funcionado.

Al finalizar deberás haber:

- Observado a dos personas usar tu FestWeb.
- Modificado la interfaz a partir de lo que has visto, para su público y su objetivo.
- Comprobado los cambios con una tercera persona.
- Verificado la navegación con distintos periféricos, navegadores y tecnologías.

!!! warning "Puede haber una validación oral"

    Después de la entrega, el profesorado puede pedirte una validación de unos **3 minutos**: explicarás un cambio, a qué observación responde, y harás en directo una modificación pequeña, por ejemplo cambiar un mensaje o añadir un dato al resumen de la reserva.

    No tiene nota propia. Sirve para comprobar que el trabajo es tuyo: los apartados que no sepas explicar se valorarán según lo que demuestres. Entrega solo código que entiendas.

## 2. Punto de partida

Trabaja sobre tu carpeta `festweb` de la A06.04, con la ficha del Festival Mediterráneo y la reserva del taller de guitarra.

Haz dos copias **antes de empezar**: `festweb-antes`, que no tocarás, y `festweb`, en la que harás los cambios.

Si no tienes la reserva, parte del [proyecto base de la UP05](../assets/up05/festweb-base-up05.zip){ download="" } y añade `reserva.html`, con un formulario sencillo: nombre, correo, número de plazas, de 1 a 4, y nivel. Partir de él no resta nota.

No se puede entregar la web de FestWeb Entradas.

## 3. Organización

| Tiempo orientativo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Copiar la carpeta y escribir tres tareas. |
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

1. P1 y P2 hacen las tres tareas con `festweb-antes`. Anota el resultado, el tiempo, los pasos, las dudas y las frases.
2. P3 hace las mismas tareas con la versión mejorada, sin haber visto la anterior.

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

**Capturas:** el antes y el después de dos cambios, el resumen de la reserva y la web en dos de las combinaciones.

Guárdalo como `A07.04_Informe_Nombre_Apellido.pdf`.

## 8. Entrega

Sube a la tarea de Aules:

1. `A07.04_Nombre_Apellido.zip`, con las dos carpetas.
2. `A07.04_Informe_Nombre_Apellido.pdf`.

```text
A07.04_Nombre_Apellido/
├── festweb-antes/    ← la versión que probaron P1 y P2
└── festweb/          ← la versión mejorada
```

Si el ZIP supera el límite de Aules, quita los vídeos de `festweb-antes`.

Antes de entregar, comprueba que:

- [ ] Has descomprimido el ZIP en otra carpeta y las páginas funcionan con Live Server.
- [ ] No hay errores en la consola.
- [ ] `simularFallo` está en `false`.
- [ ] Has reservado una plaza **sin ratón**.
- [ ] En el informe no hay nombres, fotografías ni correos de quienes han participado.

## 9. Evaluación

Esta actividad evalúa tres criterios de la unidad. Los demás, CE06-a, CE06-b y CE06-e, se evalúan en el examen.

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Criterio { .table-cl-secundario .table-bg-principal } |
|---|---|
| Interfaz adaptada a su objetivo y a su público | CE06-c |
| Facilidad de navegación con distintos periféricos | CE06-d |
| Usabilidad en distintos navegadores y tecnologías, con pruebas | CE06-f |

Cada apartado se valora con estos niveles:

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Excelente (100 %) { .table-cl-secundario .table-bg-principal } | Adecuado (70 %) { .table-cl-secundario .table-bg-principal } | Mejorable (40 %) { .table-cl-secundario .table-bg-principal } | Insuficiente (0 %) { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|---|
| **Objetivo y público** | Cuatro cambios que funcionan, tres de ellos ligados a una observación concreta y justificados para su público. La reserva cumple los cuatro puntos. | Los cambios funcionan, pero alguna justificación es genérica. La reserva permite revisar y cambiar, y responde. | Hay menos de tres cambios, o no se relacionan con las pruebas, o la reserva no tiene resumen. | No hay cambios, o la reserva ya no se puede completar. |
| **Periféricos** | La tarea se ha hecho con tres periféricos, con tiempos y pasos. Se comparan y la incidencia tiene una decisión razonada. La reserva es cómoda con teclado y con el dedo. | Están los tres, pero la comparación es breve o queda alguna incomodidad menor. | Faltan un periférico, los pasos o los tiempos. | No hay pruebas, o la reserva no se puede hacer con teclado. |
| **Navegadores, tecnologías y pruebas** | Tres personas con tareas bien escritas, dos motores y una conexión lenta. Los resultados se interpretan sin exagerar. | Está todo, pero alguna tarea da pistas o las conclusiones van más allá de los datos. | Falta la tercera persona, la conexión lenta o el segundo motor. | No hay pruebas o no corresponden a la web entregada. |

## 10. Errores que deben evitarse

- Cambiar la web antes de probarla: no sabrás qué ha mejorado.
- Escribir las mejoras primero y buscar después a quién atribuirlas.
- Pedir opiniones en lugar de proponer tareas.
- Probar la versión final con quien ya vio la anterior.
- Borrar el formulario al volver del resumen.
- Copiar los cambios de FestWeb Entradas sin que nadie haya tenido ese problema en tu web.

!!! salto-pagina-pdf ""
