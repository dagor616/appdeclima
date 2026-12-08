import { MENSAJES } from './config.js';
import { esConsultaValida } from './utils/validaciones.js';
import { buscarCiudades, obtenerClima } from './services/clima.js';
import {
    agregarAlHistorial, eliminarDelHistorial, guardarUnidad,
    obtenerHistorial, obtenerUnidad,
} from './services/almacenamiento.js';
import * as ui from './ui/clima.js';

const formulario = document.getElementById('formulario-busqueda');
const entrada = document.getElementById('entrada-ciudad');

let unidad = obtenerUnidad();
let ciudadActual = null;
let opciones = [];

// Muestra "cargando" mientras dura la tarea y captura cualquier error de la API
async function ejecutar(tarea) {
    ui.mostrarCargando(true);
    try {
        await tarea();
    } catch (error) {
        console.error(error);
        ui.mostrarMensaje(MENSAJES.errorApi);
    } finally {
        ui.mostrarCargando(false);
    }
}

async function consultarClima(ciudad, guardar = true) {
    const clima = await obtenerClima(ciudad, unidad);
    ciudadActual = ciudad;
    opciones = [];
    ui.ocultarOpciones();
    ui.mostrarClima(ciudad, clima, unidad);
    if (guardar) ui.mostrarHistorial(agregarAlHistorial(ciudad));
}

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const texto = entrada.value.trim();

    if (!esConsultaValida(texto)) {
        ui.mostrarMensaje(MENSAJES.consultaCorta);
        return;
    }

    ejecutar(async () => {
        const ciudades = await buscarCiudades(texto);

        if (ciudades.length === 0) {
            ui.ocultarOpciones();
            ui.mostrarMensaje(MENSAJES.ciudadNoEncontrada);
        } else if (ciudades.length === 1) {
            await consultarClima(ciudades[0]);
        } else {
            opciones = ciudades;
            ui.mostrarOpciones(ciudades);
        }
    });
});

formulario.addEventListener('click', (evento) => {
    const boton = evento.target.closest('.boton-unidad');
    if (!boton || boton.dataset.unidad === unidad) return;

    unidad = boton.dataset.unidad;
    guardarUnidad(unidad);
    ui.marcarUnidad(unidad);
    if (ciudadActual) ejecutar(() => consultarClima(ciudadActual, false));
});

document.getElementById('lista-ciudades').addEventListener('click', (evento) => {
    const boton = evento.target.closest('[data-indice]');
    if (boton) ejecutar(() => consultarClima(opciones[Number(boton.dataset.indice)]));
});

document.getElementById('lista-historial').addEventListener('click', (evento) => {
    const boton = evento.target.closest('[data-accion]');
    if (!boton) return;

    const { accion, id } = boton.dataset;
    if (accion === 'eliminar') {
        ui.mostrarHistorial(eliminarDelHistorial(id));
    } else {
        const ciudad = obtenerHistorial().find((c) => String(c.id) === id);
        if (ciudad) ejecutar(() => consultarClima(ciudad));
    }
});

ui.marcarUnidad(unidad);
ui.mostrarHistorial(obtenerHistorial());
