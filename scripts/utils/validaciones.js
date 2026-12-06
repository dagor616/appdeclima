import { MINIMO_CARACTERES } from '../config.js';

export function esConsultaValida(texto) {
    return texto.trim().length >= MINIMO_CARACTERES;
}
