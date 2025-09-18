const tiempoDisplay = document.getElementById('tiempo');
const iniciarBtn = document.getElementById('btnIniciar');
const textIniciarSpan = document.getElementById('textIniciar');
const textContinuarSpan = document.getElementById('textContinuar');
const pausarBtn = document.getElementById('btnPausar');
const resetearBtn = document.getElementById('btnResetear');

let tiempo = 0; 
let intervalo = null; 

function formatearTiempo(milisegundos) {
    const totalSegundos = Math.floor(milisegundos / 1000);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;
    const horasFormato = String(horas).padStart(2, '0');
    const minutosFormato = String(minutos).padStart(2, '0');
    const segundosFormato = String(segundos).padStart(2, '0');
    return `${horasFormato}:${minutosFormato}:${segundosFormato}`;
}


function iniciarCronometro() {
    if (!intervalo) { 
        const inicio = Date.now() - tiempo;
        intervalo = setInterval(() => {
            tiempo = Date.now() - inicio;
            tiempoDisplay.textContent = formatearTiempo(tiempo);
        }, 1000); 
        pausarBtn.classList.remove('d-none');
        textIniciarSpan.classList.add('d-none');
        iniciarBtn.classList.add('d-none');
    }
}

function pausarCronometro() {
    clearInterval(intervalo);
    intervalo = null;
    pausarBtn.classList.add('d-none');
    textIniciarSpan.classList.add('d-none');
    textContinuarSpan.classList.remove('d-none');
    iniciarBtn.classList.remove('d-none');
}

function resetearCronometro() {
    pausarCronometro(); 
    tiempo = 0; 
    tiempoDisplay.textContent = '00:00:00'; 
    textIniciarSpan.classList.remove('d-none');
    textContinuarSpan.classList.add('d-none');
}

iniciarBtn.addEventListener('click', iniciarCronometro);
pausarBtn.addEventListener('click', pausarCronometro);
resetearBtn.addEventListener('click', resetearCronometro);