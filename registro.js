let contadorRegistros = 0;

function verificar() {
  let nombre = document.getElementById("nombre").value;
  let edad = parseInt(document.getElementById("edad").value);
  let ciudad = document.getElementById("ciudad").value;
  let caja = document.getElementById("resultado");

  if (nombre === "" || isNaN(edad) || ciudad === "") {
    caja.innerHTML = "⚠️ Por favor completa todos los campos.";
    return;
  }

  if (edad >= 18) {
    caja.innerHTML =
      "✅ ¡Bienvenido/a, " + nombre + " de " + ciudad + "! Eres mayor de edad.";
  } else {
    caja.innerHTML =
      "🔞 Hola, " + nombre + " de " + ciudad + ". Eres menor de edad.";
  }

  contadorRegistros++;
  document.getElementById("contador").innerHTML =
    "Registros realizados: " + contadorRegistros;
}

function limpiar() {
  document.getElementById("nombre").value = "";
  document.getElementById("edad").value = "";
  document.getElementById("ciudad").value = "";
  document.getElementById("resultado").innerHTML = "";
}
