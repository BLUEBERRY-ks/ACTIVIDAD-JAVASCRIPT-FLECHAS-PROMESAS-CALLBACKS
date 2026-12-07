const formulario = document.querySelector("form");
const nombre = document.querySelector(".inputForm");
const errorNombre = document.querySelector("#errorNombre");

// Recuperar historial guardado en localStorage
let nombresGuardados = JSON.parse(localStorage.getItem("ej1_nombres")) || [];

const guardarNombres = () => {
  localStorage.setItem("ej1_nombres", JSON.stringify(nombresGuardados));
};

// Cargar el último nombre guardado en el input si existe
if (nombresGuardados.length > 0) {
  nombre.value = nombresGuardados[nombresGuardados.length - 1];
}

const validarNombre = () => {
  const nombreValue = nombre.value.trim();

  if (nombreValue === "") {
    errorNombre.textContent = "El nombre no puede estar vacío";
    return false;
  } else if (nombreValue.length < 2) {
    errorNombre.textContent = "El nombre debe tener al menos 2 caracteres";
    return false;
  } else {
    errorNombre.textContent = "";
    return true;
  }
};

nombre.addEventListener("input", validarNombre);

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (validarNombre()) {
    const limpio = nombre.value.trim();
    nombresGuardados.push(limpio);
    guardarNombres();
    alert(`Hola ${limpio}, gracias por tu mensaje, te responderemos a la brevedad (Guardado en LocalStorage)`);
  }
});