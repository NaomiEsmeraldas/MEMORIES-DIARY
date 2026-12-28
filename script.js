const buscador = document.getElementById("buscador");

const filtros = document.querySelectorAll(".filtro");

const tarjetas = document.querySelectorAll(".tarjeta");

const grupos = document.querySelectorAll(".grupo");

const resultado = document.getElementById("resultado");


let categoriaActual = "todos";


function actualizarCatalogo() {

    const texto = buscador.value
        .toLowerCase()
        .trim();

    let cantidad = 0;

    tarjetas.forEach(tarjeta => {

        const categoria = tarjeta.dataset.category;

        const contenido = tarjeta.textContent.toLowerCase();

        const coincideCategoria =
            categoriaActual === "todos" ||
            categoria === categoriaActual;

        const coincideTexto = contenido.includes(texto);

        const mostrar = coincideCategoria && coincideTexto;

        tarjeta.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            cantidad++;
        }

    });

    grupos.forEach(grupo => {

        const visibles = grupo.querySelectorAll(
            ".tarjeta:not(.oculto)"
        );

        grupo.classList.toggle(
            "oculto",
            visibles.length === 0
        );

    });

    if (cantidad === 0) {

        resultado.textContent =
            "No se encontraron resultados. Intenta otra búsqueda.";

    } else {

        resultado.textContent =
            `Se encontraron ${cantidad} contenidos.`;

    }

}

buscador.addEventListener("input", actualizarCatalogo);

filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

        filtros.forEach(boton => {
            boton.classList.remove("activo");
        });

        filtro.classList.add("activo");

        categoriaActual = filtro.dataset.filter;

        actualizarCatalogo();

    });

});

const modal = document.getElementById("modal");

const modalTitulo = document.getElementById("modal-titulo");

const modalTexto = document.getElementById("modal-texto");

const cerrar = document.getElementById("cerrar");

const botonesDetalle = document.querySelectorAll(".detalle");

botonesDetalle.forEach(boton => {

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

actualizarCatalogo();
