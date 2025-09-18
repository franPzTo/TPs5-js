const inputHoras = document.getElementById('inputHoras');
const inputMinutos = document.getElementById('inputMinutos');
const inputSegundos = document.getElementById('inputSegundos');
const tiempo = document.getElementById('tiempo');
const iniciarBtn = document.getElementById('btnIniciar');
const pausarBtn = document.getElementById('btnPausar');
const resetearBtn = document.getElementById('btnResetear');

let tiempoTotalSegundos = 0; 
let tiempoRestante = 0;
let intervalo = null;
function formatearTiempo(segundos) {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    const horasFormato = String(horas).padStart(2, '0');
    const minutosFormato = String(minutos).padStart(2, '0');
    const segundosFormato = String(segs).padStart(2, '0');
    return `${horasFormato}:${minutosFormato}:${segundosFormato}`;
}
function iniciarTemporizador() {
    if (!intervalo) {
        const h = parseInt(inputHoras.value) || 0;
        const m = parseInt(inputMinutos.value) || 0;
        const s = parseInt(inputSegundos.value) || 0;
        if (tiempoRestante === 0) {
            tiempoTotalSegundos = h * 3600 + m * 60 + s;
            tiempoRestante = tiempoTotalSegundos;
        }
        if (tiempoRestante <= 0) {
            alert("Por favor, ingresa un tiempo válido.");
            return;
        }
        intervalo = setInterval(() => {
            tiempoRestante--;
            tiempo.textContent = formatearTiempo(tiempoRestante);
            if (tiempoRestante <= 0) {
                clearInterval(intervalo);
                intervalo = null;
                alert("¡Tiempo finalizado!");
            }
        }, 1000);
    }
}
function pausarTemporizador() {
    clearInterval(intervalo);
    intervalo = null;
}
function resetearTemporizador() {
    clearInterval(intervalo);
    intervalo = null;
    tiempoRestante = 0;
    tiempoTotalSegundos = 0;
    tiempo.textContent = '00:00:00';
    inputHoras.value = '';
    inputMinutos.value = '';
    inputSegundos.value = '';
}

iniciarBtn.addEventListener('click', iniciarTemporizador);
pausarBtn.addEventListener('click', pausarTemporizador);
resetearBtn.addEventListener('click', resetearTemporizador);