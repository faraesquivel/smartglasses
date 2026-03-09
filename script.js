// Obtener los elementos del DOM
const modal = document.getElementById("miModal");
const btnComprar = document.getElementById("btn-comprar");
const spanCerrar = document.getElementsByClassName("close")[0];
const cartCount = document.getElementById("cart-count");

let contadorCarrito = 0;

// Cuando se hace clic en el botón de comprar
btnComprar.onclick = function() {
    modal.style.display = "block"; // Muestra el modal
    contadorCarrito++; // Suma 1 al carrito
    cartCount.innerText = contadorCarrito; // Actualiza el número arriba
}

// Cuando se hace clic en la "X" del modal
spanCerrar.onclick = function() {
    modal.style.display = "none";
}

// Cuando el usuario hace clic fuera del modal, se cierra
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}