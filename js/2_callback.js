const formCallback = document.getElementById("formCallback");
const inputPrecio = document.getElementById("precio");
const inputDescuento = document.getElementById("descuento");
const resultadoCallback = document.getElementById("resultadoCallback");

// Cargar historial desde localStorage
let historialDescuentos = JSON.parse(localStorage.getItem("ej2_descuentos")) || [];

const mostrarUltimoDescuento = () => {
  if (historialDescuentos.length > 0) {
    const ultimo = historialDescuentos[historialDescuentos.length - 1];
    resultadoCallback.innerHTML = `
      <p style='color: green;'>
        [Último guardado] Precio: $${ultimo.precioOriginal} | Descuento: ${ultimo.descuento}% |
        <strong>Total: $${ultimo.total}</strong>
      </p>
    `;
  }
};

mostrarUltimoDescuento();

function calcularTotalConDescuento(precio, descuento, callback) {
  setTimeout(() => {
    const precioNum = Number(precio);
    const descuentoNum = Number(descuento);

    if (!precioNum || precioNum <= 0) {
      callback("El precio debe ser mayor que 0.", null);
      return;
    }

    if (descuentoNum < 0 || descuentoNum > 100) {
      callback("El descuento debe estar entre 0 y 100%.", null);
      return;
    }

    const ahorro = (precioNum * descuentoNum) / 100;
    const total = precioNum - ahorro;

    callback(null, { precioOriginal: precioNum, descuento: descuentoNum, total });
  }, 1000);
}

formCallback.addEventListener("submit", (event) => {
  event.preventDefault();
  resultadoCallback.innerHTML = "<p style='color: gray;'>Calculando...</p>";

  calcularTotalConDescuento(
    inputPrecio.value,
    inputDescuento.value,
    (error, datos) => {
      if (error) {
        resultadoCallback.innerHTML = `<p style='color: red;'>${error}</p>`;
        return;
      }

      // Guardar en localStorage
      historialDescuentos.push(datos);
      localStorage.setItem("ej2_descuentos", JSON.stringify(historialDescuentos));

      resultadoCallback.innerHTML = `
        <p style='color: green;'>
          Precio: $${datos.precioOriginal} | Descuento: ${datos.descuento}% |
          <strong>Total: $${datos.total}</strong>
        </p>
      `;
    }
  );
});