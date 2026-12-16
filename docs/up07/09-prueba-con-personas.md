---
title: La prueba con personas
---

# 8. La prueba con personas

Consiste en pedir a alguien que haga algo con tu web mientras tú **observas y callas**. No necesita laboratorio: basta una mesa, la web y media hora.

## 8.1. ¿Con cuántas personas?

Nielsen y Landauer calcularon que cada persona descubre, de media, alrededor del **31 %** de los problemas. Con esa cifra, la curva sube deprisa y se aplana:

![Gráfica: con una persona se descubre el 31 % de los problemas; con tres, el 67 %; con cinco, el 84 %; con diez, el 98 %](../assets/up07/curva-personas.svg){ .imagen-contenido }

De ahí la recomendación más conocida: **cinco personas por prueba**. Mejor tres pruebas con cinco personas, corrigiendo entre una y otra, que una sola con quince.

Dos matices: si hay públicos muy distintos, se prueban unas cuantas personas **de cada uno**, y cinco sirven para **encontrar** problemas, no para calcular porcentajes fiables.

!!! salto-pagina-pdf ""

## 8.2. Escribir las tareas

Una tarea cuenta una **situación**, sin decir cómo se resuelve:

| Mal { .table-full-container .table-cl-secundario .table-bg-principal } | Bien { .table-cl-secundario .table-bg-principal } | Por qué { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| Pulsa en «Programa» y busca el teatro. | Quieres ver algo de teatro con tu hermano pequeño. ¿A qué hora puedes ir? | No da pistas ni usa las palabras del menú. |
| Explora la web y dime qué te parece. | Tienes 30 € para dos personas. Averigua a qué podéis ir. | Tiene un final que se puede comprobar. |
| ¿Te gusta el botón de comprar? | Compra dos entradas para el sábado. | Observa lo que hace, no lo que opina. |

Para cada tarea se escribe antes **cuándo se considera conseguida** y **cuánto** debería costar. Con tres o cuatro tareas hay suficiente.

## 8.3. El guion

1. **Bienvenida.** «Gracias por ayudarme. **Estoy probando la web, no a ti.** No hay respuestas incorrectas y puedes parar cuando quieras».
2. **Consentimiento.** Qué se va a anotar, para qué y cuándo se borrará.
3. **Pensar en voz alta.** «Ve diciendo lo que miras, lo que esperas y lo que te sorprende».
4. **Las tareas,** de una en una y por escrito.
5. **Cuestionario** y dos preguntas abiertas: qué ha sido lo más difícil y qué cambiaría.

!!! salto-pagina-pdf ""

### Lo que no se hace

| Si la persona… { .table-full-container .table-cl-secundario .table-bg-principal } | No digas { .table-cl-secundario .table-bg-principal } | Di { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| se queda parada | «Está arriba a la derecha». | «¿Qué estás buscando?» |
| pregunta «¿es aquí?» | «Sí, muy bien». | «¿Qué harías si yo no estuviera?» |
| se equivoca | «Noooo». | Nada. Anótalo. |
| critica tu diseño | «Es que lo hice así porque…» | «Cuéntame más». |

!!! warning "Personas reales, datos reales"

    Pide permiso, no grabes la cara ni la voz si no es imprescindible y usa **P1, P2, P3** en lugar de nombres. Si participa alguien menor de 14 años, el consentimiento lo dan quienes tienen su patria potestad o tutela. Con los compañeros de clase también.

!!! salto-pagina-pdf ""

## 8.4. Qué se mide

| Medida { .table-full-container .table-cl-secundario .table-bg-principal } | Cómo { .table-cl-secundario .table-bg-principal } | Parte de la usabilidad { .table-cl-secundario .table-bg-principal } |
|---|---|---|
| **Éxito** | Lo consigue / con ayuda o dudas / no lo consigue. | Eficacia |
| **Tiempo** | Desde que termina de leer la tarea. | Eficiencia |
| **Clics o pasos** | Comparados con el camino más corto. | Eficiencia |
| **Errores** | Entra donde no es, escribe mal un dato. | Eficacia |
| **Frases** | Literales: «Ah, ¿esto se pulsaba?». | Satisfacción |

Lo más valioso suelen ser los **momentos de duda**: tres segundos parado son un problema aunque acabe consiguiéndolo.

!!! salto-pagina-pdf ""

### El cuestionario SUS

El **SUS** (*System Usability Scale*, John Brooke) tiene diez frases que se puntúan del 1, nada de acuerdo, al 5, muy de acuerdo. Las impares son positivas y las pares, negativas:

| Impares { .table-full-container .table-cl-secundario .table-bg-principal } | Pares { .table-cl-secundario .table-bg-principal } |
|---|---|
| 1. Me gustaría usar esta web con frecuencia. | 2. Me ha parecido más complicada de lo necesario. |
| 3. Me ha parecido fácil de usar. | 4. Necesitaría ayuda de alguien para usarla. |
| 5. Sus partes están bien integradas. | 6. He visto demasiadas incoherencias. |
| 7. La mayoría aprendería a usarla muy rápido. | 8. Me ha resultado incómoda de usar. |
| 9. Me he sentido con seguridad al usarla. | 10. He tenido que aprender muchas cosas antes. |

**Cálculo:** en las impares, la puntuación **menos 1**; en las pares, **5 menos** la puntuación. Se suma todo y se multiplica por **2,5**.

```js
function calcularSus(respuestas) {
  const suma = respuestas.reduce((total, valor, i) => {
    const esImpar = i % 2 === 0;   // la posición 0 es la frase 1
    return total + (esImpar ? valor - 1 : 5 - valor);
  }, 0);

  return suma * 2.5;
}

calcularSus([4, 2, 5, 1, 4, 2, 5, 2, 4, 1]);   // 85
```

El resultado va de 0 a 100, pero **no es un porcentaje**. La media de muchos estudios está en **68**: por encima, la web se percibe mejor que la media; por debajo, hay trabajo. El SUS dice **si** hay un problema, no **cuál**.

!!! salto-pagina-pdf ""

## 8.5. De las notas a las mejoras

1. **Reúne** las observaciones de todas las personas.
2. **Agrupa** las que tienen la misma causa.
3. **Cuenta** a cuántas personas les ha pasado y ponle gravedad, de 0 a 4 (apartado 3.3).
4. **Decide** un cambio para las más graves.
5. **Vuelve a probar,** con personas distintas: las de antes ya conocen la web.

| Problema { .table-full-container .table-cl-secundario .table-bg-principal } | Personas { .table-cl-secundario .table-bg-principal } | Gravedad { .table-cl-secundario .table-bg-principal } | Cambio { .table-cl-secundario .table-bg-principal } |
|---|:---:|:---:|---|
| Pulsan en la foto de la tarjeta y no pasa nada. | 4 de 5 | 3 | El enlace ocupa toda la tarjeta. |
| No ven que el filtro está activo. | 3 de 5 | 3 | Filtro relleno y número de eventos. |
| Creen que «Faro» es un grupo de música. | 2 de 5 | 2 | «Escenario Faro». |

Separa siempre lo que **has visto** («pulsó tres veces la foto») de lo que **interpretas** («pensaba que era un enlace»).

!!! example "Práctica guiada · Una persona, tres tareas"

    1. Escribe **tres tareas** para tu FestWeb con sus condiciones de éxito.
    2. Prueba el guion contigo: ¿alguna tarea da pistas?
    3. Busca a una persona que no conozca tu web. Explícale en qué consiste y pídele permiso.
    4. Haz la prueba. Anota el éxito, el tiempo, los clics y al menos **dos frases literales**.
    5. Pásale el cuestionario SUS y calcula el resultado.
    6. ¿Qué te ha sorprendido? Escribe un problema con sus datos y un cambio.

!!! salto-pagina-pdf ""
