const formulario = document.querySelector("#compra");
const campoFecha = document.querySelector("#fecha");
const campoAdultos = document.querySelector("#adultos");
const campoMenores = document.querySelector("#menores");
const campoCodigo = document.querySelector("#codigo");
const campoCorreo = document.querySelector("#correo");
const campoSeguro = document.querySelector("#seguro");
const botonVaciar = document.querySelector("#vaciar");
const botonComprar = document.querySelector("#comprar");
const estado = document.querySelector("#estado");

// Simula la compra en el servidor: tarda dos segundos y medio. No la cambies.
let compras = 0;

function enviarCompra() {
  compras = compras + 1;
  return new Promise((resolver) => setTimeout(resolver, 2500));
}

// Total, con 2,50 € de gastos de gestión
function calcularTotal() {
  let entradas = campoAdultos.value * 12 + campoMenores.value * 8;
  if (campoCodigo.value === "LUNA27") entradas = entradas * 0.9;

  let total = entradas + 2.5;
  if (campoSeguro.checked) total = total + 3.5;
  return total.toLocaleString("es-ES", { minimumFractionDigits: 2 }) + " €";
}

// Compra
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const fechaCorrecta = ["09/10/2027", "10/10/2027"].includes(campoFecha.value);

  if (!fechaCorrecta || !campoCorreo.validity.valid) {
    formulario.reset();
    estado.textContent = "Se ha producido un error.";
    return;
  }

  enviarCompra().then(() => {
    estado.textContent = `Compras realizadas: ${compras}. Total: ${calcularTotal()}, gastos de gestión incluidos.`;
  });
});

// Vaciar
botonVaciar.addEventListener("click", () => {
  formulario.reset();
  campoAdultos.value = 0;
});
