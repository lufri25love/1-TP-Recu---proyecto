
let contenedor = document.getElementById("contenedor");
let tarjetas = document.querySelectorAll(".tarjeta");

let anterior = document.getElementById("anterior");
let siguiente = document.getElementById("siguiente");

let posicion = 0;
let tiempo;

function mostrarTarjetas() {

    if (tarjetas.length == 0) {
        return;
    }

    let visibles = 3;

    if (window.innerWidth <= 600) {
        visibles = 1;
    } else if (window.innerWidth <= 900) {
        visibles = 2;
    }

    let maximo = tarjetas.length - visibles;

    if (posicion > maximo) {
        posicion = 0;
    }

    let movimiento = tarjetas[posicion].offsetLeft - tarjetas[0].offsetLeft;

    contenedor.style.transform = "translateX(-" + movimiento + "px)";
}

function avanzar() {

    let visibles = 3;

    if (window.innerWidth <= 600) {
        visibles = 1;
    } else if (window.innerWidth <= 900) {
        visibles = 2;
    }

    posicion++;

    if (posicion > tarjetas.length - visibles) {
        posicion = 0;
    }

    mostrarTarjetas();
}

function retroceder() {

    let visibles = 3;

    if (window.innerWidth <= 600) {
        visibles = 1;
    } else if (window.innerWidth <= 900) {
        visibles = 2;
    }

    posicion--;

    if (posicion < 0) {
        posicion = tarjetas.length - visibles;
    }

    mostrarTarjetas();
}

function iniciar() {
    tiempo = setInterval(avanzar, 3000);
}

function reiniciar() {
    clearInterval(tiempo);
    iniciar();
}

siguiente.addEventListener("click", function() {
    avanzar();
    reiniciar();
});

anterior.addEventListener("click", function() {
    retroceder();
    reiniciar();
});

window.addEventListener("resize", mostrarTarjetas);

mostrarTarjetas();
iniciar();

