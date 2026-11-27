## 5. Preparación de archivos de vídeo

El vídeo combina imágenes en movimiento y audio. Su preparación requiere controlar la resolución, la duración, la relación de aspecto y el peso del archivo.

### 5.1. Características básicas

- **Resolución:** número de píxeles de anchura y altura.
- **Relación de aspecto:** proporción entre anchura y altura.
- **Fotogramas por segundo (FPS):** cantidad de imágenes mostradas cada segundo.
- **Duración:** influye directamente en el tamaño final.
- **Códec:** método utilizado para comprimir y descomprimir el vídeo.
- **Contenedor:** archivo que reúne el vídeo, el audio, los subtítulos y otros datos.

### 5.2. Contenedor y códec

El contenedor y el códec son conceptos diferentes.

Por ejemplo, un archivo `MP4` es un contenedor. En su interior puede utilizar un códec de vídeo como `H.264` y un códec de audio como `AAC`.

### 5.3. Formatos habituales

| Formato { .table-full-container .table-cl-secundario .table-bg-principal } | Características { .table-cl-secundario .table-bg-principal } | Uso habitual { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **MP4** | Muy compatible y basado habitualmente en H.264. | Vídeos generales y dispositivos móviles. |
| **WebM** | Formato abierto optimizado para la web. | Vídeos web y streaming. |
| **MOV** | Habitual en procesos de edición. | Archivo original o edición. |
| **AVI** | Formato antiguo con archivos generalmente pesados. | Compatibilidad con sistemas antiguos. |

Para FestWeb, `MP4` y `WebM` suelen ser las opciones más adecuadas.

### 5.4. Optimización

Para reducir el peso de un vídeo podemos:

1. Recortar las partes innecesarias.
2. Reducir la resolución.
3. Ajustar los FPS.
4. Utilizar un códec moderno.
5. Comprimir el audio.
6. Eliminar pistas o datos que no sean necesarios.

No siempre es conveniente exportar un vídeo en resolución 4K. Si se mostrará en una tarjeta pequeña, una resolución menor será suficiente.

### 5.5. Ejemplo en FestWeb

Un vídeo promocional de un evento puede exportarse en:

- Contenedor: `MP4`.
- Códec de vídeo: `H.264`.
- Códec de audio: `AAC`.
- Resolución: `1920 × 1080 px`.
- Frecuencia: `25 o 30 FPS`.

La configuración final dependerá del tamaño del vídeo y del espacio donde se mostrará.