// Abre y cierra el menú en pantallas pequeñas
const botonMenu = document.querySelector(".menu__boton");

botonMenu.addEventListener("click", () => {
  document.querySelector(".menu").classList.toggle("menu--abierto");
});
