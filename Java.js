const formulario = document.querySelector("#contacto");
if (formulario) iniciarContactos(formulario);

function iniciarContactos(formulario) {
  const buscar = (selector) => document.querySelector(selector);
  const { nombre, telefono } = formulario.elements;
  const estado = buscar("#estado");
  const dialogo = buscar("dialog");
  const borrador = buscar("#borrador");
  const enlaceSMS = buscar("#sms");
  const parametros = new URLSearchParams(location.search);
  const lugar = (parametros.get("lugar") || "").trim().slice(0, 80);
  let abrirAlGuardar = parametros.get("aviso") === "1";
  let contacto = null;
  const mensajes = {
    llamada: "¿Puedes llamarme cuando veas este mensaje?",
    camino: "Voy de camino al punto de encuentro.",
    llegada: "Ya llegué al punto de encuentro.",
  };

  function numeroValido(valor) {
    return /^\+?[\d ().-]+$/.test(valor) && /^\d{7,15}$/.test(valor.replace(/\D/g, ""));
  }
  try {
    const guardado = JSON.parse(localStorage.getItem("ss-contacto"));
    if (
      typeof guardado?.nombre === "string" &&
      typeof guardado.telefono === "string" &&
      numeroValido(guardado.telefono)
    )
      contacto = guardado;
  } catch {}

  function actualizarFormulario() {
    nombre.value = contacto?.nombre || "";
    telefono.value = contacto?.telefono || "";
    buscar("#quitar").disabled = !contacto;
  }
  function guardar(mensaje) {
    try {
      if (contacto) localStorage.setItem("ss-contacto", JSON.stringify(contacto));
      else localStorage.removeItem("ss-contacto");
      estado.textContent = mensaje;
    } catch {
      estado.textContent =
        mensaje +
        " El almacenamiento de este navegador está bloqueado. El cambio solo dura esta visita.";
    }
    actualizarFormulario();
  }
  function actualizarEnlace() {
    const texto = borrador.value.trim();
    buscar("#copiar").disabled = !texto;
    if (texto && contacto) {
      enlaceSMS.href =
        "sms:" + contacto.telefono.replace(/[^\d+]/g, "") + "?body=" + encodeURIComponent(texto);
      enlaceSMS.removeAttribute("aria-disabled");
    } else {
      enlaceSMS.removeAttribute("href");
      enlaceSMS.setAttribute("aria-disabled", "true");
    }
  }
  function revisar() {
    if (!contacto) {
      abrirAlGuardar = true;
      estado.textContent = "Guarda un contacto para revisar tu aviso.";
      nombre.focus();
      return;
    }
    abrirAlGuardar = false;
    buscar("#destino").textContent = "Para " + contacto.nombre + " · " + contacto.telefono;
    const incluir = lugar && buscar("#incluir-lugar").checked;
    borrador.value =
      mensajes[buscar("#motivo").value] + (incluir ? " Punto de encuentro: " + lugar + "." : "");
    buscar("#estado-copia").textContent = "";
    actualizarEnlace();
    dialogo.showModal();
    borrador.focus();
  }

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const persona = nombre.value.trim();
    const numero = telefono.value.trim();
    if (!persona || !numeroValido(numero)) {
      estado.textContent = "Revisa el nombre y escribe un teléfono de 7 a 15 dígitos.";
      (persona ? telefono : nombre).focus();
      return;
    }
    contacto = { nombre: persona, telefono: numero };
    guardar("Contacto guardado.");
    if (abrirAlGuardar) revisar();
  });
  buscar("#quitar").addEventListener("click", () => {
    contacto = null;
    guardar("Contacto eliminado.");
    nombre.focus();
  });
  buscar("#preparar").addEventListener("click", revisar);
  buscar("#cancelar").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("close", () => buscar("#preparar").focus());
  borrador.addEventListener("input", actualizarEnlace);
  buscar("#copiar").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(borrador.value.trim());
      buscar("#estado-copia").textContent = "Texto copiado.";
    } catch {
      borrador.focus();
      borrador.select();
      buscar("#estado-copia").textContent =
        "Texto seleccionado. Usa la opción Copiar de tu dispositivo.";
    }
  });
  if (lugar) {
    buscar("#opcion-lugar").hidden = false;
    buscar("#lugar-elegido").textContent = lugar;
    buscar("#ayuda-lugar").hidden = true;
  }
  actualizarFormulario();
  if (abrirAlGuardar) {
    if (contacto) revisar();
    else estado.textContent = "Guarda un contacto para revisar el aviso que abriste desde el mapa.";
  }
}
