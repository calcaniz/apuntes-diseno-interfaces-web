---
title: Transiciones y animaciones con CSS
---

# 4. Transiciones y animaciones con CSS

!!! abstract "Sesión 2 · Animar y analizar"

    **Apartados:** 4. Transiciones y animaciones con CSS · 5. Herramientas gráficas · 6. Análisis del código generado

    **Al terminar la sesión serás capaz de:**

    - Distinguir una transición de una animación y escribir las dos.
    - Animar sin perjudicar el rendimiento ni a quien pide menos movimiento.
    - Crear contenido animado e interactivo con herramientas gráficas.
    - Leer el código que genera una herramienta y decidir qué conservar.
    - Limpiar y adaptar ese código a la guía de estilo de FestWeb.

    **Tiempo orientativo:** 1 h 30 min de lectura y práctica guiada.

En la UP04 creamos un banner animado con imágenes fijas: el movimiento estaba **dentro del archivo**. Ahora será el navegador el que mueva los elementos de la página a partir de unas pocas líneas de CSS. Pesa casi nada, se ve nítido en cualquier pantalla y puede responder a lo que hace la persona usuaria.

## 4.1. Transiciones: de un estado a otro

Sin transición, un cambio de estado es instantáneo. Con `transition`, el navegador calcula los pasos intermedios:

```css
.tarjeta-evento {
  transition: transform 0.2s ease-out;
}

.tarjeta-evento:hover,
.tarjeta-evento:focus-within {
  transform: translateY(-4px);
}
```

!!! salto-pagina-pdf ""

| Parte { .table-full-container .table-cl-secundario .table-bg-principal } | En el ejemplo { .table-cl-secundario .table-bg-principal } | Qué indica { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Propiedad** | `transform` | Qué se anima. Es mejor nombrarla que usar `all`. |
| **Duración** | `0.2s` | Cuánto tarda. |
| **Ritmo** | `ease-out` | Cómo se reparte la velocidad: empieza rápido y frena al final. |
| **Retardo** | No aparece: vale `0s` | Cuánto espera antes de empezar. |

La transición se escribe en el **estado normal**, no en `:hover`. Así se aplica tanto al entrar como al salir.

`:focus-within` se cumple cuando algún elemento de dentro tiene el foco: quien navega con teclado y llega al botón de la tarjeta ve el mismo efecto.

## 4.2. Transformaciones

`transform` mueve, gira o escala un elemento **sin afectar a los que lo rodean**:

| Función { .table-full-container .table-cl-secundario .table-bg-principal } | Efecto { .table-cl-secundario .table-bg-principal } |
|---|---|
| `translateY(-4px)` | Lo sube 4 píxeles. |
| `scale(1.05)` | Lo agranda un 5 %. |
| `rotate(45deg)` | Lo gira 45 grados. |

Se pueden combinar en una misma declaración: `transform: translateY(-4px) scale(1.02)`.

!!! salto-pagina-pdf ""

## 4.3. Animaciones con `@keyframes`

Una transición necesita un cambio de estado y solo tiene principio y final. Una **animación** puede empezar sola, repetirse y tener pasos intermedios:

![Comparación entre una transición, que pasa del estado normal al estado hover y vuelve, y una animación, que recorre los fotogramas clave 0 %, 50 % y 100 %](../assets/up05/transicion-animacion.svg){ .imagen-contenido }

Los pasos son **fotogramas clave**, como los de la UP04 (apartado 6.1). El navegador interpola entre uno y otro:

```css
@keyframes latido {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.3); }
  100% { transform: scale(1); }
}

.boton-favorito[aria-pressed="true"] .boton-favorito__icono {
  display: inline-block;
  animation: latido 0.4s ease-out;
}
```

Cuando se marca un evento como favorito, el corazón late una vez y la persona sabe que su acción ha funcionado.

!!! salto-pagina-pdf ""

| Propiedad { .table-full-container .table-cl-secundario .table-bg-principal } | Valores habituales { .table-cl-secundario .table-bg-principal } | Qué controla { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `animation-name` | `latido` | Qué `@keyframes` se usa. |
| `animation-duration` | `0.4s` | Lo que dura una repetición. |
| `animation-timing-function` | `ease-out`, `linear` | El ritmo. |
| `animation-delay` | `0.1s` | El retardo inicial. |
| `animation-iteration-count` | `1`, `3`, `infinite` | Las repeticiones. |
| `animation-fill-mode` | `none`, `both` | Si conserva el primer y el último fotograma fuera de la animación. |
| `animation-play-state` | `running`, `paused` | Si está en marcha o en pausa. |

`animation` es la forma abreviada: `animation: latido 0.4s ease-out 0.1s 1 both`. El primer tiempo es la duración y el segundo, el retardo.

!!! salto-pagina-pdf ""

## 4.4. Cuándo y cuánto

| Uso { .table-full-container .table-cl-secundario .table-bg-principal } | Ejemplo { .table-cl-secundario .table-bg-principal } | Duración { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Confirmar** una acción | El corazón que late. | 100–400 ms |
| **Mostrar** un cambio | Un panel que se despliega. | 200–300 ms |
| **Indicar** que se puede pulsar | La tarjeta que se eleva. | 100–200 ms |
| **Avisar** de que algo está en marcha | Un indicador de carga. | En bucle, mientras dura |

Una animación de interfaz que pasa de medio segundo hace esperar: la primera vez gusta y la décima molesta.

!!! tip "Coherencia en la guía de estilo"

    Como con los colores, define las duraciones una sola vez en `:root` y úsalas en todos los componentes:

    ```css
    :root {
      --duracion-rapida: 0.15s;
      --duracion-media: 0.3s;
      --ritmo: ease-out;
    }
    ```

!!! salto-pagina-pdf ""

## 4.5. Animar sin frenar la página

Para que un movimiento se vea fluido, el navegador tiene que dibujar unos 60 fotogramas por segundo. No todas las propiedades le cuestan lo mismo:

| Propiedades { .table-full-container .table-cl-secundario .table-bg-principal } | Coste { .table-cl-secundario .table-bg-principal } | Motivo { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| `transform`, `opacity` | Bajo | Suele encargarse la tarjeta gráfica. |
| `color`, `background-color`, `box-shadow` | Medio | Hay que volver a pintar el elemento. |
| `width`, `height`, `margin`, `top` | Alto | Hay que recalcular la posición de los demás elementos en cada fotograma. |

Para mover algo, usa `translate` en lugar de `margin` o `top`. Para agrandarlo, `scale` en lugar de `width`.

## 4.6. Respetar a la persona usuaria

Las pautas de la UP04 (apartado 6.5) valen también para CSS: sin destellos, con control si se repite y con alternativa. Además, toda animación debe atender a `prefers-reduced-motion`.

Una forma segura es escribir el movimiento **solo para quien no ha pedido reducirlo**:

```css
@media (prefers-reduced-motion: no-preference) {
  .boton-favorito[aria-pressed="true"] .boton-favorito__icono {
    animation: latido 0.4s ease-out;
  }
}
```

Reducir no significa quitar la información. El corazón deja de latir, pero sigue cambiando de vacío a relleno.

!!! example "Práctica guiada · Dar vida a la tarjeta"

    Trabaja sobre una página con tus tarjetas de evento, con Live Server abierto.

    1. Añade a `.tarjeta-evento` la transición del apartado 4.1. Compruébala con el ratón y con la tecla **Tabulador**.
    2. Mueve la línea `transition` a la regla `:hover`. ¿Qué cambia al salir de la tarjeta? Devuélvela a su sitio.
    3. Crea una animación `aparecer` que vaya de `opacity: 0` y `translateY(1rem)` a `opacity: 1` y `translateY(0)`. Aplícala a las tarjetas con una duración de `0.3s` y `both`.
    4. Haz que la segunda tarjeta empiece `0.1s` después y la tercera, `0.2s` después.
    5. En Chrome o Edge, abre el panel **Animaciones** (*Animations*) desde **Más herramientas**. Reprodúcelas al 10 % de velocidad y observa la curva de ritmo.
    6. Mete tus animaciones en `@media (prefers-reduced-motion: no-preference)` y comprueba que desaparecen al simular la preferencia (práctica del apartado 2).

!!! salto-pagina-pdf ""
