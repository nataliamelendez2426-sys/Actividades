document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("userForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const saldo = document.getElementById("saldo").value;

    if (nombre) {
      localStorage.setItem("usuarioNombre", nombre);
      localStorage.setItem("usuarioSaldo", saldo);

   
      window.location.href = "codigo.html";
    } else {
      alert("Por favor escribe tu nombre");
    }
  });
});
