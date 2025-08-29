(function () {
  const modo = document.compatMode === "CSS1Compat" ? "Estándar" : "Quirks";
  alert("La página se ejecuta en modo: " + modo);
})();
function mostrarHoraConsola() {
  const ahora = new Date();
  console.log("Hora actual: " +
    ahora.getHours() + ":" +
    ahora.getMinutes() + ":" +
    ahora.getSeconds());
}
mostrarHoraConsola();
function pintarHora() {
  const ahora = new Date();
  document.getElementById("hora").textContent = ahora.toLocaleTimeString();
}
pintarHora();
setInterval(pintarHora, 1000);
setTimeout(() => location.reload(), 10000);
