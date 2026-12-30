// ============================================================
// Dental Alba — comportamiento de la página
// EDITA AQUÍ: número de WhatsApp del consultorio.
// Formato: código de país + número, sin espacios ni signo +.
// Este es un número de ejemplo; cámbialo por el real del cliente.
// ============================================================
const NUMERO_WHATSAPP = "5215500000000";

// ---------- Filtro de tratamientos ----------
const botonesFiltro = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".tarjeta");

botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    // Marca el botón elegido y desmarca los demás
    botonesFiltro.forEach(function (b) { b.classList.remove("activo"); });
    boton.classList.add("activo");

    const elegido = boton.dataset.filtro;
    tarjetas.forEach(function (tarjeta) {
      const seMuestra = elegido === "todos" || tarjeta.dataset.categoria === elegido;
      tarjeta.classList.toggle("oculta", !seMuestra);
    });
  });
});

// ---------- Formulario de cita: arma el mensaje ----------
const campoNombre = document.getElementById("campo-nombre");
const campoTratamiento = document.getElementById("campo-tratamiento");
const campoDia = document.getElementById("campo-dia");
const campoHora = document.getElementById("campo-hora");
const vistaMensaje = document.getElementById("vista-mensaje");
const botonWhatsapp = document.getElementById("boton-whatsapp");
const botonCopiar = document.getElementById("boton-copiar");
const avisoCopiado = document.getElementById("aviso-copiado");

function actualizarMensaje() {
  const nombre = campoNombre.value.trim() || "(tu nombre)";
  let mensaje = "Hola, soy " + nombre + ". Quiero agendar una cita de " +
    campoTratamiento.value.toLowerCase() + ".";
  if (campoDia.value) mensaje += " Día que prefiero: " + campoDia.value + ".";
  if (campoHora.value) mensaje += " Hora: " + campoHora.value + ".";
  mensaje += " ¿Me confirman disponibilidad? Gracias.";

  vistaMensaje.value = mensaje;
  botonWhatsapp.href = "https://wa.me/" + NUMERO_WHATSAPP +
    "?text=" + encodeURIComponent(mensaje);
}

// Cada cambio en el formulario actualiza el mensaje al momento
[campoNombre, campoTratamiento, campoDia, campoHora].forEach(function (campo) {
  campo.addEventListener("input", actualizarMensaje);
  campo.addEventListener("change", actualizarMensaje);
});
actualizarMensaje(); // mensaje inicial al abrir la página

// ---------- Botón de copiar ----------
botonCopiar.addEventListener("click", function () {
  navigator.clipboard.writeText(vistaMensaje.value).then(function () {
    avisoCopiado.hidden = false;
    setTimeout(function () { avisoCopiado.hidden = true; }, 2500);
  });
});
