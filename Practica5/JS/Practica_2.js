class Persona {
    constructor(nombre, apellido, edad, DNI, sexo, peso, altura, anioNacimiento) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.DNI = DNI;
        this.sexo = sexo;
        this.peso = peso;
        this.altura = altura;
        this.anioNacimiento = anioNacimiento;
    }
    mostrarGeneracion() {
        if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
            return `¡Eres de la **Generación Z**! Rasgo característico: autodidactas y conectados digitalmente.`;
        } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
            return `¡Eres de la **Generación Y (Millennials)**! Rasgo característico: adaptación y uso de la tecnología.`;
        } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
            return `¡Eres de la **Generación X**! Rasgo característico: equilibrio entre vida laboral y personal.`;
        } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
            return `¡Eres de los **Baby Boomers**! Rasgo característico: ambición y optimismo.`;
        } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
            return `¡Eres de la **Generación Silenciosa**! Rasgo característico: obediencia y compromiso.`;
        } else {
            return `No se puede determinar la generación con el año de nacimiento proporcionado.`;
        }
    }
    esMayorDeEdad() {
        if (this.edad >= 18) {
            return `¡${this.nombre} es mayor de edad! 🥳`;
        } else {
            return `${this.nombre} aún no es mayor de edad.`;
        }
    }
    mostrarDatos() {
        let datos = `
            --- Datos de la Persona ---
            Nombre Completo: ${this.nombre} ${this.apellido}
            Edad: ${this.edad} años
            DNI: ${this.DNI}
            Sexo: ${this.sexo === 'H' ? 'Hombre' : 'Mujer'}
            Peso: ${this.peso} kg
            Altura: ${this.altura} m
            Año de Nacimiento: ${this.anioNacimiento}
            --------------------------
        `;
        return datos;
    }
}
    let persona;
    const crearBtn = document.getElementById('crearBtn');
    const mostrarGeneracionBtn = document.getElementById('mostrarGeneracionBtn');
    const esMayorBtn = document.getElementById('esMayorBtn');
    const mostrarDatosBtn = document.getElementById('mostrarDatosBtn');
    crearBtn.addEventListener('click', () => {
        const nombre = document.getElementById('nombre').value;
        const apellido= document.getElementById('apellido').value;
        const edad = parseInt(document.getElementById('edad').value);
        const dni = document.getElementById('dni').value;
        const sexo = document.getElementById('sexo').value;
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        const anioNacimiento = parseInt(document.getElementById('anioNacimiento').value);
        persona = new Persona(nombre, apellido, edad, dni, sexo, peso, altura, anioNacimiento);
        alert('¡Persona creada exitosamente!');
        mostrarGeneracionBtn.disabled = false;
        esMayorBtn.disabled = false;
        mostrarDatosBtn.disabled = false;
    });
    mostrarGeneracionBtn.addEventListener('click', () => {
        const resultado = persona.mostrarGeneracion();
        alert(resultado);
    });
    esMayorBtn.addEventListener('click', () => {
        const resultado = persona.esMayorDeEdad();
        alert(resultado);
    });
    mostrarDatosBtn.addEventListener('click', () => {
        const resultado = persona.mostrarDatos();
        alert(resultado);
    });