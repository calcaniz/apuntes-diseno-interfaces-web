---
title: Probar con teclado, zoom y lectores de pantalla
---

# 8. Probar con teclado, zoom y lectores de pantalla

En la UP05 verificamos que la página funciona en navegadores con motores distintos (apartado 9). Ahora añadimos las **tecnologías** con las que se usan esos navegadores.

## 8.1. Teclado

| Tecla { .table-full-container .table-cl-secundario .table-bg-principal } | Qué debe hacer { .table-cl-secundario .table-bg-principal } |
|---|---|
| **Tabulador** / **Mayús + Tabulador** | Avanzar y retroceder por enlaces, botones y campos. |
| **Intro** | Abrir un enlace o pulsar un botón. |
| **Espacio** | Pulsar un botón, marcar una casilla. Fuera de ellos, bajar la página. |
| **Flechas** | Cambiar entre opciones de un grupo. Mover el vídeo o el volumen. |
| **Escape** | Cerrar un menú o una ventana. |

Comprueba: se llega a **todo**, en un orden **lógico**, el foco **se ve** siempre y se puede **salir** de cualquier sitio.

!!! tip "En Mac"

    Safari no pasa por todos los enlaces con el tabulador hasta que se activa en **Ajustes › Avanzado**, con la opción de pulsar el tabulador para destacar cada elemento de la página.

## 8.2. Zoom y texto

1. **Zoom al 200 %:** se lee todo y no se pierde ninguna función (criterio 1.4.4).
2. **Zoom al 400 %** en una ventana de `1280 px`: equivale a una pantalla de `320 px`. El contenido se reorganiza en una columna, **sin desplazamiento horizontal** (criterio 1.4.10). Se exceptúan los mapas y las tablas de datos.
3. **Más espacio entre líneas y letras:** el texto no se corta ni se monta (criterio 1.4.12). Suele fallar en las cajas con `height` fija: usa `min-height`.

Si tu diseño es *mobile first* y usa unidades relativas (UP03), tienes casi todo hecho.

## 8.3. Preferencias del sistema

| Preferencia { .table-full-container .table-cl-secundario .table-bg-principal } | En CSS { .table-cl-secundario .table-bg-principal } | Qué comprobar { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Menos movimiento | `prefers-reduced-motion` | Las animaciones se detienen o se suavizan. |
| Colores forzados (contraste alto de Windows) | `forced-colors` | Los botones se distinguen aunque desaparezcan los fondos. |
| Más contraste | `prefers-contrast` | Los bordes y los textos se refuerzan. |
| Tema oscuro | `prefers-color-scheme` | Si hay versión oscura, también cumple el contraste. |

Con los colores forzados, el sistema sustituye los colores de la página y quita las sombras. Un botón que solo se distingue por su fondo se queda sin forma. La solución es darle siempre un **borde**, aunque sea transparente, como ya hace `.boton` en FestWeb.

Las cuatro preferencias se pueden simular en Chrome: menú de comandos (**Ctrl + Mayús + P**, o **Cmd + Mayús + P** en Mac) y **Mostrar Renderización** (*Show Rendering*).

!!! salto-pagina-pdf ""

## 8.4. Lectores de pantalla

| Lector { .table-full-container .table-cl-secundario .table-bg-principal } | Sistema { .table-cl-secundario .table-bg-principal } | Navegador habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **[NVDA](https://www.nvaccess.org/)** | Windows. Gratuito, se instala. | Chrome o Firefox |
| **VoiceOver** | macOS y iPhone. Incluido. | Safari |
| **TalkBack** | Android. Incluido. | Chrome |
| **Orca** | Linux. Incluido en muchas distribuciones. | Firefox |

Para una primera prueba bastan unas pocas órdenes:

| Acción { .table-full-container .table-cl-secundario .table-bg-principal } | NVDA { .table-cl-secundario .table-bg-principal } | VoiceOver (Mac) { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Activar | **Ctrl + Alt + N** | **Cmd + F5** |
| Callar la voz | **Ctrl** | **Ctrl** |
| Elemento siguiente | **Flecha abajo** | **Ctrl + Opción + →** |
| Siguiente encabezado | **H** | **Ctrl + Opción + Cmd + H** |
| Lista de encabezados y enlaces | **Insert + F7** | **Ctrl + Opción + U** |
| Desactivar | **Insert + Q** | **Cmd + F5** |

Qué escuchar:

1. Al entrar, se anuncia el **título** de la página.
2. La lista de **encabezados** sirve de índice.
3. Cada botón dice **qué hace** y en qué **estado** está.
4. Cada campo se anuncia con su **etiqueta** y su ayuda.
5. Los **cambios** se oyen: al filtrar, «Eventos mostrados: 2».

!!! warning "No eres una persona usuaria experta"

    Estas pruebas detectan errores técnicos. No demuestran que la página sea cómoda: quien usa un lector a diario navega mucho más rápido y de otra manera. En un proyecto real se prueba **con personas con discapacidad**.

## 8.5. La matriz de pruebas

Probar todo con todo es imposible. Se eligen **combinaciones** representativas y se repiten las mismas tareas:

| Tarea { .table-full-container .table-cl-secundario .table-bg-principal } | Chrome + teclado { .table-cl-secundario .table-bg-principal } | Firefox + NVDA { .table-cl-secundario .table-bg-principal } | Safari + VoiceOver { .table-cl-secundario .table-bg-principal } | Chrome al 400 % { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|:---:|:---:|
| Encontrar la hora del concierto inaugural | ✅ | ✅ | ✅ | ✅ |
| Filtrar por «Teatro» | ✅ | ✅ | ✅ | ✅ |
| Ampliar una fotografía y cerrarla | ✅ | ✅ | ✅ | ❌ |
| Reservar plaza en el taller | ✅ | ✅ | ✅ | ✅ |

Debajo se documenta la incidencia, con su decisión, como hicimos en la UP05 (apartado 9.5):

> **Ampliar una fotografía, Chrome al 400 %.** El botón «Cerrar» queda fuera de la ventana y solo se puede cerrar con Escape. **Decisión:** se corrige, porque con el ratón no se puede salir. Se limita la altura de la imagen con `max-height: 70vh`.

Las tareas se describen con **lo que quiere conseguir la persona**, no con lo que hay que pulsar.

!!! example "Práctica guiada · Con los ojos cerrados"

    1. Activa el lector de pantalla de tu sistema y abre `evento.html`.
    2. Abre la lista de encabezados. ¿Podrías ir directamente al programa?
    3. Cierra los ojos, o apaga la pantalla, e intenta averiguar **a qué hora es el teatro de calle**.
    4. Pulsa un filtro. ¿Te enteras de que ha cambiado algo?
    5. Repite la tarea del paso 3 en otro navegador o en el móvil. ¿Se anuncia igual?
    6. Anota dos cosas que no habías visto con las herramientas automáticas.

!!! salto-pagina-pdf ""
