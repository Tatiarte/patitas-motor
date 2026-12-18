// Este archivo pertenece al MINIRETO 6 del día 2. Lo creé dentro de la carpeta src/
// para gestionar la política de atención de la clínica con dos colas.
//
// Recepcion tiene dos instancias de Cola (composición): urgencias y generales.
// - registrarLlegada(turno): encola el turno en la cola que corresponde a su tipo.
// - llamarSiguiente(): atiende primero las urgencias y, solo si no hay ninguna
//   esperando, las generales. Devuelve null si no hay nadie.
// Dentro de cada cola se respeta el orden de llegada (FIFO).

const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else {
            this.generales.encolar(turno);
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }
        return this.generales.desencolar(); // null si también está vacía
    }

    hayEsperando() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }
}

module.exports = Recepcion;