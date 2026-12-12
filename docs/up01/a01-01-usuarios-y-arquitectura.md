---
title: A01.01. Usuarios y arquitectura de FestWeb
---

# A01.01. Usuarios y arquitectura de FestWeb

**Duración:** 60 minutos  
**Modalidad:** Trabajo individual guiado  
**Realización:** Después de la sesión 2  
**Apartados relacionados:** 3, 4 y 5  
**Entrega:** Informe PDF del laboratorio y PNG del mapa de navegación, en Aules  
**Criterios trabajados:** CE01-c y CE01-e

## 1. Objetivo

Antes de dibujar una sola pantalla de FestWeb hay que decidir **para quién** la diseñamos y **cómo se organiza** su contenido. En esta actividad tomaremos esas decisiones con las técnicas de la sesión 2 y las dejaremos documentadas.

Al finalizar deberemos haber:

- Definido un arquetipo de persona usuaria con sus objetivos y sus frustraciones.
- Clasificado el inventario de contenidos y añadido lo que necesita nuestro arquetipo.
- Agrupado las tarjetas de un card sorting y comparado la propuesta con la de un panel de veinte personas.
- Construido el diagrama jerárquico y el flujo de compra.
- Completado el mapa de navegación en diagrams.net.

!!! info "Las tres actividades de la unidad están encadenadas"

    Lo que decidas aquí no se pierde: el arquetipo y el menú aparecerán en la **A01.02** (color y tipografía), y el árbol de páginas, en la **A01.03** (guía de estilo y plantillas). Al final del laboratorio descargarás el **archivo del proyecto** (`FestWeb_UP01_Nombre_Apellido.json`), que necesitarás para continuar si cambias de ordenador o de navegador.

## 2. Organización de la sesión

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 10 min | Bloque 1. Objetivos de FestWeb y arquetipo. |
| 10 min | Bloque 2. Inventario de contenidos. |
| 15 min | Bloque 3. Card sorting. |
| 15 min | Bloque 4. Árbol, flujo de compra y tipos de enlaces. |
| 10 min | Mapa de navegación en diagrams.net y descargas finales. |

## 3. Laboratorio

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up01/laboratorio-a0101.html){ .md-button target="_blank" }

<iframe src="../../assets/up01/laboratorio-a0101.html"
        title="Laboratorio de usuarios y arquitectura"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Usuario | Responder cinco preguntas sobre objetivos y perfiles, y definir tu arquetipo (nombre, edad, dispositivo, contexto, objetivo y frustraciones) y deducir de él tres decisiones de diseño (apartado 3). |
| 2. Inventario | Clasificar diez elementos en contenidos y funcionalidades, y añadir al menos tres elementos que necesite tu arquetipo (apartado 4.2). |
| 3. Card sorting | Repartir quince tarjetas en grupos con nombre. El laboratorio compara tu propuesta con la de un panel de veinte personas (apartado 4.3). |
| 4. Árbol y flujo | Construir el diagrama jerárquico, colocar cada tarjeta en una página, ordenar el flujo de compra y reconocer tipos de enlaces y estructuras (apartado 5). |
| 5. Pasar a la A01.02 | Descargar el archivo del proyecto. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. Si un reto falla, la tabla de resultados indica qué requisito no se cumple.
3. Tras dos intentos fallidos podrás pedir una pista.
4. El progreso se guarda en el navegador. Si cambias de equipo, hazlo después de descargar el archivo del proyecto.

!!! tip "Tu arquetipo importa"

    Piensa en una persona concreta y distinta de la que aparece en los apuntes. Sus datos tendrán consecuencias: si tiene más de sesenta años o problemas de vista, en la A01.02 se te pedirá un tamaño de texto mayor.

## 4. El mapa de navegación en diagrams.net

Cuando superes el reto 4.1, el laboratorio te permitirá descargar el árbol como archivo **`.drawio`**.

1. Abre [diagrams.net](https://app.diagrams.net/) y elige **Archivo › Abrir desde › Dispositivo**. Selecciona el archivo descargado.
2. La primera página contiene tu **diagrama jerárquico**. Revisa que todas las cajas se lean bien y ajusta su posición si hace falta.
3. Pasa a la página **Mapa de navegación** (pestañas de la parte inferior). Partiendo de una copia del árbol, añade con flechas de otro color:
    - Los enlaces del **menú principal**, que se pueden usar desde cualquier página.
    - Las **migas de pan** desde la ficha del evento.
    - Al menos un **enlace contextual**, por ejemplo, «Eventos similares».
    - El **flujo de compra** que ordenaste en el reto 4.2.
4. Añade una pequeña leyenda que explique el significado de cada tipo de flecha.
5. Comprueba las reglas del apartado 5.2: ninguna página sin salida y la portada siempre a un clic.
6. Exporta esa página con **Archivo › Exportar como › PNG** y llama al archivo `FestWeb_Mapa_Nombre_Apellido.png`.

## 5. Entrega

Antes de entregar, escribe tu nombre en la pestaña **Informe** y descarga:

| Archivo { .table-full-container .table-cl-secundario .table-bg-principal } | Para qué sirve { .table-cl-secundario .table-bg-principal } |
|---|---|
| `A01.01_Laboratorio_Nombre_Apellido.pdf` | Informe con tus respuestas y un código de comprobación. **Se entrega en Aules.** |
| `FestWeb_Mapa_Nombre_Apellido.png` | Mapa de navegación exportado de diagrams.net. **Se entrega en Aules.** |
| `FestWeb_UP01_Nombre_Apellido.json` | Archivo del proyecto. **Guárdalo:** lo necesitarás en la A01.02. |

!!! warning "Errores que deben evitarse"

    - Inventar un arquetipo genérico («usuario de 20 a 60 años al que le gusta todo»). Un arquetipo es **una** persona.
    - Poner más de siete secciones en el primer nivel del menú o dejar contenidos a más de tres clics.
    - Llamar a las secciones con nombres que solo entiende el equipo, como «Módulo B» o «Varios».
    - Entregar el diagrama jerárquico en lugar del mapa de navegación: el mapa muestra **cómo se mueve** la persona, no solo dónde está cada página.
