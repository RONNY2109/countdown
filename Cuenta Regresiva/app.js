// Definir la variable en el segundo que debe empezar


// Referencias a los elementos del DOM
const contadorInput = document.getElementById('contador');
const iniciarBtn = document.getElementById('iniciarBtn');
const countdownDisplay = document.getElementById('countdown');

let segundosRestantes;
let timeoutId; // Para poder detener el temporizador

//función de cuenta regresiva
function actualizar() {
    countdownDisplay.innerHTML = segundosRestantes;

    if (segundosRestantes === 0) {
        countdownDisplay.innerHTML = "Cuenta finalizada.";
    } else {
        segundosRestantes--;
        timeoutId = setTimeout(actualizar, 1000);
    }
}

// Evento que se dispara al hacer clic en el botón
iniciarBtn.addEventListener('click', () => {
    // 1. Limpia cualquier temporizador anterior para evitar conflictos
    clearTimeout(timeoutId);

    // 2. Obtiene el valor del input
    let valorInput = parseInt(contadorInput.value);

    // 3. Verifica si el valor del input es un número válido y si es positivo.
    //    Si no lo es, usa el valor por defecto (60)
    if (isNaN(valorInput) || valorInput <= 0) {
        segundosRestantes = 60;
    } else {
        segundosRestantes = valorInput;
    }

    // 4. Inicia la cuenta regresiva
    actualizar();
});

// Muestra el valor por defecto al cargar la página
countdownDisplay.innerHTML = contadorInput.value;