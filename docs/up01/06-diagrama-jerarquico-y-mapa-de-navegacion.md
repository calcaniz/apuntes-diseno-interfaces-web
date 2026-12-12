---
title: Diagrama jerárquico y mapa de navegación
---

# 5. Diagrama jerárquico y mapa de navegación

Con el inventario y el card sorting sabemos **qué contenidos** tendrá FestWeb y **cómo los agrupan** las personas usuarias. Ahora vamos a dibujarlo. Usaremos dos representaciones que se complementan:

- El **diagrama jerárquico** muestra **dónde está** cada página dentro de la estructura.
- El **mapa de navegación** muestra **cómo se llega** a cada página y **cómo se vuelve**.

## 5.1. El diagrama jerárquico

El **diagrama jerárquico** representa todas las páginas de la web en forma de **árbol**: una página de partida arriba y, debajo, las páginas que dependen de ella.

Para leerlo y dibujarlo se usan estos términos:

- **Raíz:** la página de la que parte todo. Normalmente, la de inicio.
- **Padre e hijo:** una página padre agrupa a las páginas hijas que cuelgan de ella. «Categorías» es la página padre de «Música».
- **Hermanas:** páginas del mismo nivel con el mismo padre. «Música» y «Deporte» son hermanas.
- **Profundidad:** número de niveles que hay que bajar desde la raíz para llegar a una página.

!!! example "Diagrama jerárquico de FestWeb"

    ```text
    Inicio
    ├── Eventos
    │   └── Ficha del evento
    │       └── Compra de entradas
    ├── Categorías
    │   ├── Música
    │   ├── Deporte
    │   └── Cultura
    ├── Mi cuenta
    │   ├── Mis entradas
    │   └── Favoritos
    └── Contacto
        └── Preguntas frecuentes
    ```

    El primer nivel (Eventos, Categorías, Mi cuenta y Contacto) se convertirá en el **menú principal**. Este árbol servirá también para organizar las carpetas y los archivos del proyecto.

Al dibujar el árbol hay que vigilar su **forma**, porque delata problemas de organización:

- **Demasiado profundo:** muchos niveles con pocas páginas en cada uno. La persona tiene que bajar y bajar sin saber si va por buen camino.
- **Demasiado plano:** casi todo en el primer nivel. El menú principal acaba con quince opciones y es imposible elegir.

Lo recomendable es un equilibrio: entre **cuatro y siete secciones** en el primer nivel y la información importante a **no más de tres niveles** de profundidad.

Antes de dar el diagrama por terminado, compruébalo con estas preguntas:

- **Claridad:** ¿se entiende la estructura de un vistazo?
- **Coherencia:** ¿cada sección agrupa solo contenidos relacionados?
- **Profundidad:** ¿lo importante está a tres niveles o menos?
- **Etiquetas:** ¿los nombres son claros y son los que usan las personas usuarias?
- **Completitud:** ¿aparecen todos los elementos del inventario?

## 5.2. El mapa de navegación

El diagrama jerárquico tiene una limitación: en él, cada página tiene un único padre. En la realidad, a la ficha de un evento se puede llegar desde la portada, desde una categoría, desde el buscador o desde favoritos. El **mapa de navegación** representa todas esas conexiones.

Resumiendo:

| Herramienta { .table-full-container .table-cl-secundario .table-bg-principal } | Responde a… { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Inventario de contenidos** (apartado 4.2) | ¿Qué hay? |
| **Diagrama jerárquico** | ¿Dónde está? |
| **Mapa de navegación** | ¿Cómo se llega y cómo se vuelve? |

En el mapa se dibujan las **pantallas** como cajas y los **enlaces** entre ellas como flechas. Los enlaces pueden ser de tres tipos:

- **Verticales:** bajan de una sección a una subsección o a un detalle. De «Categorías» a «Música».
- **Transversales:** saltan de una rama del árbol a otra sin pasar por la raíz. De una ficha de evento a «Eventos similares» de otra categoría.
- **De retorno:** devuelven a un nivel superior o deshacen un paso. El logotipo que lleva a Inicio, las migas de pan o el botón «Volver».

### Flujos de usuario

Un **flujo de usuario** (*user flow*) es el camino que recorre una persona para completar una tarea clave. Se dibuja aparte porque es la ruta más importante del mapa y no puede tener obstáculos.

!!! example "Flujo de compra de FestWeb"

    ```text
    Inicio → Ficha del evento → Elegir entradas → Datos y pago → Confirmación
    ```

    En cada paso debe poder volverse atrás sin perder lo elegido, y el precio total debe estar visible desde «Elegir entradas» (frustración de Lucía, apartado 3.2).

### Tipos de estructura de navegación

| Estructura { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo funciona { .table-cl-secundario .table-bg-principal } | Uso habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Lineal** | Los pasos se siguen en un orden fijo: anterior y siguiente. | Procesos de compra, formularios por pasos, cuestionarios. |
| **Jerárquica** | Se baja por el árbol y hay que subir para cambiar de rama. | Webs informativas con secciones bien separadas. |
| **En red** | Casi todas las pantallas están conectadas entre sí. | Redes sociales y aplicaciones con menú global. |
| **Mixta** | Combina las anteriores. | La mayoría de las webs reales, como FestWeb: jerárquica para explorar y lineal para comprar. |

### Reglas para no dejar a nadie atrapado

- **Siempre hay salida:** desde cualquier pantalla debe haber al menos **dos formas** de volver o salir, por ejemplo, el logotipo y las migas de pan.
- **Lo importante, siempre a mano:** el acceso a la tarea principal debe estar disponible desde cualquier página relevante. En FestWeb, el buscador de eventos está en la cabecera de todas las páginas.

!!! example "Práctica guiada · El diagrama jerárquico de FestWeb en diagrams.net"

    Parte de las secciones que propusiste tras el card sorting (apartado 4.3).

    1. Abre [diagrams.net](https://app.diagrams.net/). Cuando te pregunte dónde guardar, elige **Dispositivo** y pulsa **Crear nuevo diagrama › Diagrama en blanco**.
    2. Arrastra un **rectángulo** desde el panel **General** y escribe *Inicio* con doble clic. Será la raíz.
    3. Añade una caja por cada sección del primer nivel. Para unirlas, pasa el ratón sobre *Inicio* y arrastra una de las flechas azules hasta cada caja.
    4. Completa el segundo y el tercer nivel. Usa el mismo tamaño de caja para todas las páginas del mismo nivel.
    5. Revisa el diagrama con las cinco preguntas del apartado 5.1. Si algún contenido está a más de tres niveles, reorganízalo.
    6. En una página nueva del mismo archivo (pestaña **+** de la parte inferior), dibuja el **flujo de compra** con cajas y flechas, de izquierda a derecha.
    7. Guarda el archivo con **Archivo › Guardar** (formato `.drawio`) para poder editarlo después, y expórtalo con **Archivo › Exportar como › PNG**.

---

## Resumen de la sesión 2

- El **diseño centrado en el usuario** pone a las personas en el centro de todas las decisiones. Se empieza por definir los **objetivos** de la web y los **arquetipos** de usuario.
- Las **tareas clave** deben ser cortas, destacadas visualmente y a prueba de errores. Importa más que cada paso dé seguridad que contar clics.
- El **Design Thinking** organiza el trabajo en cinco fases que se repiten: empatizar, definir, idear, prototipar y testear.
- La **arquitectura de la información** organiza, agrupa, etiqueta y jerarquiza los contenidos con consistencia.
- El **inventario** dice qué hay; el **card sorting** descubre cómo lo agrupan las personas usuarias.
- El **diagrama jerárquico** dice dónde está cada página; el **mapa de navegación**, cómo se llega y cómo se vuelve.

## Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. El cliente quiere que la portada de FestWeb tenga un vídeo a pantalla completa «porque queda moderno». ¿Qué le preguntarías desde el diseño centrado en el usuario?"

    Si ese vídeo ayuda a las personas usuarias a conseguir su objetivo, que es encontrar un evento y comprar una entrada. Además, para un arquetipo como Lucía, que usa el móvil con poca cobertura, un vídeo pesado sería un obstáculo (apartados 3.1 y 3.2).

??? question "2. ¿En qué se diferencia un arquetipo de un usuario imaginado por el equipo?"

    En que el arquetipo se construye con datos reales de encuestas, entrevistas o estadísticas. Por eso sus decisiones se pueden justificar (apartado 3.2).

??? question "3. En el testeo, varias personas no encuentran el botón de compra. ¿A qué fase del Design Thinking volverías?"

    A idear, para buscar otra solución, y después a prototipar y testear de nuevo. Las fases se repiten: eso es la iteración (apartado 3.4).

??? question "4. ¿«Formulario de contacto» es un contenido o una funcionalidad?"

    Una funcionalidad, porque la persona usuaria hace algo con él: escribir y enviar un mensaje (apartado 4.2).

??? question "5. Estás creando una web desde cero y no sabes cómo agruparían los contenidos los usuarios. ¿Qué tipo de card sorting harías?"

    Abierto, porque los participantes crean los grupos y les ponen nombre, y eso descubre cómo organizan mentalmente la información (apartado 4.3).

??? question "6. El menú principal de una web tiene catorce opciones. ¿Qué problema tiene su diagrama jerárquico?"

    Es demasiado plano: hay demasiadas opciones en el primer nivel y cuesta elegir. Habría que agrupar las secciones en cuatro a siete bloques (apartado 5.1).

??? question "7. Desde la ficha de un concierto hay un enlace a una obra de teatro relacionada. ¿Qué tipo de enlace es?"

    Transversal, porque salta de una rama del árbol (Música) a otra (Cultura) sin pasar por la raíz (apartado 5.2).

??? question "8. ¿Qué estructura de navegación tiene el proceso de compra de FestWeb? ¿Y la web completa?"

    El proceso de compra es lineal: los pasos siguen un orden fijo. La web completa es mixta: jerárquica para explorar los eventos y lineal para comprar (apartado 5.2).
