const correo = document.querySelector("#correo");
const mensaje = document.querySelector("#mensaje");
const cantidad = document.querySelector("#cantidad");

// Cantidad de entradas: de 1 a 6
function cambiarCantidad(suma) {
  const nueva = Number(cantidad.textContent) + suma;
  if (nueva >= 1 && nueva <= 6) cantidad.textContent = nueva;
}

document.querySelector("#menos").addEventListener("click", () => cambiarCantidad(-1));
document.querySelector("#mas").addEventListener("click", () => cambiarCantidad(1));

// Envío de la reserva (no se envía ningún dato)
document.querySelector("#enviar").addEventListener("click", () => {
  if (correo.validity.valid) {
    mensaje.textContent = "Reserva recibida.";
  } else {
    mensaje.textContent = "Error 422";
  }
});
