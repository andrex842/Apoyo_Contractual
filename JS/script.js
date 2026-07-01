/*=========================================
    SPLASH SCREEN
=========================================*/

window.addEventListener("load", () => {

    const splash = document.getElementById("splash");

    setTimeout(() => {

        splash.style.opacity = "0";
        splash.style.transition = "opacity .8s ease";

        setTimeout(() => {

            splash.style.display = "none";

        }, 800);

    }, 2000);

});


/*=========================================
    REFERENCIAS
=========================================*/

const menuPrincipal = document.getElementById("menuPrincipal");

const submenus = document.querySelectorAll(".submenu");

const titulo = document.getElementById("tituloPagina");

const subtitulo = document.getElementById("subtituloPagina");


/*=========================================
    MOSTRAR SUBMENUS
=========================================*/

function mostrarSubmenu(menu){

    // Oculta el menú principal
    menuPrincipal.style.display = "none";

    // Oculta todos los submenús
    submenus.forEach(sub => {

        sub.classList.remove("active");

    });

    // Muestra el seleccionado
    document.getElementById(menu).classList.add("active");

    // Cambia el título
    switch(menu){

    case "secop":

        registrarEvento(
            "abrir_modulo",
            "Modulo",
            "SECOP II"
        );

    break;

    case "kaktus":

        registrarEvento(
            "abrir_modulo",
            "Modulo",
            "KAKTUS"
        );

    break;

    case "openerp":

        registrarEvento(
            "abrir_modulo",
            "Modulo",
            "OPENERP"
        );

    break;

}

}


/*=========================================
    VOLVER
=========================================*/

function volverMenu(){

    submenus.forEach(sub => {

        sub.classList.remove("active");

    });

    menuPrincipal.style.display = "grid";

    titulo.innerHTML = "Bienvenidos";

    subtitulo.innerHTML = "Hemos preparado las siguientes preguntas frecuentes, las cuales recopilan las inquietudes más relevantes y recurrentes formuladas al equipo de apoyo contractual y que son de mayor interes para los contratistas. ";

}


/*=========================================
    MODAL VIDEO
=========================================*/

const modal = document.getElementById("videoModal");

const frame = document.getElementById("videoFrame");


function openVideo(url, modulo, pregunta){

    registrarEvento(
        "reproducir_video",
        modulo,
        pregunta
    );

    frame.src = url;

    modal.style.display = "flex";

}


/*=========================================
    CERRAR MODAL
=========================================*/

document.getElementById("cerrarModal").addEventListener("click", () => {

    cerrarVideo();

});


modal.addEventListener("click", (e) => {

    if(e.target === modal){

        cerrarVideo();

    }

});


function cerrarVideo(){

    modal.style.display = "none";

    frame.src = "";

}


/*=========================================
    TECLA ESC
=========================================*/

document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        cerrarVideo();

    }

});
function registrarEvento(nombreEvento, modulo, pregunta){

    if(typeof gtag === "function"){

        gtag('event', nombreEvento,{

            modulo: modulo,

            pregunta: pregunta

        });

    }

}