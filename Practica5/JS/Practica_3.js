const formulario = document.getElementById('formulario-tareas');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');
const totalTareas = document.getElementById('total-tareas');
const btnAgregar = document.getElementById('agregarBtn');

let contador = 0; 

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const textoTarea = inputTarea.value.trim();

    if (textoTarea === '') {
        return;
    }

    const nuevaTarea = document.createElement('li');
    nuevaTarea.className = 'list-group-item d-flex justify-content-between align-items-center';

    nuevaTarea.textContent = textoTarea;

    const botonEliminar = document.createElement('button');
    botonEliminar.className = 'btn btn-danger btn-sm';
    botonEliminar.textContent = 'Eliminar';

    botonEliminar.addEventListener('click', function() {
        nuevaTarea.remove();
        contador--;
        totalTareas.textContent = contador; 
    });

    nuevaTarea.appendChild(botonEliminar);
    listaTareas.appendChild(nuevaTarea);
    inputTarea.value = '';
    
    contador++;
    totalTareas.textContent = contador;
});

btnAgregar.addEventListener('click', function(evento) {
    evento.preventDefault();

    const textoTarea = inputTarea.value.trim();

    if (textoTarea === '') {
        return;
    }

    const nuevaTarea = document.createElement('li');
    nuevaTarea.className = 'list-group-item d-flex justify-content-between align-items-center';

    nuevaTarea.textContent = textoTarea;

    const botonEliminar = document.createElement('button');
    botonEliminar.className = 'btn btn-danger btn-sm';
    botonEliminar.textContent = 'Eliminar';

    botonEliminar.addEventListener('click', function() {
        nuevaTarea.remove();
        contador--;
        totalTareas.textContent = contador; 
    });

    nuevaTarea.appendChild(botonEliminar);
    listaTareas.appendChild(nuevaTarea);
    inputTarea.value = '';
    
    contador++;
    totalTareas.textContent = contador;
});