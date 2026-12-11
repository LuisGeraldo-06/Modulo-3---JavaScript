
/* =========================
   ELEMENTOS HTML
========================= */

const listaTareas = document.querySelector("#lista-tareas");
const botonCrear = document.querySelector("#crear-tarea");


/* =========================
   ARRAY DE TAREAS
========================= */

const tareas = [
    {
        titulo: "Comprar café",
        prioridad: "alta",
        estado: "pendiente"
    },
    {
        titulo: "Preparar informe",
        prioridad: "media",
        estado: "pendiente"
    },
    {
        titulo: "Leer",
        prioridad: "baja",
        estado: "pendiente"
    },
    {
        titulo: "Llamar al banco",
        prioridad: "alta",
        estado: "pendiente"
    }
];


/* =========================
   VALIDAR TÍTULO
========================= */

function esTituloValido(titulo) {

    return titulo.trim().length >= 3 &&
           titulo.trim().length <= 80;

}


/* =========================
   CREAR TAREA
========================= */

function crearTarea(titulo, prioridad) {

    if (!esTituloValido(titulo)) {

        alert("El título debe tener entre 3 y 80 caracteres.");

        return false;
    }

    tareas.push({

        titulo: titulo.trim(),

        prioridad: prioridad,

        estado: "pendiente"

    });

    listar();

    return true;

}


/* =========================
   LISTAR TAREAS
========================= */

function listar() {

    listaTareas.innerHTML = "";

    for (const tarea of tareas) {

        // Crear elemento LI
        const tarjeta = document.createElement("li");

        tarjeta.classList.add("task-card");

        tarjeta.setAttribute("tabindex", "0");

        // Crear prioridad
        const prioridad = document.createElement("span");

        prioridad.classList.add("priority");

        const clasesPrioridad = {
            alta: "high",
            media: "medium",
            baja: "low"
        };

        prioridad.classList.add(
            clasesPrioridad[tarea.prioridad]
        );

        prioridad.textContent = tarea.prioridad;

        // Crear título
        const titulo = document.createElement("h2");

        titulo.textContent = tarea.titulo;

        // Agregar elementos a la tarjeta
        tarjeta.appendChild(prioridad);

        tarjeta.appendChild(titulo);

        // Agregar tarjeta a la lista UL
        listaTareas.appendChild(tarjeta);

    }

}


/* =========================
   CONTAR TAREAS PENDIENTES
========================= */

function contarPendientes() {

    return tareas.filter(function(tarea) {

        return tarea.estado === "pendiente";

    }).length;

}


/* =========================
   EVENTO DEL BOTÓN
========================= */

botonCrear.addEventListener("click", function() {

    const titulo = prompt("Escribe el nombre de la tarea:");

    if (titulo === null) {
        return;
    }

    const prioridad = prompt(
        "Selecciona prioridad: alta, media o baja"
    );

    if (prioridad === null) {
        return;
    }

    const prioridadLimpia = prioridad.trim().toLowerCase();

    if (!["alta", "media", "baja"].includes(prioridadLimpia)) {

        alert("Prioridad no válida.");

        return;
    }

    crearTarea(titulo, prioridadLimpia);

});


/* =========================
   INICIAR APLICACIÓN
========================= */

listar();
