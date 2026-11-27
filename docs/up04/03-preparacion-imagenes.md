## 3. Preparación de imágenes

Las imágenes son uno de los recursos más utilizados en una web. Antes de incorporarlas debemos adaptar sus dimensiones, formato y peso a la función que desempeñarán.

### 3.1. Mapa de bits y gráficos vectoriales

Las imágenes de mapa de bits están formadas por píxeles. Al aumentar demasiado su tamaño pueden perder calidad.

Ejemplos:

- Fotografías.
- Capturas de pantalla.
- Ilustraciones rasterizadas.

Los gráficos vectoriales se construyen mediante líneas, formas y cálculos matemáticos. Pueden ampliarse sin perder nitidez.

Ejemplos:

- Logotipos.
- Iconos.
- Ilustraciones sencillas.

### 3.2. Formatos habituales

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Uso recomendado { .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **JPEG** | Fotografías | Buena compresión, sin transparencia. |
| **PNG** | Imágenes con transparencia | Buena calidad, pero suele ocupar más espacio. |
| **WebP** | Fotografías e imágenes web | Buen equilibrio entre calidad y peso. |
| **AVIF** | Imágenes web optimizadas | Alta compresión y buena calidad. |
| **SVG** | Logotipos e iconos | Vectorial y escalable. |
| **GIF** | Animaciones sencillas | Pocos colores y mayor tamaño que otros formatos actuales. |

### 3.3. Dimensiones y resolución

Las dimensiones indican la anchura y la altura de la imagen en píxeles.

No es necesario utilizar una imagen de 4000 píxeles para mostrarla en un espacio de 800 píxeles. En ese caso, conviene reducirla antes de publicarla.

La resolución debe ser suficiente para mostrar el recurso con claridad, pero no superior a la necesaria.

### 3.4. Transparencia

Algunos formatos permiten conservar zonas transparentes.

La transparencia resulta útil para:

- Logotipos.
- Iconos.
- Ilustraciones.
- Elementos que deben colocarse sobre diferentes fondos.

JPEG no admite transparencia. PNG, WebP, AVIF y SVG sí pueden conservarla.

### 3.5. Optimización

Para optimizar una imagen podemos:

1. Recortar las zonas innecesarias.
2. Ajustar sus dimensiones.
3. Elegir el formato adecuado.
4. Reducir la calidad cuando sea posible.
5. Comprimir el archivo.
6. Comprobar que mantiene una calidad suficiente.

### 3.6. Ejemplo en FestWeb

Una fotografía de un evento puede exportarse como `WebP` con unas dimensiones de `1200 × 675 px`.

El logotipo de FestWeb debería conservarse como `SVG` para poder utilizarlo en diferentes tamaños sin perder calidad.