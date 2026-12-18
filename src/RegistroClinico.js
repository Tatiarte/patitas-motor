// Este archivo pertenece al MINIRETO 4 del día 1. Lo creé dentro de la carpeta src/
// para integrar los historiales de varias mascotas en un solo registro.
//
// RegistroClinico guarda un historial (ListaEnlazada) por mascota, usando un Map donde
// la clave es el nombre de la mascota y el valor es su lista.
// Esto es composición: RegistroClinico "tiene" listas enlazadas, no hereda de ellas.
//
// Métodos:
// - registrarAtencion(mascota, atencion): crea el historial si no existe y agrega la atención al final (O(1), gracias a la referencia cola).
// - obtenerHistorial(mascota): devuelve la lista de esa mascota, o null si no existe.
// - obtenerMascotas(): devuelve los nombres registrados, en orden de registro.

const ListaEnlazada = require("../estructuras/ListaEnlazada");

// RegistroClinico guarda un historial (ListaEnlazada) por mascota.
// Usamos un Map donde la clave es el nombre de la mascota y el valor es su lista.
// Esto es composición: RegistroClinico "tiene" ListaEnlazadas, no hereda de ellas.
class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    // Crea el historial si no existe y agrega la atención al final (O(1)).
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    // Devuelve la lista de una mascota, o null si no tiene historial.
    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    // Nombres de las mascotas registradas, en el orden en que se registraron.
    obtenerMascotas() {
        return Array.from(this.historiales.keys());
    }
}

module.exports = RegistroClinico;