---
title: Formularios accesibles
---

# 5. Formularios accesibles

En un formulario se compra, se reserva o se pide ayuda. Si falla, la persona no puede completar lo que vino a hacer. Usaremos como ejemplo la reserva de plaza en el taller de guitarra.

## 5.1. Cada campo, con su etiqueta

```html
<div class="campo">
  <label for="correo">Correo electrónico</label>
  <input id="correo" name="correo" type="email" autocomplete="email" required>
</div>
```

- **`for` e `id`** deben coincidir. Así, el lector de pantalla anuncia la etiqueta y, al pulsarla, el cursor va al campo.
- **`type`** muestra en el móvil el teclado adecuado y permite al navegador comprobar el dato.
- **`autocomplete`** rellena los datos personales que el navegador ya conoce (criterio 1.3.5). Valores habituales: `name`, `email`, `tel`, `postal-code`.

!!! warning "`placeholder` no es una etiqueta"

    Desaparece al escribir, suele tener poco contraste y quien se distrae ya no sabe qué le pedían. Sirve, como mucho, para un ejemplo.

## 5.2. Agrupar opciones

Un conjunto de opciones necesita una pregunta común. Para eso están `<fieldset>` y `<legend>`:

```html
<fieldset>
  <legend>¿Tienes guitarra propia?</legend>
  <label><input type="radio" name="guitarra" value="si"> Sí, la llevaré</label>
  <label><input type="radio" name="guitarra" value="no"> No, necesito una</label>
</fieldset>
```

Sin `<legend>`, se oiría solo «Sí, la llevaré», sin saber a qué se responde.

!!! salto-pagina-pdf ""

## 5.3. Instrucciones antes de escribir

Lo que hay que saber se dice **antes**, no cuando ya se ha fallado. `aria-describedby` une la ayuda con su campo:

```html
<label for="telefono">Teléfono (opcional)</label>
<input id="telefono" name="telefono" type="tel" autocomplete="tel"
       aria-describedby="ayuda-telefono">
<p id="ayuda-telefono" class="campo__ayuda">
  Solo lo usaremos si cambia la hora del taller.
</p>
```

Los campos obligatorios se indican con **texto**. Si se usa un asterisco, se explica al principio del formulario.

## 5.4. Errores que ayudan

Un buen mensaje dice **qué** ha pasado y **cómo** arreglarlo. No depende solo del color y está junto a su campo:

```html
<label for="correo">Correo electrónico</label>
<input id="correo" name="correo" type="email" autocomplete="email" required
       aria-invalid="true" aria-describedby="error-correo">
<p id="error-correo" class="campo__error">
  <span aria-hidden="true">⚠</span>
  Falta la arroba. Ejemplo: ana@correo.es
</p>
```

```css
.campo__error {
  padding-left: var(--espacio-sm);
  border-left: 4px solid var(--color-advertencia);
  color: var(--color-texto);
  font-weight: 600;
}
```

| En lugar de… { .table-full-container .table-cl-secundario .table-bg-principal } | Mejor { .table-cl-secundario .table-bg-principal } |
|---|---|
| Error 422 | No hemos podido guardar la reserva. Inténtalo otra vez. |
| Campo no válido | Escribe la fecha así: 14/07/2027 |
| El borde se vuelve rojo | El borde cambia **y** aparece un texto |

Si hay varios errores al enviar, lleva el **foco** al primer campo que falla y conserva lo que ya estaba escrito.

### Programar el mensaje

Con el atributo `novalidate` en el `<form>`, el navegador no muestra sus avisos y podemos escribir los nuestros:

```js
const formulario = document.querySelector("#reserva");
const correo = document.querySelector("#correo");
const error = document.querySelector("#error-correo");

formulario.addEventListener("submit", (evento) => {
  const valido = correo.validity.valid;

  correo.setAttribute("aria-invalid", String(!valido));
  error.hidden = valido;

  if (!valido) {
    evento.preventDefault();
    correo.focus();
  }
});
```

En el HTML, el mensaje empieza oculto con `hidden`. Al recibir el foco, el lector de pantalla lee la etiqueta, que no es válido y el texto del error.

## 5.5. Confirmar el resultado

Al terminar, la persona debe saber que todo ha ido bien. Si la página no cambia, el mensaje se escribe en un elemento con `role="status"`, que ya conocemos (UP05, apartado 8.5). Antes de un paso que no se puede deshacer, como un pago, se muestra un resumen para revisarlo.

!!! info "CAPTCHA y contraseñas"

    Pedir que se copien letras deformadas o que se recuerde un dato deja fuera a muchas personas (criterio 3.3.8). Permite **pegar** la contraseña y usar el gestor del navegador, y elige sistemas contra robots que no pidan resolver nada.

!!! example "Práctica guiada · Reservar una plaza"

    1. Crea `reserva.html` con el estilo de FestWeb y un formulario con **nombre**, **correo**, **teléfono (opcional)** y la pregunta de la guitarra.
    2. Pulsa cada etiqueta con el ratón. ¿Va el cursor a su campo?
    3. Rellénalo solo con el teclado. Para las opciones, usa las flechas.
    4. Añade la ayuda del teléfono y el error del correo, y comprueba en el panel **Accesibilidad** que aparecen como **descripción**.
    5. Envía el formulario con el correo vacío y con un correo sin arroba. ¿Dónde está el foco? ¿El mensaje sirve en los dos casos? Mejóralo si hace falta.

!!! salto-pagina-pdf ""
