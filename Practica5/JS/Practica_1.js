let numeroMagico = Math.floor(Math.random() * 100 + 1);

const input = document.getElementById("numeroElegido");
const resultado = document.getElementById("resultado");
const intentos = document.getElementById("intentos");
const btnEnviar = document.getElementById("cargar");
const form = document.getElementById("juego");
const btnReiniciar = document.getElementById("reiniciar");

let contador = 0; 

form.addEventListener("submit", function (e) {
    e.preventDefault(); 
    const numeroElegido = parseInt(input.value);
    if (isNaN(numeroElegido)) {
        resultado.textContent = "⚠️ Por favor ingresa un número válido.";
        return;
    }

    contador++; 
    intentos.textContent = `Intentos: ${contador}`;
    if (numeroElegido === numeroMagico) {
        resultado.textContent = `🎉 ¡Acertaste! El número era ${numeroMagico}. Lo lograste en ${contador} intentos.`;
        input.disabled = true; 
        btnReiniciar.style.display = "inline";
    } else if (numeroElegido < numeroMagico) {
        resultado.textContent = "📈 El número mágico es mayor.";
    } else {
        resultado.textContent = "📉 El número mágico es menor.";
    }

    input.value = ""; 
    input.focus();
    console.log(numeroMagico);
});
btnReiniciar.addEventListener("click", function () {
    numeroMagico= Math.floor(Math.random()*100+1);
    contador = 0;
    intentos.textContent = "";
    resultado.textContent = "";
    input.disabled = false;
    input.value = "";
    input.focus();
    btnReiniciar.style.display = "none";
})
console.log(numeroMagico);