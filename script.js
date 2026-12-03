const btnBarberos = document.getElementById("btnBarberos");
const listaBarberos = document.getElementById("listaBarberos");
const flecha = btnBarberos.querySelector(".flecha");

btnBarberos.addEventListener("click", () => {
    listaBarberos.classList.toggle("abierta");

    if (listaBarberos.classList.contains("abierta")) {
        flecha.textContent = "▴";
    } else {
        flecha.textContent = "▾";
    }
});

const botonesDesc = document.querySelectorAll(".btn-desc");

botonesDesc.forEach((boton) => {
    boton.addEventListener("click", () => {
        const detalle = boton.nextElementSibling;
        detalle.classList.toggle("visible");
    });
});