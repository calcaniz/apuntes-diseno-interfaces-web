---
title: Creación de animaciones
---

# 6. Creación de animaciones

Una animación está formada por una sucesión de imágenes o fotogramas que se muestran rápidamente para crear sensación de movimiento.

Puede utilizarse para:

- Explicar un proceso.
- Mostrar una interacción.
- Destacar un elemento.
- Crear una transición visual.
- Presentar una pequeña ilustración animada.

## 6.1. Fotogramas y velocidad

Cada imagen de la secuencia se denomina **fotograma**.

La velocidad de reproducción indica cuántos fotogramas se muestran por segundo. Una velocidad mayor produce un movimiento más fluido, pero necesita más fotogramas y aumenta el tamaño del archivo.

Para una animación sencilla también es importante controlar:

- El número de fotogramas.
- La duración de cada fotograma.
- El tamaño de cada imagen.
- La repetición de la animación.
- La cantidad de colores.

## 6.2. Formatos de animación

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } | Uso recomendado { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **GIF** | Compatible, pero limitado a 256 colores y pesado. | Animaciones muy sencillas. |
| **APNG** | Admite transparencia y más colores que GIF. | Ilustraciones con transparencia. |
| **WebP animado** | Buen equilibrio entre calidad y peso. | Animaciones optimizadas para la web. |
| **Vídeo** | Permite mayor duración y calidad. | Animaciones complejas o extensas. |

## 6.3. Optimización

Para reducir el peso de una animación podemos:

- Eliminar fotogramas innecesarios.
- Reducir sus dimensiones.
- Reducir los fotogramas por segundo.
- Reducir la cantidad de colores.
- Limitar el número de repeticiones.
- Utilizar WebP o vídeo en lugar de GIF cuando sea posible.

## 6.4. Ejemplo en FestWeb

Un banner animado que muestre en bucle tres fotografías del festival puede crearse a partir de imágenes fijas y exportarse como `WebP animado`.

En cambio, un vídeo promocional de un festival debe exportarse como vídeo, porque tendrá más duración, calidad y sonido.

Las animaciones de la propia interfaz, como confirmar que se ha guardado un evento, no se hacen con imágenes animadas, sino con CSS. Las veremos en la UP05.
