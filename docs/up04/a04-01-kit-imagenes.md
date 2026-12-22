---
title: A04.01. Kit de imágenes de un evento
---

# A04.01. Kit de imágenes de un evento

**Duración:** 50 minutos  
**Modalidad:** Actividad formativa guiada  
**Realización:** Sesión síncrona, después de la sesión 1  
**Entrega:** Informe PDF del laboratorio, en Aules  
**Criterios trabajados:** CE03-a, CE03-b, CE03-c y CE03-d

## 1. Objetivo

FestWeb necesita las imágenes de un nuevo evento: una portada, tres fotografías para las tarjetas y su logotipo. En esta actividad prepararemos ese kit a partir del material original, tal como llegaría de la cámara y del editor, y comprobaremos que cumple los requisitos de la web.

Al finalizar deberemos haber:

- Decidido si se pueden usar distintos recursos según su licencia, y redactado una atribución.
- Recortado y escalado fotografías a una proporción y unas dimensiones exactas.
- Comprimido imágenes en WebP o AVIF respetando un peso máximo.
- Eliminado los metadatos EXIF.
- Optimizado un logotipo SVG sin cambiar su aspecto.
- Nombrado los archivos y anotado sus créditos.

## 2. Material de partida

Descarga el material original. Son recursos del profesorado de DIW, con uso autorizado para FestWeb:

| Archivo { .table-full-container .table-cl-secundario .table-bg-principal } | Descripción { .table-cl-secundario .table-bg-principal } |
|---|---|
| [escenario-original.jpg](../assets/up04/a0401/escenario-original.jpg){ download="" } | Fotografía del escenario, tal como sale del móvil. |
| [publico-original.jpg](../assets/up04/a0401/publico-original.jpg){ download="" } | Fotografía del público. |
| [recinto-original.jpg](../assets/up04/a0401/recinto-original.jpg){ download="" } | Fotografía del recinto. |
| [detalle-original.jpg](../assets/up04/a0401/detalle-original.jpg){ download="" } | Fotografía de un detalle del evento. |
| [logo-festweb-original.svg](../assets/up04/a0401/logo-festweb-original.svg){ download="" } | Logotipo de FestWeb tal como lo guardó el editor. |

Herramientas: [GIMP](https://www.gimp.org/) instalado, y [Squoosh](https://squoosh.app/) y [SVGOMG](https://jakearchibald.github.io/svgomg/) en el navegador.

!!! warning "Guarda los originales aparte"

    Crea una carpeta `a0401` **fuera de tu repositorio** `festweb-diw`, con dos subcarpetas: `originales`, para el material descargado, y `web`, para los archivos que vas a preparar. Nunca sobrescribas un original.

## 3. Organización de la sesión

| Tiempo { .table-full-container .table-cl-secundario .table-bg-principal } | Tarea { .table-cl-secundario .table-bg-principal } |
|---|---|
| 5 min | Presentación, descarga del material y preparación de carpetas. |
| 7 min | Bloque 1. ¿Puedo usarlo? |
| 20 min | Bloque 2. Portada y tarjetas. |
| 8 min | Bloque 3. Logotipo SVG. |
| 5 min | Bloque 4. ¿Cuánto pesa? |
| 5 min | Bloque 5. Créditos y descarga del informe. |

El reto 2.3 «Compara formatos» es de **ampliación**: hazlo si terminas antes de tiempo.

## 4. Laboratorio

El laboratorio comprueba cada reto. En los bloques 2 y 3 **no se trabaja dentro del laboratorio**: preparas los archivos con las herramientas reales y después los seleccionas en el laboratorio, que los analiza en tu navegador. Los archivos no se envían a ningún sitio.

[Abrir el laboratorio en una pestaña nueva ↗](../assets/up04/laboratorio-a0401.html){ .md-button target="_blank" }

<iframe src="../../assets/up04/laboratorio-a0401.html"
        title="Laboratorio de imágenes"
        style="width:100%;height:950px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debes hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. ¿Puedo usarlo? | Resolver siete casos de licencias y redactar una atribución. |
| 2. Portada y tarjetas | Preparar tres imágenes de tarjeta y una portada, y comprobarlas en el laboratorio. |
| 3. Logotipo SVG | Optimizar el logotipo y comprobar que se ve igual que el original. |
| 4. ¿Cuánto pesa? 🎯 | Estimar cuánto pesará una fotografía preparada de cinco formas distintas. Cuanto más cerca, más puntos. |
| 5. Créditos | Escribir el `creditos.txt` de los archivos preparados. |

Funcionamiento:

1. Cada reto indica en el recuadro **«Para superar este reto»** qué se va a comprobar.
2. Si un reto falla, la tabla de resultados indica qué requisito no se cumple y qué valor se ha obtenido.
3. Tras dos intentos fallidos podrás pedir una pista.
4. El progreso se guarda en el navegador, pero los archivos no: si recargas la página, tendrás que volver a seleccionarlos para comprobar un reto pendiente.

## 5. Preparación de las tarjetas

Las tarjetas usan la proporción `16:10` y se exportan a `1200 × 750 px`. Elige tres de las cuatro fotografías.

1. Abre la fotografía en GIMP.
2. Recorta con la herramienta **Recortar** (`Mayús + C`), marcando **Fijo** › **Relación de aspecto** `16:10`.
3. Escala con **Imagen › Escalar imagen** a `1200` px de anchura. Comprueba que la altura es `750`.
4. Exporta en WebP de una de estas dos formas:
    - **Desde GIMP:** **Archivo › Exportar como**, con un nombre terminado en `.webp`. Ajusta la calidad y desmarca **Guardar datos Exif** y **Guardar datos XMP**.
    - **Con Squoosh:** exporta desde GIMP en PNG, abre el PNG en Squoosh, elige **WebP** y busca la calidad más baja en la que no se notan artefactos.
5. Nombra el archivo según su contenido: `festival-escenario-tarjeta.webp`, `festival-publico-tarjeta.webp`…

!!! tip "Elige bien el recorte"

    Al recortar a `16:10` se pierde parte de la foto. Coloca el recorte de forma que lo importante quede dentro: el artista, el escenario o el detalle que da sentido a la imagen.

## 6. Preparación de la portada

La portada usa la proporción `12:5` y se exporta a `1920 × 800 px`, con un máximo de 300 KB. Usa la fotografía que no hayas utilizado en las tarjetas.

El proceso es el mismo, pero con la relación de aspecto `12:5` y la anchura de `1920` px. Puedes exportarla en WebP o en AVIF.

## 7. Optimización del logotipo

1. Abre [SVGOMG](https://jakearchibald.github.io/svgomg/) y carga `logo-festweb-original.svg` con **Open SVG**.
2. Observa el peso original y el optimizado en la parte inferior.
3. En la lista de opciones, comprueba que **Remove viewBox** está **desactivada**: sin `viewBox`, el logotipo no se adapta al tamaño de su contenedor.
4. Descarga el resultado y renómbralo a `logo-festweb.svg`.

Como alternativa, en Inkscape puedes usar **Archivo › Guardar como** y elegir el formato **SVG optimizado**.

## 8. Comprobaciones finales

Antes de descargar el informe, revisa que:

- Todos los archivos de la carpeta `web` tienen nombres en minúsculas, con guiones y sin tildes.
- Ningún archivo de la carpeta `web` supera su peso máximo.
- Los originales siguen intactos en `originales`.
- Tu `creditos.txt` tiene una línea por archivo.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.01_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### Guardar los archivos en FestWeb

Los archivos de la carpeta `web` forman parte de FestWeb, así que se guardan en tu repositorio. En la A04.03 los incorporarás a la ficha del evento.

1. En SourceTree, pulsa **Git Flow → Iniciar nueva funcionalidad** con el nombre `a04-01-kit-imagenes`.
2. Copia los archivos de `web` en estas carpetas de `festweb-diw` (créalas si no existen):

    | Archivos { .table-full-container .table-cl-secundario .table-bg-principal } | Carpeta del repositorio { .table-cl-secundario .table-bg-principal } |
    |---|---|
    | Las tres imágenes de tarjeta | `assets/img/eventos` |
    | La portada, en todos sus formatos | `assets/img/portadas` |
    | `logo-festweb.svg` | `assets/img/iconos` |
    | Las líneas de tu `creditos.txt` | Al final de `assets/creditos.txt`, que ya tiene las de las ilustraciones de la portada |

3. Confírmalos con un mensaje que explique el cambio, por ejemplo «Añadir el kit de imágenes del Festival Mediterráneo», y pulsa **Git Flow → Finalizar funcionalidad**.

Los originales no se copian: se quedan en `a0401/originales`, fuera del repositorio, porque no se publican.

## 9. Errores que deben evitarse

- Redimensionar sin recortar antes: la imagen se deforma o no alcanza la proporción exacta.
- Exportar desde una versión ya comprimida en lugar de desde el original.
- Dejar los datos EXIF, que pueden incluir la ubicación GPS.
- Renombrar un JPEG a `.webp`: la extensión no cambia el formato real, y el laboratorio lo detecta.
- Eliminar el `viewBox` del SVG.
- Bajar tanto la calidad que aparecen artefactos visibles solo para cumplir el peso.

## 10. Puesta en común

Al final de la sesión comentaremos:

- ¿Qué calidad habéis elegido para las tarjetas? ¿Coincide entre compañeros?
- ¿En qué ronda de «¿Cuánto pesa?» habéis fallado más? ¿Por qué?
- Mira las propiedades de una fotografía hecha con tu móvil. ¿Qué datos EXIF contiene? ¿Incluye la ubicación? ¿Y las fotografías de la actividad?
