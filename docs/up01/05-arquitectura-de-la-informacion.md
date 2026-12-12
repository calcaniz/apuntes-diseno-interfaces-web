---
title: Arquitectura de la información
---

# 4. Arquitectura de la información

Ya sabemos para quién diseñamos FestWeb y qué quieren hacer esas personas. Ahora hay que decidir **qué contenidos tendrá la web y cómo se agrupan**: ¿los conciertos y el teatro van en la misma sección?, ¿la sección se llama «Agenda», «Eventos» o «Programación»?

La **arquitectura de la información (AI)** es la disciplina que organiza, agrupa y pone nombre a los contenidos de una web para que las personas encuentren lo que buscan con el menor esfuerzo posible.

Es el equivalente a los **planos de un edificio**: antes de levantar paredes se decide cuántas habitaciones habrá, cómo se pasa de una a otra y qué cartel lleva cada puerta. Una buena arquitectura:

- Hace que la persona entienda rápidamente cómo está organizada la web y no se pierda.
- Reduce el esfuerzo mental, porque la información llega en bloques lógicos.
- Facilita el desarrollo, porque la estructura de páginas se convierte directamente en la estructura de carpetas, rutas y menús del proyecto.

## 4.1. Principios de la arquitectura de la información

| Principio { .table-full-container .table-cl-secundario .table-bg-principal } | Qué significa { .table-cl-secundario .table-bg-principal } | En FestWeb { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Organizar** | Clasificar los contenidos con un criterio coherente: por tema, por fecha, por lugar, por público… | Los eventos se clasifican por categoría: música, deporte y cultura. |
| **Agrupar** | Reunir lo que está relacionado y separar lo que no lo está. | La fecha, el lugar y el precio de un evento aparecen juntos en su tarjeta. |
| **Etiquetar** | Elegir el nombre de cada sección, enlace o botón. Debe ser corto, claro y con las palabras que usa la persona usuaria, no las de la empresa. | «Eventos» se entiende mejor que «Agenda cultural integrada». |
| **Jerarquizar** | Decidir qué es más importante y qué es un detalle. | Primero el título y la fecha; después la descripción completa. |
| **Ser consistente** | Mantener los mismos criterios y nombres en toda la web. | Si en el menú pone «Eventos», la página no puede titularse «Programación». |

Dos reglas ayudan a comprobar si la arquitectura facilita el acceso a la información:

- **Menor esfuerzo:** llegar a la información importante con los mínimos pasos, desplazamientos y búsquedas.
- **Visibilidad progresiva:** mostrar al principio solo lo básico y dejar que la persona despliegue los detalles cuando los necesite. La tarjeta de un evento muestra el título, la fecha y el precio; la ficha completa, el programa, el mapa y las condiciones.

## 4.2. Inventario de contenidos

Antes de organizar los contenidos hay que saber cuáles son. El **inventario de contenidos** es una lista completa de todo lo que tendrá la web. Conviene distinguir dos tipos de elementos:

- **Contenidos:** lo que la persona lee, ve o escucha. Textos, fotografías, vídeos, datos.
- **Funcionalidades:** lo que la persona hace. Buscar, filtrar, registrarse, comprar.

Para no olvidarnos de nada, el inventario se construye a partir de tres fuentes:

- **Los requisitos del proyecto:** lo que el cliente necesita que haga la web.
- **El análisis de la competencia** (*benchmarking*): qué ofrecen las webs parecidas que ya existen.
- **Las tareas de los arquetipos:** qué información necesita cada persona en cada paso de sus tareas clave.

!!! example "Inventario de FestWeb (fragmento)"

    | Elemento { .table-full-container .table-cl-secundario .table-bg-principal } | Tipo { .table-cl-secundario .table-bg-principal } | Fuente { .table-cl-secundario .table-bg-principal } |
    |---|---|---|
    | Ficha del evento: título, fecha, lugar, precio, descripción | Contenido | Requisitos |
    | Galería de fotografías del evento | Contenido | Competencia |
    | Buscador de eventos | Funcionalidad | Tareas de Lucía |
    | Filtros por fecha, ciudad y precio | Funcionalidad | Tareas de Lucía |
    | Compra de entradas sin registro | Funcionalidad | Tareas de Lucía |
    | Preguntas frecuentes | Contenido | Competencia |
    | Formulario de contacto | Funcionalidad | Requisitos |

## 4.3. Card sorting

Con el inventario completo surge la pregunta: ¿cómo agrupamos todos esos elementos? La respuesta no debería darla el equipo de desarrollo, sino las propias personas usuarias. Para eso se usa el **card sorting** u ordenación de tarjetas.

Se escribe cada elemento del inventario en una tarjeta, de papel o digital, y se pide a varias personas que las agrupen de la forma que les parezca más lógica. Hay tres modalidades:

- **Abierto:** las personas crean los grupos y les ponen nombre. Sirve para descubrir cómo organizan mentalmente los contenidos. Es el más adecuado al empezar un proyecto.
- **Cerrado:** los grupos ya están creados y las personas solo colocan las tarjetas. Sirve para comprobar si una organización ya pensada funciona.
- **Híbrido:** se dan unos grupos de partida, pero se pueden crear otros o cambiarles el nombre.

Al terminar se comparan los resultados de todas las personas. Las tarjetas que casi todos colocan juntas formarán una sección; los nombres de grupo que más se repiten son buenos candidatos para el menú. Las tarjetas que cada persona coloca en un sitio distinto son una señal de alarma: o su nombre no se entiende o pueden necesitar estar en dos sitios.

!!! example "Práctica guiada · Card sorting abierto de FestWeb"

    Trabaja con dos o tres compañeros. Uno hace de moderador y los demás, de participantes.

    1. Escribe cada uno de estos elementos en un pósit o en una tarjeta de papel: *Conciertos*, *Teatro*, *Cine al aire libre*, *Mis entradas*, *Favoritos*, *Preguntas frecuentes*, *Cómo llegar*, *Política de devoluciones*, *Publicar un evento*, *Contacto*, *Eventos gratuitos*, *Este fin de semana*, *Iniciar sesión*, *Aviso legal*, *Carreras populares*.
    2. Mezcla las tarjetas y entrégalas a los participantes. Pídeles que las agrupen como les parezca lógico y que pongan un nombre a cada grupo. El moderador no debe dar pistas.
    3. Pide a los participantes que expliquen en voz alta por qué han hecho cada grupo. Anota las dudas: suelen señalar etiquetas confusas.
    4. Fotografía el resultado y repite con otro grupo de compañeros.
    5. Compara las fotografías: ¿qué tarjetas aparecen siempre juntas?, ¿qué nombres de grupo se repiten?, ¿qué tarjetas cambian de grupo cada vez?
    6. Propón con esos datos las secciones del menú principal de FestWeb. Las usarás en la práctica guiada del apartado 5.
