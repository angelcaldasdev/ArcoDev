// ==================================
// CONFIGURACIÓN (EDITA ESTOS DOS DATOS)
// ==================================

// Número de WhatsApp con código de país y sin "+" ni espacios.
// Ejemplo para Perú: "51987654321"
// Mientras tenga "X", los botones de WhatsApp se ocultan y solo se usa el correo.
const NUMERO_WHATSAPP = "51943147131";

// Correo que recibirá las solicitudes
const CORREO_CONTACTO = "acaldaso05@gmail.com";

// Mensaje que se envía al pulsar los botones de WhatsApp sin usar el formulario
const MENSAJE_WHATSAPP_PREDETERMINADO = "Hola, me gustaría solicitar un presupuesto para mi negocio.";

// ==================================
// MENÚ DE NAVEGACIÓN (móvil)
// ==================================

const menuBoton = document.getElementById("menuBoton");
const menu = document.getElementById("menu");
const enlacesMenu = document.querySelectorAll(".menu a:not(.boton)");

if (menuBoton && menu) {
    menuBoton.addEventListener("click", function () {
        const menuAbierto = menu.classList.toggle("abierto");
        menuBoton.setAttribute("aria-expanded", menuAbierto);
    });

    // Se cierra al elegir una opción
    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            menu.classList.remove("abierto");
            menuBoton.setAttribute("aria-expanded", "false");
        });
    });
}

// ==================================
// AÑO AUTOMÁTICO DEL FOOTER
// ==================================

const anioActual = document.getElementById("anioActual");
if (anioActual) {
    anioActual.textContent = new Date().getFullYear();
}

// ==================================
// BARRA DE PROGRESO Y NAVEGACIÓN COMPACTA
// ==================================

const barraProgreso = document.getElementById("barraProgreso");
const navegacion = document.getElementById("navegacion");

function actualizarScroll() {
    const posicionActual = window.scrollY;
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const porcentajeLeido = alturaTotal > 0 ? (posicionActual / alturaTotal) * 100 : 0;

    if (barraProgreso) {
        barraProgreso.style.width = porcentajeLeido + "%";
    }
    if (navegacion) {
        navegacion.classList.toggle("compacta", posicionActual > 40);
    }
}

window.addEventListener("scroll", actualizarScroll, { passive: true });
actualizarScroll();

// ==================================
// APARICIÓN DE ELEMENTOS AL HACER SCROLL
// ==================================

const elementosAnimados = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observadorAparicion = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observadorAparicion.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementosAnimados.forEach(function (elemento) {
        observadorAparicion.observe(elemento);
    });
} else {
    elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("visible");
    });
}

// ==================================
// RESALTAR EL ENLACE DE LA SECCIÓN ACTUAL
// ==================================

const seccionesConId = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const observadorSecciones = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                const idSeccion = entrada.target.getAttribute("id");
                enlacesMenu.forEach(function (enlace) {
                    enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + idSeccion);
                });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    seccionesConId.forEach(function (seccion) {
        observadorSecciones.observe(seccion);
    });
}

// ==================================
// WHATSAPP
// ==================================

const whatsappConfigurado = /^\d{10,15}$/.test(NUMERO_WHATSAPP);

function crearEnlaceWhatsapp(texto) {
    return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texto);
}

const botonEnviarWhatsapp = document.getElementById("botonEnviarWhatsapp");
const botonEnviarCorreo = document.getElementById("botonEnviarCorreo");

if (whatsappConfigurado) {
    // Los enlaces de WhatsApp apuntan al número configurado
    document.querySelectorAll("a[data-whatsapp], a[data-enlace-whatsapp]").forEach(function (enlace) {
        enlace.href = crearEnlaceWhatsapp(MENSAJE_WHATSAPP_PREDETERMINADO);
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
    });
} else {
    // Sin número configurado: se oculta todo lo de WhatsApp y el correo pasa a ser la opción principal
    document.querySelectorAll("[data-whatsapp]").forEach(function (elemento) {
        elemento.classList.add("sin-whatsapp");
    });
    if (botonEnviarCorreo) {
        botonEnviarCorreo.classList.remove("boton-contorno");
        botonEnviarCorreo.classList.add("boton-principal");
    }
    console.warn("ArcoDev: configura NUMERO_WHATSAPP en funciones.js para activar los botones de WhatsApp.");
}

// ==================================
// FORMULARIO DE SOLICITUD
// ==================================

const formulario = document.getElementById("formularioContacto");
const mensajeError = document.getElementById("formularioError");

function leerDatosFormulario() {
    return {
        nombre: document.getElementById("campoNombre").value.trim(),
        negocio: document.getElementById("campoNegocio").value.trim(),
        sector: document.getElementById("campoSector").value.trim(),
        telefono: document.getElementById("campoTelefono").value.trim(),
        correo: document.getElementById("campoCorreo").value.trim(),
        mensaje: document.getElementById("campoMensaje").value.trim()
    };
}

function mostrarError(texto) {
    mensajeError.textContent = texto;
    mensajeError.hidden = false;
}

// Devuelve true si los datos obligatorios están completos y bien escritos
function validarFormulario(datos) {
    const campoNombre = document.getElementById("campoNombre");
    const campoMensaje = document.getElementById("campoMensaje");
    const campoCorreo = document.getElementById("campoCorreo");

    campoNombre.classList.remove("invalido");
    campoMensaje.classList.remove("invalido");
    campoCorreo.classList.remove("invalido");
    mensajeError.hidden = true;

    if (!datos.nombre) {
        campoNombre.classList.add("invalido");
        mostrarError("Escribe tu nombre para poder responderte.");
        campoNombre.focus();
        return false;
    }

    if (datos.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
        campoCorreo.classList.add("invalido");
        mostrarError("Revisa tu correo: no parece estar bien escrito.");
        campoCorreo.focus();
        return false;
    }

    if (!datos.mensaje) {
        campoMensaje.classList.add("invalido");
        mostrarError("Cuéntame brevemente qué necesitas.");
        campoMensaje.focus();
        return false;
    }

    return true;
}

// Arma el texto de la solicitud con los campos que se llenaron
function construirTextoSolicitud(datos) {
    const lineas = ["Hola ArcoDev, quiero solicitar un presupuesto."];
    lineas.push("Nombre: " + datos.nombre);
    if (datos.negocio) { lineas.push("Negocio: " + datos.negocio); }
    if (datos.sector) { lineas.push("Sector: " + datos.sector); }
    if (datos.telefono) { lineas.push("Teléfono: " + datos.telefono); }
    if (datos.correo) { lineas.push("Correo: " + datos.correo); }
    lineas.push("Mensaje: " + datos.mensaje);
    return lineas.join("\n");
}

if (formulario) {
    if (botonEnviarWhatsapp && whatsappConfigurado) {
        botonEnviarWhatsapp.addEventListener("click", function () {
            const datos = leerDatosFormulario();
            if (validarFormulario(datos)) {
                window.open(crearEnlaceWhatsapp(construirTextoSolicitud(datos)), "_blank", "noopener");
            }
        });
    }

    botonEnviarCorreo.addEventListener("click", function () {
        const datos = leerDatosFormulario();
        if (validarFormulario(datos)) {
            const asunto = "Solicitud de presupuesto - " + datos.nombre;
            window.location.href = "mailto:" + CORREO_CONTACTO +
                "?subject=" + encodeURIComponent(asunto) +
                "&body=" + encodeURIComponent(construirTextoSolicitud(datos));
        }
    });

    // Evita que Enter envíe el formulario de forma extraña
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
    });
}

console.log("ArcoDev cargado correctamente.");