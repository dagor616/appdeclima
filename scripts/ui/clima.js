import { MENSAJES, SIMBOLOS_UNIDAD } from '../config.js';
import { formatearHora, formatearNumero, formatearRegion } from '../utils/formato.js';

const obtener = (id) => document.getElementById(id);

// Se usa textContent y no innerHTML para que el texto de la API nunca se interprete como HTML
function crear(etiqueta, clase = '', texto = '') {
    const elemento = document.createElement(etiqueta);
    elemento.className = clase;
    elemento.textContent = texto;
    return elemento;
}

function crearDato(titulo, valor) {
    const fila = crear('p', 'dato');
    fila.append(crear('strong', '', titulo), crear('span', '', valor));
    return fila;
}

export function mostrarMensaje(texto, tipo = '') {
    const mensaje = obtener('mensaje');
    mensaje.className = `mensaje ${tipo}`;
    mensaje.textContent = texto;
    mensaje.hidden = false;
}

export function ocultarMensaje() {
    obtener('mensaje').hidden = true;
}

export function mostrarCargando(cargando) {
    const boton = obtener('boton-buscar');
    boton.disabled = cargando;
    boton.textContent = cargando ? 'Buscando...' : 'Buscar';

    if (cargando) mostrarMensaje(MENSAJES.cargando, 'informacion');
    // Solo se quita el aviso de carga; un error recién mostrado debe seguir visible
    else if (obtener('mensaje').classList.contains('informacion')) ocultarMensaje();
}

export function mostrarOpciones(ciudades) {
    const caja = obtener('lista-ciudades');
    caja.replaceChildren(crear('h2', '', 'Selecciona la ciudad'));

    ciudades.forEach((ciudad, indice) => {
        const boton = crear('button', 'opcion-ciudad');
        boton.type = 'button';
        boton.dataset.indice = indice;
        boton.append(crear('strong', '', ciudad.nombre), crear('span', '', formatearRegion(ciudad)));
        caja.append(boton);
    });
    caja.hidden = false;
}

export function ocultarOpciones() {
    const caja = obtener('lista-ciudades');
    caja.replaceChildren();
    caja.hidden = true;
}

export function mostrarClima(ciudad, clima, unidad) {
    const tarjeta = obtener('tarjeta-clima');
    tarjeta.className = `tarjeta ${clima.esDia ? 'dia' : 'noche'}`;

    tarjeta.replaceChildren(
        crear('h2', '', ciudad.nombre),
        crear('p', 'region', formatearRegion(ciudad)),
        crear('p', 'temperatura', `${Math.round(clima.temperatura)} ${SIMBOLOS_UNIDAD[unidad]}`),
        crear('p', '', clima.descripcion),
        crearDato('Viento', `${formatearNumero(clima.viento)} ${clima.unidadViento}`),
        crearDato('Hora de la medición', formatearHora(clima.hora)),
        crearDato('Amanecer', formatearHora(clima.amanecer)),
        crearDato('Atardecer', formatearHora(clima.atardecer)),
        crear('p', 'estado-dia', clima.esDia ? ' Es de día en la ciudad' : ' Es de noche en la ciudad'),
    );
    tarjeta.hidden = false;
}

export function mostrarHistorial(lista) {
    const ul = obtener('lista-historial');
    ul.replaceChildren();

    if (lista.length === 0) {
        ul.append(crear('li', 'region', 'Aún no hay búsquedas.'));
        return;
    }

    lista.forEach((ciudad) => {
        const item = crear('li', 'item-historial');
        const nombre = ciudad.pais ? `${ciudad.nombre}, ${ciudad.pais}` : ciudad.nombre;

        const elegir = crear('button', 'ciudad-historial', nombre);
        elegir.type = 'button';
        elegir.dataset.accion = 'elegir';
        elegir.dataset.id = ciudad.id;

        const eliminar = crear('button', 'boton-eliminar', 'Eliminar');
        eliminar.type = 'button';
        eliminar.dataset.accion = 'eliminar';
        eliminar.dataset.id = ciudad.id;

        item.append(elegir, eliminar);
        ul.append(item);
    });
}

export function marcarUnidad(unidad) {
    document.querySelectorAll('.boton-unidad').forEach((boton) => {
        boton.classList.toggle('activo', boton.dataset.unidad === unidad);
    });
}
