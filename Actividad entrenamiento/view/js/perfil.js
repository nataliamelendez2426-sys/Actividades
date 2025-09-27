document.addEventListener("DOMContentLoaded", () => {
  const nombre = localStorage.getItem("usuarioNombre") || "Usuario";
  const saldo = localStorage.getItem("saldoInicial") || 0;

  document.getElementById("usuarioNombre").textContent = nombre;
  
  document.querySelector(".logout").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });
});
