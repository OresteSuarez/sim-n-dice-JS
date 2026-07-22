// Seleccionamos los elementos del HTML
const botonesColores = document.querySelectorAll('.boton-simon');
const btnIniciar = document.getElementById('btn-iniciar');
const textoEstado = document.getElementById('estado-juego');

// Creamos un arreglo con los id exactos de los 9 botones
const colores = ['verde', 'rojo', 'amarillo', 'azul', 'naranja', 'morado', 'rosa', 'cian', 'blanco'];

// Variables para la memoria del juego
let secuenciaMaquina = [];
let secuenciaJugador = [];
let nivel = 0;

// Variable de seguridad (booleano) para evitar que el jugador haga clic cuando la máquina está mostrando los colores
let turnoJugador = false;

// Evento para el botón principal
btnIniciar.addEventListener('click', iniciarJuego);

// Recorremos los 4 botones de colores para darles funcionalidad al hacer clic
botonesColores.forEach(boton => {
    boton.addEventListener('click', () => {
        // Extraemos el color que el jugador acaba de tocar leyendo su 'data-color' del HTML
        const colorSeleccionado = boton.getAttribute('data-color');
        // Llamamos a la función que evalúa ese clic
        manejarJugadaHumano(colorSeleccionado);
    });
});

// Función para empezar el juego desde cero
function iniciarJuego() {
    // Vaciamos las memorias y reiniciamos el nivel
    secuenciaMaquina = [];
    secuenciaJugador = [];
    nivel = 0;

    // Ocultamos el botón de iniciar usando CSS para que no estorbe
    btnIniciar.style.display = 'none';

    // Disparamos la primera ronda
    siguienteNivel();
}

// Función encargada de aumentar la dificultad y añadir un color nuevo
function siguienteNivel() {
    // Vaciamos la memoria del jugador porque en cada nivel debe repetir todo desde el principio
    secuenciaJugador = [];

    // Subimos el nivel
    nivel++;

    // Avisamos en pantalla
    textoEstado.textContent = `Nivel ${nivel} - Observa la secuencia...`;

    // Bloqueamos el tablero para el jugador
    turnoJugador = false;

    // Elegimos un número al azar del 0 al 3 y lo usamos para sacar un color de nuestro arreglo inicial
    const numeroAlAzar = Math.floor(Math.random() * 4);
    const colorElegido = colores[numeroAlAzar];

    // Añadimos ese nuevo color al final de la memoria de la máquina
    secuenciaMaquina.push(colorElegido);

    // Esperamos 1 segundo antes de empezar a mostrar los colores para que el jugador se prepare
    setTimeout(() => {
        reproducirSecuencia();
    }, 1000);
}

// Función para mostrar visualmente los colores que la máquina ha guardado
function reproducirSecuencia() {
    // Recorremos la memoria de la máquina posición por posición
    for (let i = 0; i < secuenciaMaquina.length; i++) {

        // Usamos setTimeout multiplicando el tiempo (600 milisegundos) por la posición (i).
        // Si no hacemos esta multiplicación, todos los colores brillarían exactamente al mismo tiempo.
        setTimeout(() => {
            iluminarBoton(secuenciaMaquina[i]);
        }, i * 600);
    }

    // Calculamos cuánto tiempo total le tomará a la máquina terminar de mostrar toda la secuencia
    const tiempoTotalSecuencia = secuenciaMaquina.length * 600;

    // Una vez que termine ese tiempo, le devolvemos el turno al jugador
    setTimeout(() => {
        textoEstado.textContent = `Tu turno (Nivel ${nivel})`;
        turnoJugador = true; // Desbloqueamos el tablero
    }, tiempoTotalSecuencia);
}

// Función auxiliar para encender y apagar un botón
function iluminarBoton(color) {
    // Buscamos el botón específico en el HTML
    const boton = document.getElementById(color);

    // Le añadimos la clase que le da brillo y tamaño (creada en CSS)
    boton.classList.add('iluminado');

    // Lo apagamos quitándole esa clase después de 300 milisegundos
    setTimeout(() => {
        boton.classList.remove('iluminado');
    }, 300);
}

// Función que evalúa paso a paso lo que hace el jugador
function manejarJugadaHumano(color) {
    // Si la variable está en falso, el clic no hace absolutamente nada
    if (!turnoJugador) return;

    // Hacemos brillar el botón que el humano tocó
    iluminarBoton(color);

    // Guardamos el color tocado en la memoria del jugador
    secuenciaJugador.push(color);

    // Averiguamos en qué paso de la secuencia estamos (ej: si acaba de hacer su 3er clic, el índice es 2)
    const indiceActual = secuenciaJugador.length - 1;

    // Comparamos el último clic del jugador con el color que la máquina tiene en esa misma posición exacta
    if (secuenciaJugador[indiceActual] !== secuenciaMaquina[indiceActual]) {
        // Si no son iguales, el jugador cometió un error
        terminarJuego();
        return; // Salimos de la función
    }

    // Si acertó ese color, revisamos si ya completó todos los colores de este nivel
    if (secuenciaJugador.length === secuenciaMaquina.length) {

        // Bloqueamos los clics para evitar toques accidentales
        turnoJugador = false;

        // Anunciamos el éxito
        textoEstado.textContent = "¡Secuencia correcta!";

        // Esperamos 1 segundo de descanso y lanzamos el siguiente nivel
        setTimeout(() => {
            siguienteNivel();
        }, 1000);
    }
}

// Función para manejar la derrota
function terminarJuego() {
    // Anunciamos el fin
    textoEstado.textContent = `¡Error! Llegaste hasta el Nivel ${nivel}.`;

    // Bloqueamos el tablero por seguridad
    turnoJugador = false;

    // Volvemos a mostrar el botón de inicio cambiándole el texto
    btnIniciar.style.display = 'block';
    btnIniciar.textContent = 'Volver a intentar 🔄';
}