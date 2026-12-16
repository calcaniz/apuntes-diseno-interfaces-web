// Filtra el programa por categoría
const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".tarjeta");

function filtrar(categoria) {
  tarjetas.forEach((tarjeta) => {
    tarjeta.hidden = tarjeta.dataset.categoria !== categoria;
  });
}

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => filtrar(filtro.dataset.categoria));
});
