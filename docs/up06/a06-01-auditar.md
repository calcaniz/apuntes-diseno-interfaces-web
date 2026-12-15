---
title: A06.01. Auditar la accesibilidad de una web
---

# A06.01. Auditar la accesibilidad de una web

**Duración:** 50 minutos y una parte para terminar en casa  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 1  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE05-a, CE05-b, CE05-c y CE05-d

## 1. Objetivo

FestWeb ha recibido una web hecha por otra empresa: la ficha de la **Noche de Jazz en el Faro** y su formulario de reserva. A primera vista está bien. Vamos a descubrir a quién deja fuera y a decidir qué hay que arreglar primero.

Al finalizar deberemos haber:

- Relacionado barreras con las personas a las que afectan y con las normas que obligan a evitarlas.
- Analizado dos documentos de tipo distinto: una página informativa y un formulario.
- Identificado el criterio que incumple cada error y su nivel.
- Ordenado los errores por prioridad y justificado los dos primeros.
- Aplicado el mismo método a una web real.

## 2. Punto de partida

Solo necesitas el navegador. La web con barreras está dentro del laboratorio, y también puedes abrirla aparte:

- [Página del evento](../assets/up06/festweb-barreras/evento.html){ target="_blank" }
- [Formulario de reserva](../assets/up06/festweb-barreras/reserva.html){ target="_blank" }
- [Descargar la web completa (ZIP)](../assets/up06/festweb-barreras.zip){ download="" }

Ten abiertos los apartados 2.2 (principios y criterios), 3.1 (errores frecuentes) y 3.3 (prioridades).

## 3. Organización

### En clase (50 minutos)

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Presentación: usar la web con ratón y, después, solo con teclado. |
| 8 min | Bloque 1. Personas y pautas. |
| 27 min | Bloque 2. Audita las dos páginas. |
| 10 min | Bloque 3. ¿Qué corriges primero? Comparación entre compañeros. |

### Para terminar en casa

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Tiempo orientativo { .table-cl-secundario .table-bg-principal } |
|---|---|
| Retos 3.2 y 3.3: casos y análisis de una web real. | 20 min |
| Completar lo pendiente y descargar el informe. | 10 min |

## 4. Laboratorio

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up06/laboratorio-a0601.html){ .md-button target="_blank" }

<iframe src="../../assets/up06/laboratorio-a0601.html"
        title="Laboratorio de auditoría de accesibilidad"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Personas y pautas | Resolver once casos breves. |
| 2. Audita | Registrar al menos 8 barreras en la página del evento y 5 en el formulario. |
| 3. Decide | Elegir las dos primeras correcciones, resolver cuatro casos y analizar una web real. |

Funcionamiento:

1. Elige un elemento en la página o en la lista. Verás su **código** y sus **datos**: tamaño, contraste, nombre o si recibe el foco.
2. Si hay una barrera, indica el **criterio**, **a quién afecta** sobre todo y su **prioridad**, y regístrala. Si no la hay, pulsa **«Está bien»**.
3. No todos los elementos tienen errores. Los registros equivocados se cuentan en el informe, así que mira antes de responder.
4. El botón **«Usar la página»** permite probarla con el ratón y con el teclado.
5. El progreso se guarda en el navegador.

## 5. Auditar las dos páginas

Sigue los ocho pasos del apartado 3.2. Este orden funciona bien:

1. **Usa la página** solo con el teclado: ¿llegas al menú?, ¿ves dónde estás?, ¿puedes enviar la reserva?
2. Envía el formulario con el correo mal escrito. ¿Entenderías qué ha pasado?
3. Vuelve al modo de revisión y recorre la **lista de elementos** de arriba abajo. El idioma y el título de la pestaña no se ven en la página, pero están en el código.
4. Para cada uno, pregúntate: **¿qué le ocurre a quien no ve la pantalla, no usa el ratón o amplía mucho el texto?**

!!! tip "Elegir entre dos criterios"

    Un mismo error puede incumplir varios. Por ejemplo, un botón que es un `<div>` falla en el teclado (2.1.1) y en el nombre y la función (4.1.2). El laboratorio acepta los que son razonables. En la prioridad, cuenta **la consecuencia**: repasa las definiciones del apartado 3.3.

## 6. Decidir por dónde empezar

Elige las dos barreras que corregirías antes de publicar. Deben ser **críticas**: impiden que alguien termine lo que ha venido a hacer.

En la justificación, explica **qué tarea** queda bloqueada, **a quién** afecta y en cuántas páginas está. «Es un error muy grave» no es una justificación.

## 7. Analizar una web real

Elige una página de un tipo **distinto** de los anteriores: una portada, un mapa, un listado, una tienda o un PDF. Puede ser de un ayuntamiento, un museo, un transporte o un festival.

1. Recórrela con el teclado y amplíala al **200 %**.
2. Revisa el título de la pestaña y los encabezados.
3. Anota tres observaciones. Una puede ser algo que está **bien resuelto**: también se aprende de eso.
4. Compara sus problemas con los de la página del evento.

!!! warning "Mirar sin molestar"

    No completes compras ni envíes formularios reales, y no escribas datos de otras personas.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que:

- Has registrado las barreras de las **dos** páginas.
- Tu justificación habla de tareas y de personas, no solo de criterios.
- La dirección de la web real está completa.

Abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A06.01_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules. **Guarda una copia:** en la A06.02 corregirás estos mismos errores.

## 9. Errores que deben evitarse

- Dar por bueno un `alt` solo porque existe.
- Clasificar como crítico todo lo que es de nivel A.
- Contar como dos errores el mismo fallo repetido en la cabecera de las dos páginas.
- Mirar solo lo que se ve y olvidar el código.
- Elegir una web real sin ningún problema y escribir «todo bien».

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué dos barreras habéis elegido? ¿Coinciden en todo el grupo?
- ¿Cuál no habríais visto sin usar el teclado?
- ¿Qué parte del error es de quien programó la página y qué parte, de quien la diseñó?

!!! salto-pagina-pdf ""
