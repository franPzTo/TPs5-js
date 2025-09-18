function actualizarReloj() {
    const ahora = new Date();
    let horas = ahora.getHours();
    let minutos = ahora.getMinutes();
    let segundos = ahora.getSeconds();
    const ampm = horas >= 12 ? 'PM' : 'AM';
    horas = horas % 12;
    horas = horas ? horas : 12;
    const horasFormato = horas < 10 ? '0' + horas : horas;
    const minutosFormato = minutos < 10 ? '0' + minutos : minutos;
    const segundosFormato = segundos < 10 ? '0' + segundos : segundos;
    const tiempoCompleto = `${horasFormato}:${minutosFormato}:${segundosFormato} ${ampm}`;
    const opcionesFecha = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    };
    const fechaFormateada = ahora.toLocaleDateString('es-ES', opcionesFecha);
    document.getElementById('reloj').textContent = tiempoCompleto;
    document.getElementById('fecha').textContent = fechaFormateada;
}

setInterval(actualizarReloj, 1000);

actualizarReloj();