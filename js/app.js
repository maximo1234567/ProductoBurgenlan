// Array carrito (se carga desde localStorage si existe)
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Referencias al DOM
const botonesAgregar = document.querySelectorAll(".agregar-carrito");
const listaCarrito = document.getElementById("carrito-lista");
const totalCarrito = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");

// Función para mostrar el carrito
function mostrarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add(
      "list-group-item",
      "d-flex",
      "justify-content-between",
      "align-items-center"
    );
    li.innerHTML = `
      ${item.nombre} - $${item.precio}
      <button class="btn btn-sm btn-danger eliminar" data-index="${index}">X</button>
    `;
    listaCarrito.appendChild(li);
    total += item.precio;
  });

  totalCarrito.textContent = `Total: $${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));

  // Botones eliminar
  document.querySelectorAll(".eliminar").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = e.target.dataset.index;
      carrito.splice(i, 1);
      mostrarCarrito();
    });
  });
}

// Evento para cada botón "Agregar al carrito"
botonesAgregar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.nombre;
    const precio = parseInt(boton.dataset.precio);

    carrito.push({ nombre, precio });
    mostrarCarrito();
  });
});

// Vaciar carrito
btnVaciar.addEventListener("click", () => {
  carrito = [];
  mostrarCarrito();
});

// Inicializar
mostrarCarrito();
