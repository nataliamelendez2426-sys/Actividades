document.addEventListener("DOMContentLoaded", () => {
  const nombreGuardado = localStorage.getItem("usuarioNombre") || "Usuario";
  document.getElementById("usuarioNombre").textContent = nombreGuardado;

  const inputs = document.querySelectorAll(".codigo-inputs input");
  const boton = document.querySelector(".boton");
  const mensaje = document.getElementById("mensajeVerificacion");


  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      if (input.value.length === 1 && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });
  });

  boton.addEventListener("click", () => {
    let codigoIngresado = "";
    inputs.forEach(input => codigoIngresado += input.value);

    const codigoCorrecto = localStorage.getItem("codigoVerificacion");

    if (codigoIngresado === codigoCorrecto) {
      mensaje.textContent = "Código correcto. Bienvenido " + nombreGuardado + "!";
      mensaje.style.color = "green";

     
      setTimeout(() => {
        window.location.href = "perfil.html";
      }, 2000);

    } else {
      mensaje.textContent = " Código incorrecto. Intenta de nuevo.";
      mensaje.style.color = "red";

     
      inputs.forEach(input => input.value = "");
      inputs[0].focus();
    }
  });
});
