---
title: Fundamentos del diseño visual
---

# 6. Fundamentos del diseño visual

!!! abstract "Sesión 3 · Diseño visual"

    **Apartados:** 6. Fundamentos del diseño visual · 7. Color y tipografía

    **Al terminar la sesión serás capaz de:**

    - Explicar la función comunicativa del diseño visual.
    - Aplicar los principios de composición: equilibrio, alineación, proximidad y repetición.
    - Crear jerarquía visual con el tamaño, el contraste, la posición y el espacio.
    - Construir una paleta de colores con funciones definidas.
    - Comprobar el contraste de una combinación de colores según las WCAG.
    - Elegir tipografías y una escala tipográfica legibles en pantalla.

    **Tiempo orientativo:** 2 h de lectura y práctica guiada.

Ya tenemos la estructura de FestWeb: sabemos qué páginas tendrá y cómo se conectan. Ahora toca decidir **cómo se verá** cada página.

El diseño visual no consiste en que la pantalla «quede bonita». Su objetivo es que la persona **entienda la pantalla de un vistazo**: qué es lo más importante, qué elementos van juntos y qué puede hacer. El tamaño, la posición, el color y el espacio de cada elemento comunican, aunque no lleven texto.

## 6.1. El diseño visual comunica

El diseño visual es el **lenguaje no verbal** de la interfaz. En él se combinan tres dimensiones:

- **Estética:** la apariencia, los colores, el tono. Genera la primera impresión y transmite confianza o desconfianza.
- **Funcionalidad:** que todo funcione: los botones responden, los formularios guardan los datos, los enlaces llevan a su destino.
- **Comunicación visual:** une las dos anteriores. Usa la forma en que percibimos para dirigir la mirada hacia lo importante, agrupar sin necesidad de explicaciones y confirmar lo que ha pasado.

Una web puede ser preciosa y funcionar perfectamente, pero si el botón de compra no destaca, nadie lo encontrará. Ese es un fallo de comunicación visual.

## 6.2. Principios de composición

La **composición** es la forma de colocar los elementos en la pantalla. Muchos de sus principios proceden de la **psicología de la Gestalt**, que estudia cómo el cerebro agrupa y ordena lo que ve.

1. **Equilibrio.** El peso visual de los elementos debe estar compensado.
    - **Simétrico:** los dos lados de un eje central pesan lo mismo. Transmite orden y formalidad, pero puede resultar monótono.
    - **Asimétrico:** los pesos son distintos, pero se compensan. Una imagen grande a la izquierda puede equilibrarse con un bloque de texto y un botón de color intenso a la derecha. Es más dinámico.
2. **Alineación.** Los elementos alineados sobre un mismo eje se perciben como parte de un conjunto, aunque estén separados. Si nada está alineado, el ojo salta de un sitio a otro y la página parece descuidada.
3. **Proximidad.** Lo que está cerca se percibe como relacionado. En un formulario, cada etiqueta (`<label>`) debe estar más cerca de su campo que del campo anterior; si no, no se sabe a qué campo pertenece.
4. **Semejanza y repetición.** Lo que se parece se percibe como del mismo tipo. Si todas las tarjetas de eventos son iguales, la persona aprende a leerlas con la primera y lee las demás sin esfuerzo.

## 6.3. La jerarquía visual

La **jerarquía visual** decide el orden en que se mira la pantalla. Una buena jerarquía hace que la persona vea primero lo más importante, después lo secundario y, por último, los detalles. Para crearla hay cuatro herramientas:

- **Tamaño:** lo grande se ve primero. El título principal (`<h1>`) es más grande que los subtítulos (`<h2>`).
- **Contraste y peso:** lo oscuro, lo grueso y lo saturado destaca sobre lo claro y lo fino. Un botón principal relleno de color destaca más que uno secundario con solo el borde.
- **Posición:** en nuestra cultura leemos de arriba abajo y de izquierda a derecha, así que lo que está arriba a la izquierda se ve antes. Por eso el logotipo suele ir ahí.
- **Espacio:** un elemento rodeado de espacio vacío destaca aunque sea pequeño.

!!! example "Jerarquía en la tarjeta de un evento de FestWeb"

    1. **La fotografía**, por su tamaño, atrae la mirada.
    2. **El título**, en negrita y con el tamaño mayor del texto de la tarjeta.
    3. **La fecha y el lugar**, en un tamaño menor.
    4. **El precio y el botón «Ver entradas»**, abajo. El botón va relleno de color para que se distinga del resto del texto.

    Si todo tuviera el mismo tamaño y el mismo color, la persona tendría que leer la tarjeta entera para saber de qué evento se trata.

## 6.4. El espacio en blanco

El **espacio en blanco** es el espacio vacío entre los elementos: márgenes, separaciones entre bloques, interlineado. No tiene por qué ser blanco; es simplemente el espacio en el que no hay nada.

No es espacio desaprovechado. Es una de las herramientas más útiles del diseño, porque:

- **Agrupa y separa:** poco espacio entre elementos los une; mucho espacio los separa (principio de proximidad).
- **Destaca:** lo que está aislado llama la atención.
- **Facilita la lectura:** un texto con márgenes y buen interlineado cansa mucho menos.
- **Transmite calidad:** las pantallas saturadas parecen desordenadas y poco fiables.

## 6.5. Errores frecuentes de composición

| Error { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo se reconoce { .table-cl-secundario .table-bg-principal } | Consecuencia { .table-cl-secundario .table-bg-principal } | Solución { .table-cl-secundario .table-bg-principal } |
|---|---|---|---|
| **Sin jerarquía** | Todos los textos y botones tienen el mismo tamaño y color. | No se sabe dónde mirar ni cuál es la acción principal. | Usar una escala tipográfica (apartado 7.5) y destacar solo la acción principal. |
| **Saturación** | No hay espacio entre bloques; banners por todas partes. | Cansancio y abandono de la página. | Eliminar lo superfluo y aumentar márgenes y rellenos. |
| **Alineaciones al azar** | Cada bloque empieza en una posición distinta. | Aspecto descuidado; cuesta seguir la lectura. | Alinear todo a una rejilla común. |
| **Contraste insuficiente** | Texto gris claro sobre fondo blanco. | Mucha gente no puede leerlo. | Cumplir el contraste mínimo de las WCAG (apartado 7.4). |

!!! example "Práctica guiada · La prueba del desenfoque"

    Esta prueba comprueba la jerarquía visual de una página: si al desenfocarla sigues sabiendo qué es lo más importante, la jerarquía funciona.

    1. Abre la web de eventos que analizaste en la sesión 1.
    2. Abre las herramientas de desarrollo (`F12`) y ve a la pestaña **Consola**.
    3. Escribe esta línea y pulsa `Intro`:

        ```js
        document.body.style.filter = "blur(4px)";
        ```

        Escríbela a mano: si la pegas, el navegador puede bloquearla por seguridad y pedirte que escribas antes *allow pasting*.

    4. Sin poder leer el texto, responde: ¿qué es lo primero que ves?, ¿encuentras la llamada a la acción?, ¿se distinguen los bloques de contenido?
    5. Recarga la página para quitar el desenfoque.
    6. Escribe qué principios de los apartados 6.2 y 6.3 usa la página para crear su jerarquía y qué cambiarías.
