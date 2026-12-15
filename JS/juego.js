
/* =========================================
   MISIÓN NAVIDAD
   Autor: Martin Motilla Ayuso
   Curso: 1.º DAM
   Lógica principal del videojuego
   ========================================= */

// Capturamos los elementos HTML
const pantallaInicio = document.getElementById("pantalla-inicio");
const pantallaJuego = document.getElementById("pantalla-juego");
const pantallaFinal = document.getElementById("pantalla-final");

const botonIniciar = document.getElementById("btn-iniciar");
const botonReiniciar = document.getElementById("btn-reiniciar");

const zonaJuego = document.getElementById("zona-juego");

const marcadorPuntos = document.getElementById("puntuacion");
const marcadorTiempo = document.getElementById("tiempo");

const resultado = document.getElementById("resultado");
const mensajeFinal = document.getElementById("mensaje-final");

// Variables de la partida
let puntos = 0;
let tiempo = 60;

let intervaloTiempo;
let intervaloRegalos;

let partidaActiva = false;

// Tipos de objetos que pueden aparecer
const objetos = [
    {
        simbolo: "🎁",
        puntos: 10,
        clase: "normal"
    },
    {
        simbolo: "⭐",
        puntos: 30,
        clase: "dorado"
    },
    {
        simbolo: "💣",
        puntos: -15,
        clase: "bomba"
    }
];

// Función para comenzar una partida
function iniciarJuego() {

    // Reiniciamos los valores
    puntos = 0;
    tiempo = 60;
    partidaActiva = true;

    // Actualizamos los marcadores
    marcadorPuntos.textContent = puntos;
    marcadorTiempo.textContent = tiempo;

    // Limpiamos la zona de juego
    zonaJuego.innerHTML = "";

    // Mostramos la pantalla de juego
    pantallaInicio.hidden = true;
    pantallaFinal.hidden = true;
    pantallaJuego.hidden = false;

    // Iniciamos el temporizador
    intervaloTiempo = setInterval(contarTiempo, 1000);

    // Creamos regalos periódicamente
    intervaloRegalos = setInterval(crearObjeto, 700);
}

// Función que controla el tiempo
function contarTiempo() {

    tiempo--;

    marcadorTiempo.textContent = tiempo;

    // Comprobamos si terminó la partida
    if (tiempo <= 0) {
        finalizarJuego();
    }
}

// Función para crear regalos y bombas
function crearObjeto() {

    // No creamos objetos si la partida ha terminado
    if (!partidaActiva) {
        return;
    }

    // Elegimos un objeto aleatorio
    const indice = Math.floor(Math.random() * objetos.length);
    const objetoElegido = objetos[indice];

    // Creamos un elemento HTML
    const elemento = document.createElement("span");

    elemento.classList.add("regalo", objetoElegido.clase);

    elemento.textContent = objetoElegido.simbolo;

    // Guardamos sus puntos
    elemento.dataset.puntos = objetoElegido.puntos;

    // Posición aleatoria dentro de la zona de juego
    const anchoMaximo = zonaJuego.clientWidth - 50;
    const altoMaximo = zonaJuego.clientHeight - 50;

    const posicionX = Math.random() * Math.max(0, anchoMaximo);
    const posicionY = Math.random() * Math.max(0, altoMaximo);

    elemento.style.left = posicionX + "px";
    elemento.style.top = posicionY + "px";

    // Al pulsar el objeto, actualizamos la puntuación
    elemento.addEventListener("click", atraparObjeto);

    // Añadimos el objeto a la zona de juego
    zonaJuego.appendChild(elemento);

    // Desaparece automáticamente después de 2 segundos
    setTimeout(() => {
        elemento.remove();
    }, 2000);
}

// Función para atrapar un objeto
function atraparObjeto(evento) {

    // Evitamos pulsaciones cuando la partida termina
    if (!partidaActiva) {
        return;
    }

    const objeto = evento.currentTarget;

    // Obtenemos los puntos del objeto
    const puntosObjeto = Number(objeto.dataset.puntos);

    // Actualizamos la puntuación
    puntos += puntosObjeto;

    // Evitamos puntuaciones negativas
    puntos = Math.max(0, puntos);

    // Actualizamos el marcador
    marcadorPuntos.textContent = puntos;

    // Eliminamos el objeto atrapado
    objeto.remove();
}

// Función para finalizar la partida
function finalizarJuego() {

    partidaActiva = false;

    // Detenemos los intervalos
    clearInterval(intervaloTiempo);
    clearInterval(intervaloRegalos);

    // Limpiamos la zona de juego
    zonaJuego.innerHTML = "";

    // Mostramos los resultados
    resultado.textContent = puntos;

    // Mensaje según la puntuación
    if (puntos >= 300) {
        mensajeFinal.textContent = "¡Increíble! Has salvado la Navidad. 🎅";
    } else if (puntos >= 100) {
        mensajeFinal.textContent = "¡Muy bien! Papá Noel está orgulloso. 🎄";
    } else {
        mensajeFinal.textContent = "¡Buen intento! Puedes volver a intentarlo. 🎁";
    }

    // Cambiamos de pantalla
    pantallaJuego.hidden = true;
    pantallaFinal.hidden = false;
}

// Eventos de los botones
botonIniciar.addEventListener("click", iniciarJuego);

botonReiniciar.addEventListener("click", iniciarJuego);
