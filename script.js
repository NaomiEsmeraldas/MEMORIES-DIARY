const buscador = document.getElementById("buscador");
const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".tarjeta");
const grupos = document.querySelectorAll(".grupo");
const resultado = document.getElementById("resultado");

let filtroActual = "todos";

function actualizarContenido() {
    const busqueda = buscador.value.toLowerCase().trim();
    let encontrados = 0;

    tarjetas.forEach(tarjeta => {
        const categoria = tarjeta.dataset.category;
        const texto = tarjeta.textContent.toLowerCase();
        const coincideCategoria = filtroActual === "todos" || categoria === filtroActual;
        const coincideBusqueda = texto.includes(busqueda);
        const mostrar = coincideCategoria && coincideBusqueda;

        tarjeta.style.display = mostrar ? "" : "none";

        if (mostrar) {
            encontrados++;
        }
    });

    grupos.forEach(grupo => {
        const tarjetasVisibles = grupo.querySelectorAll('.tarjeta:not([style*="display: none"])');
        grupo.style.display = tarjetasVisibles.length > 0 ? "" : "none";
    });

    resultado.style.display = encontrados === 0 ? "block" : "none";
}

buscador.addEventListener("input", actualizarContenido);

filtros.forEach(filtro => {
    filtro.addEventListener("click", () => {
        filtros.forEach(boton => boton.classList.remove("activo"));
        filtro.classList.add("activo");

        filtroActual = filtro.dataset.filter;
        actualizarContenido();
    });
});

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");
const cerrar = document.getElementById("cerrar");

document.querySelectorAll(".detalle").forEach(boton => {
    boton.addEventListener("click", () => {
        modalTitulo.textContent = boton.dataset.title;
        modalTexto.textContent = boton.dataset.description;
        modal.showModal();
    });
});

cerrar.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        modal.close();
    }
});
