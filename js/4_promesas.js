const form1 = document.getElementById("form1");
const inputNombre = document.getElementById("nombre");
const errorNombre = document.getElementById("errorNombre");

// Cargar nombres válidos desde localStorage
let nombresValidos = JSON.parse(localStorage.getItem("ej4_nombresValidados")) || [];

if (nombresValidos.length > 0) {
  const ultimo = nombresValidos[nombresValidos.length - 1];
  errorNombre.textContent = `[Último válido guardado]: ${ultimo}`;
  errorNombre.style.color = "green";
}

const validarNombre = (nombre) => {
  return new Promise((cumplir, rechazar) => {
    setTimeout(() => {
      const limpio = nombre.trim();

      if (limpio.length < 3) {
        rechazar("El nombre debe tener al menos 3 caracteres.");
      } else if (/\d/.test(limpio)) {
        rechazar("El nombre no puede contener números.");
      } else {
        cumplir(`¡Hola, ${limpio}! Nombre válido.`);
      }
    }, 1500);
  });
};

form1.addEventListener("submit", (event) => {
  event.preventDefault();
  errorNombre.textContent = "Validando nombre...";
  errorNombre.style.color = "gray";

  validarNombre(inputNombre.value)
    .then((mensajeExito) => {
      errorNombre.textContent = mensajeExito;
      errorNombre.style.color = "green";

      // Guardar en localStorage
      nombresValidos.push(inputNombre.value.trim());
      localStorage.setItem("ej4_nombresValidados", JSON.stringify(nombresValidos));
    })
    .catch((mensajeError) => {
      errorNombre.textContent = mensajeError;
      errorNombre.style.color = "red";
    });
});