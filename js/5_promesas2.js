const form2 = document.getElementById("form2");
const inputProducto = document.getElementById("producto");
const inputCantidad = document.getElementById("cantidad");
const mensajeInventario = document.getElementById("mensajeInventario");
const listaProductos = document.getElementById("listaProductos");

// Cargar inventario desde localStorage o iniciar con los 2 productos por defecto
let inventario = JSON.parse(localStorage.getItem("ej5_inventario")) || [
  { producto: "Mouse", cantidad: 10 },
  { producto: "Monitor", cantidad: 4 }
];

const guardarInventario = () => {
  localStorage.setItem("ej5_inventario", JSON.stringify(inventario));
};

const renderizarInventario = () => {
  listaProductos.innerHTML = inventario
    .map((item) => `<li><strong>${item.producto}</strong> - Cantidad: ${item.cantidad}</li>`)
    .join("");
};

renderizarInventario();

const consultarOAgregarProducto = (nombreProducto, cantidad) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const nombreLimpio = nombreProducto.trim();
      const cantidadNum = Number(cantidad);

      if (!nombreLimpio) {
        reject("Debes escribir el nombre de un producto.");
        return;
      }

      if (!cantidadNum || cantidadNum <= 0) {
        reject("La cantidad debe ser mayor que 0.");
        return;
      }

      const existe = inventario.some(
        (item) => item.producto.toLowerCase() === nombreLimpio.toLowerCase()
      );

      if (existe) {
        reject(`El producto <strong>${nombreLimpio}</strong> ya existe en la lista.`);
      } else {
        inventario.push({ producto: nombreLimpio, cantidad: cantidadNum });
        guardarInventario();
        resolve(`Producto <strong>${nombreLimpio}</strong> (${cantidadNum}) agregado y guardado.`);
      }
    }, 1200);
  });
};

form2.addEventListener("submit", (event) => {
  event.preventDefault();
  mensajeInventario.innerHTML = "<span style='color: gray;'>Consultando inventario...</span>";

  consultarOAgregarProducto(inputProducto.value, inputCantidad.value)
    .then((respuesta) => {
      mensajeInventario.innerHTML = `<span style='color: green;'>${respuesta}</span>`;
      renderizarInventario();
      form2.reset();
    })
    .catch((error) => {
      mensajeInventario.innerHTML = `<span style='color: red;'>${error}</span>`;
    });
});