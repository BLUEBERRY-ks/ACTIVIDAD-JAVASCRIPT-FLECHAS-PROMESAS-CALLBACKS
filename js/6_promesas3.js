const selectCiudad = document.getElementById("ciudad");
const btnConfirmar = document.getElementById("btnConfirmar");
const estadoPedido = document.getElementById("estadoPedido");

// Cargar historial de envíos desde localStorage
let enviosGuardados = JSON.parse(localStorage.getItem("ej6_envios")) || [];

if (enviosGuardados.length > 0) {
  const ultimo = enviosGuardados[enviosGuardados.length - 1];
  selectCiudad.value = ultimo.ciudad;
  estadoPedido.textContent = `[Último envío guardado] ${ultimo.mensaje}`;
  estadoPedido.style.color = "green";
}

const calcularEnvio = (ciudad) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!ciudad) {
        reject("Selecciona una ciudad para calcular el envío.");
        return;
      }

      const tarifas = {
        medellin: 8000,
        bogota: 14000,
        cali: 15000
      };

      const costo = tarifas[ciudad];

      if (!costo) {
        reject("Por ahora no tenemos cobertura en esa ciudad.");
      } else {
        resolve(`Envío confirmado a ${ciudad.toUpperCase()}: $${costo}`);
      }
    }, 1000);
  });
};

btnConfirmar.addEventListener("click", () => {
  estadoPedido.textContent = "Calculando tarifa...";
  estadoPedido.style.color = "gray";

  const ciudadActual = selectCiudad.value;

  calcularEnvio(ciudadActual)
    .then((mensaje) => {
      estadoPedido.textContent = mensaje;
      estadoPedido.style.color = "green";

      // Guardar envío confirmado en localStorage
      enviosGuardados.push({ ciudad: ciudadActual, mensaje });
      localStorage.setItem("ej6_envios", JSON.stringify(enviosGuardados));
    })
    .catch((error) => {
      estadoPedido.textContent = error;
      estadoPedido.style.color = "red";
    });
});