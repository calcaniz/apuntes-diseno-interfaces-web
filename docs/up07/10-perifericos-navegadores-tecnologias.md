---
title: Periféricos, navegadores y tecnologías
---

# 9. Periféricos, navegadores y tecnologías

Una web fácil con ratón en un monitor grande puede ser muy difícil con el pulgar en un móvil. La última verificación comprueba que la **facilidad**, y no solo el funcionamiento, se mantiene en cada situación.

## 9.1. Cada periférico, su manera

| Periférico { .table-full-container .table-cl-secundario .table-bg-principal } | Qué cambia { .table-cl-secundario .table-bg-principal } | Qué comprobar { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Ratón** | Precisión alta. Puede pasar por encima sin pulsar. | Nada importante depende de `:hover`. |
| **Panel táctil** | Más lento y con gestos. | El desplazamiento no queda atrapado en mapas o carruseles. |
| **Dedo** | Tapa lo que toca. No hay `:hover`. | Botones amplios y separados, al alcance del pulgar. |
| **Teclado** | Avanza elemento a elemento. | Orden lógico, foco visible y **pocas pulsaciones** hasta lo importante. |
| **Mando de televisión o consola** | Cuatro direcciones y un botón. | Elementos alineados y foco muy visible. |
| **Voz** | Se dice lo que se lee. | El nombre del botón es el texto que se ve. |
| **Pulsador o lector de pantalla** (UP06) | Recorrido lineal. | Encabezados y enlace para saltar al contenido. |

El teclado también mide la usabilidad. Cuenta las pulsaciones de tabulador hasta «Comprar»: si son cuarenta, la página es accesible, pero **no es cómoda**.

!!! salto-pagina-pdf ""

## 9.2. Adaptar la interfaz al periférico

CSS no sabe si la pantalla es «un móvil», pero sí **cómo se apunta**:

```css
/* Dedo u otro puntero poco preciso: más espacio */
@media (pointer: coarse) {
  .filtro {
    min-height: 2.75rem;
    padding-inline: var(--espacio-md);
  }
}

/* Solo si se puede pasar por encima sin pulsar */
@media (hover: hover) {
  .tarjeta-evento:hover {
    border-color: var(--color-texto);
  }
}
```

Un portátil con pantalla táctil tiene los dos. `pointer` y `hover` describen el periférico **principal**; con `any-pointer: coarse` se pregunta si hay **alguno** táctil. Por eso, el tamaño no debería depender de acertar: si el botón es cómodo para un dedo, lo es también para el ratón.

Los formularios agradecen el **teclado adecuado**:

| Dato { .table-full-container .table-cl-secundario .table-bg-principal } | Atributo { .table-cl-secundario .table-bg-principal } | Teclado del móvil { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Correo | `type="email"` | Con `@`. |
| Teléfono | `type="tel"` | Numérico. |
| Código postal | `inputmode="numeric"` | Números, sin flechas para subir y bajar. |
| Búsqueda | `type="search"` | Con la tecla «Buscar». |

!!! salto-pagina-pdf ""

## 9.3. Navegadores y tecnologías

Ya sabemos comprobar que una página **funciona** en Blink, Gecko y WebKit (UP05, apartado 9). Ahora la pregunta es si **sigue siendo fácil**. Cambian cosas que no controlamos:

- Los controles de fecha, los desplegables y las casillas tienen otro aspecto en cada navegador.
- En el móvil, la barra del navegador y el teclado **tapan** parte de la pantalla.
- El modo oscuro, el tamaño de letra del sistema y los bloqueadores de anuncios alteran el diseño.
- Una conexión lenta cambia el orden en que aparece el contenido (apartado 6.5).

## 9.4. Repetir la misma tarea

Se repite **una tarea completa** en combinaciones representativas y se anotan las mismas medidas que en la prueba con personas:

| Comprar dos entradas { .table-full-container .table-cl-secundario .table-bg-principal } | Éxito { .table-cl-secundario .table-bg-principal } | Tiempo { .table-cl-secundario .table-bg-principal } | Pasos { .table-cl-secundario .table-bg-principal } | Observación { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|:---:|---|
| Chrome, ratón | ✅ | 38 s | 7 clics | |
| Firefox, teclado | ✅ | 74 s | 31 pulsaciones | Los filtros obligan a pasar por ocho botones. |
| Safari, iPhone, dedo | ⚠️ | 65 s | 11 toques | El teclado tapa el botón «Comprar». |
| Chrome, 3G simulado | ✅ | 92 s | 7 clics | El precio tarda 6 s en aparecer. |

!!! salto-pagina-pdf ""

Debajo, la decisión para cada incidencia:

> **Safari en iPhone, con el dedo.** Al escribir el correo, el teclado tapa el botón y no se sabe que hay que bajar. **Gravedad 3.** **Decisión:** se corrige. Se añade `enterkeyhint="done"` al último campo, para poder terminar desde el propio teclado.

Es normal que con teclado se tarde más. Lo que se busca son **diferencias que no deberían existir**: una tarea que solo falla en un sitio o un periférico que necesita el triple de pasos.

!!! salto-pagina-pdf ""

## 9.5. El informe de usabilidad

| Apartado { .table-full-container .table-cl-secundario .table-bg-principal } | Contenido { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Objetivo** | Qué se quería saber y para qué personas. |
| **Método** | Técnicas, tareas, número de participantes, navegadores y periféricos. |
| **Resultados** | Éxito, tiempo y SUS. Antes y después, si se ha corregido. |
| **Problemas** | Qué ocurre, a cuántas personas, principio, gravedad y propuesta. |
| **Lo que funciona** | Para no estropearlo en la siguiente versión. |
| **Siguiente paso** | Qué se cambia primero y cuándo se vuelve a probar. |

Un informe útil cabe en **dos páginas**. Si es más largo, nadie lo leerá: también los documentos tienen usabilidad.

!!! example "Práctica guiada · La misma tarea, cuatro maneras"

    1. Elige una tarea de tu FestWeb, por ejemplo reservar plaza en el taller.
    2. Hazla con **ratón** y con **teclado** en el ordenador. Cuenta clics, pulsaciones y segundos.
    3. Repítela en otro navegador de **motor distinto**.
    4. Hazla en el **móvil**, con una sola mano.
    5. Completa una tabla como la del apartado 9.4.
    6. ¿Cuál ha sido la más incómoda? Propón un cambio y comprueba que no empeora las demás.

---

## Resumen de la sesión 3

- Cada técnica responde a una pregunta. Sin usuarios se encuentran problemas **probables**; con usuarios, los **reales**; con datos de uso, **cuántas** veces ocurren.
- Con unas **cinco personas** se descubre la mayoría de los problemas. Es mejor probar poco y a menudo.
- Una buena **tarea** cuenta una situación y no da pistas.
- Al moderar se observa y se calla. **Se prueba la web, no a la persona.**
- Se mide el éxito, el tiempo, los pasos y la satisfacción. El **SUS** va de 0 a 100, no es un porcentaje y su media es 68.
- La facilidad se comprueba también con **ratón, teclado y dedo**, en **navegadores distintos** y con conexiones lentas.

## Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. La analítica dice que el 70 % abandona en el formulario. ¿Ya sabes qué hay que cambiar?"

    No. Sabes **qué** ocurre, pero no **por qué**. Hace falta observar a alguien rellenándolo (apartado 7.3).

??? question "2. Tienes el menú en un papel y nada programado. ¿Cómo compruebas que se entiende?"

    Con una **prueba de árbol** (apartado 7.4).

??? question "3. ¿Qué es mejor: quince personas en una prueba o cinco en tres pruebas?"

    **Cinco en tres pruebas**, corrigiendo entre una y otra (apartado 8.1).

??? question "4. «Pulsa en Programa y filtra por teatro». ¿Qué le pasa a esta tarea?"

    Da la solución y usa las palabras de la interfaz. Solo comprueba si la persona obedece (apartado 8.2).

??? question "5. Durante la prueba te preguntan «¿es aquí?». ¿Qué respondes?"

    «¿Qué harías si yo no estuviera?». Cualquier pista cambia el resultado (apartado 8.3).

??? question "6. Una persona responde 3 a las diez frases del SUS. ¿Qué puntuación obtiene?"

    **50**. Cada frase suma 2 puntos: 20 en total, por 2,5 (apartado 8.4).

??? question "7. El SUS da un 72. ¿Significa que el 72 % de las personas está satisfecho?"

    No. Es una puntuación de 0 a 100, no un porcentaje. Está algo por encima de la media, que es 68 (apartado 8.4).

??? question "8. Para ver el precio hay que pasar el ratón por encima de la tarjeta. ¿Con qué periféricos falla?"

    Con el dedo y con el teclado, entre otros: no hay `:hover` que lo muestre (apartado 9.1).

??? question "9. Una tarea se consigue con teclado, pero necesita cuarenta pulsaciones. ¿Hay algún problema?"

    Sí, de **usabilidad**. Es posible, pero muy incómodo (apartado 9.1).

!!! salto-pagina-pdf ""
