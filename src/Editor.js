// Este archivo pertenece al MINIRETO 7 del día 2. Lo creé dentro de la carpeta src/
// para dar deshacer y rehacer sobre el RegistroClinico usando dos pilas.
//
// Cada acción se guarda como un objeto con:
// - descripcion: qué se hizo (para las trazas)
// - revertir(): cómo deshacerla
// - aplicar(): cómo volver a hacerla
// Al deshacer, la acción pasa de pilaDeshacer a pilaRehacer, y viceversa al rehacer.
// Regla: cualquier acción NUEVA vacía pilaRehacer (agregar y eliminar lo hacen).
//
// Los datos se comparan por referencia (d === atencion), por eso hay que pasar
// el mismo objeto de atención que se registró.

const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // Guarda una acción nueva y cancela lo que se podía rehacer
    guardarAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.vaciar();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.guardarAccion({
            descripcion: `agregar ${atencion.motivo}`,
            revertir: () => {
                this.registro.obtenerHistorial(mascota).eliminar((d) => d === atencion);
            },
            aplicar: () => {
                this.registro.registrarAtencion(mascota, atencion);
            }
        });
    }

    // Elimina la primera atención que cumpla la condición. Devuelve el dato
    // eliminado o null si no había nada que eliminar (en ese caso no se guarda acción).
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        // Buscamos el dato que va justo antes del que se elimina, para poder reinsertarlo
        let previo = null;
        let anterior = null;
        let encontrado = false;

        historial.recorrer((d) => {
            if (!encontrado) {
                if (condicion(d)) {
                    encontrado = true;
                    anterior = previo;
                } else {
                    previo = d;
                }
            }
        });

        const eliminado = historial.eliminar(condicion);

        if (eliminado === null) {
            return null;
        }

        this.guardarAccion({
            descripcion: `eliminar ${eliminado.motivo}`,
            revertir: () => {
                if (anterior === null) {
                    historial.agregarAlInicio(eliminado);
                } else {
                    historial.insertarDespuesDe((d) => d === anterior, eliminado);
                }
            },
            aplicar: () => {
                historial.eliminar((d) => d === eliminado);
            }
        });

        return eliminado;
    }

    // Devuelve true si deshizo algo, false si no había nada que deshacer
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();

        if (accion === null) {
            return false;
        }

        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    // Devuelve true si rehizo algo, false si no había nada que rehacer
    rehacer() {
        const accion = this.pilaRehacer.desapilar();

        if (accion === null) {
            return false;
        }

        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }
}

module.exports = Editor;