---
title: El navegador y el contenido multimedia
---

# 2. El navegador y el contenido multimedia

Un vídeo puede funcionar en tu ordenador y fallar en el de otra persona. Para que un contenido multimedia o interactivo funcione tienen que coincidir tres cosas: que el **navegador** sepa interpretarlo, que su **configuración** lo permita y que el **servidor** lo envíe correctamente.

## 2.1. Códecs que admite cada navegador

En la UP04 vimos que la extensión indica el contenedor, pero lo que debe entender el navegador es el **códec** (apartado 5.2). Esta es la situación actual:

| Códec { .table-full-container .table-cl-secundario .table-bg-principal } | Chrome y Edge { .table-cl-secundario .table-bg-principal } | Firefox { .table-cl-secundario .table-bg-principal } | Safari { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **H.264** (MP4) | Sí | Sí | Sí |
| **VP9** (WebM) | Sí | Sí | Sí, en versiones recientes |
| **AV1** (WebM o MP4) | Sí | Sí | Solo en dispositivos con descodificador por hardware |
| **H.265 / HEVC** (MP4) | Depende del dispositivo | Depende del dispositivo | Sí |

De aquí sale la regla que aplicamos en FestWeb: se puede ofrecer un formato más eficiente en la primera `<source>`, pero la última es siempre un **MP4 con H.264**, que funciona en todas partes. Con el audio hacemos lo mismo: Opus primero y MP3 como reserva.

!!! tip "El móvil graba en H.265"

    Muchos móviles guardan sus vídeos en H.265, porque ocupan menos. Si subes ese archivo sin convertir, se verá en Safari y puede quedarse en negro en otros navegadores. Pásalo antes por HandBrake (UP04, apartado 5.6).

!!! salto-pagina-pdf ""

### Preguntar al navegador

El método `canPlayType()` indica si el navegador cree que podrá reproducir un formato:

```js
const video = document.createElement("video");

video.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"');  // H.264 + AAC
video.canPlayType('video/webm; codecs="vp9, opus"');              // VP9 + Opus
```

| Respuesta { .table-full-container .table-cl-secundario .table-bg-principal } | Significado { .table-cl-secundario .table-bg-principal } |
|---|---|
| `"probably"` | Seguramente podrá reproducirlo. |
| `"maybe"` | Es posible, pero faltan datos: suele aparecer si no se indica el códec. |
| `""` (cadena vacía) | No puede reproducirlo. |

Es lo que hace el navegador por su cuenta con el atributo `type` de cada `<source>`: si la respuesta es vacía, pasa a la siguiente **sin descargar el archivo**. Por eso conviene escribir siempre el `type`.

## 2.2. Reproducción automática

Los navegadores bloquean los vídeos que empiezan solos **con sonido**. Las reglas exactas cambian de un navegador a otro, pero en general:

- Un vídeo **silenciado** (`muted`) puede empezar solo.
- Un vídeo **con sonido** solo puede empezar después de una acción, como pulsar un botón.
- En el iPhone, `playsinline` es necesario para que el vídeo se vea dentro de la página en lugar de a pantalla completa.
- La persona usuaria puede cambiar estas reglas para cada web, y el modo de ahorro de batería también puede impedir la reproducción.

Nunca des por hecho que un vídeo automático empezará: prepara un `poster` que tenga sentido por sí solo.

!!! salto-pagina-pdf ""

## 2.3. Configuración y preferencias

Algunas opciones del navegador o del sistema cambian lo que se ve en la página:

| Ajuste { .table-full-container .table-cl-secundario .table-bg-principal } | Efecto { .table-cl-secundario .table-bg-principal } | Cómo nos preparamos { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Reducir movimiento** (sistema) | La persona pide menos animaciones. | `prefers-reduced-motion` (UP03, apartado 5.6). |
| **Bloqueo de cookies o rastreadores** | Los vídeos y mapas externos pueden no cargar. | Un enlace directo al contenido (apartado 3.5). |
| **JavaScript bloqueado o con errores** | No funcionan los filtros ni los botones propios. | El contenido está en el HTML; JavaScript solo lo mejora. |
| **Aceleración por hardware desactivada** | WebGL y los vídeos grandes van a saltos o no funcionan. | Una imagen fija como alternativa. |
| **Permisos del sitio** | Sonido, cámara, micrófono, ubicación o pantalla completa pueden estar bloqueados. | Pedir el permiso solo cuando se necesita y explicar para qué. |

## 2.4. Lo que debe hacer el servidor

A veces el archivo es correcto y el navegador también, pero el vídeo no se reproduce porque el servidor está mal configurado:

- **Tipo MIME.** Con cada archivo, el servidor envía una cabecera `Content-Type` que indica qué es: `video/mp4`, `video/webm`, `audio/mpeg`, `image/svg+xml`, `text/vtt`… Si envía un tipo equivocado, el navegador puede rechazarlo.
- **HTTPS.** La cámara, el micrófono o la ubicación solo funcionan en páginas seguras. Además, una página HTTPS no debe cargar recursos por HTTP: el navegador los bloquea o intenta pedirlos por HTTPS.
- **Peticiones por partes.** Para saltar al minuto 3 de un vídeo, el navegador pide solo ese trozo del archivo. El servidor debe admitirlo, y Safari lo exige para reproducir el vídeo.

GitHub Pages y los servicios de alojamiento habituales ya lo tienen configurado.

!!! warning "No abras la página con doble clic"

    Con doble clic, la dirección empieza por `file://` y no hay servidor. Algunas cosas fallan aunque el código esté bien: los subtítulos `<track>`, los módulos de JavaScript o los vídeos de YouTube incrustados. Abre siempre la página con la extensión **Live Server** de Visual Studio Code.

## 2.5. Mejora progresiva

Con tantas combinaciones posibles, no podemos garantizar que todo se vea igual. Lo que sí podemos hacer es construir por niveles:

1. **Base:** el contenido en HTML, que funciona siempre.
2. **Mejora:** la apariencia y el movimiento con CSS.
3. **Extra:** el comportamiento con JavaScript.

Si falla un nivel, queda el anterior. A esta forma de trabajar se le llama **mejora progresiva**.

En CSS podemos comprobar si el navegador entiende una propiedad con `@supports`:

```css
.galeria {
  display: grid;
  gap: var(--espacio-md);
}

@supports (animation-timeline: view()) {
  /* Solo lo aplica el navegador que entiende esta propiedad */
  .galeria img {
    animation: aparecer linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 60%;
  }
}
```

Quien tenga un navegador que no la entienda verá la galería igual, pero sin el efecto. La animación `aparecer` la escribiremos en la sesión 2 (apartado 4).

!!! example "Práctica guiada · Interrogar a tu navegador"

    1. Abre `evento.html` con Live Server y, en las herramientas de desarrollo, la pestaña **Consola**.
    2. Escribe el código del ejemplo de `canPlayType()` y anota las respuestas.
    3. Prueba también con H.265: `video.canPlayType('video/mp4; codecs="hvc1.1.6.L93.B0"')`.
    4. Repite los pasos en otro navegador. ¿Cambia alguna respuesta?
    5. Con el tráiler en la página, escribe `document.querySelector("video").currentSrc`. ¿Cuál de las `<source>` ha elegido?
    6. En la pestaña **Red**, recarga, selecciona el archivo del tráiler y busca la cabecera **Content-Type** de la respuesta.
    7. Simula la preferencia de movimiento reducido: en Chrome o Edge, abre el menú de comandos con **Ctrl + Mayús + P** (**Cmd + Mayús + P** en Mac), escribe `reduced motion` y elige **Emulate CSS prefers-reduced-motion: reduce**. ¿Qué ocurre con el banner?

!!! salto-pagina-pdf ""
