// Este archivo pertenece al MINIRETO 5 del día 2 ("La sala de espera"). Lo creé dentro de
// la carpeta src/ para la cola FIFO de turnos: quien llega primero es atendido primero.
//
// Está construida con nodos (reutiliza Nodo), con referencias a frente y final:
// - encolar(dato): agrega al final. O(1), sin ciclos.
// - desencolar(): retira y devuelve el primero; null si está vacía. O(1), sin ciclos.
//   Si la cola queda vacía, frente y final vuelven a null.
// - verFrente(): consulta el primero sin retirarlo. O(1)
// - estaVacia() y tamanio(): O(1)
// A diferencia de un arreglo con shift() (que mueve todos los elementos, O(n)),
// desencolar aquí solo mueve la referencia frente.
// La usa Recepcion (Mini Reto 6) con dos instancias: urgencias y generales.
// Se prueba en: node pruebas/cola.js y se compara con un arreglo en node pruebas/comparacion.js
const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // Agregar un elemento al final de la cola
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    // Retirar el primer elemento de la cola
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const datoEliminado = this.frente.dato;

        this.frente = this.frente.siguiente;

        if (this.frente === null) {
            this.final = null;
        }

        this.cantidad--;

        return datoEliminado;
    }

    // Consultar el primer elemento sin retirarlo
    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    // Comprobar si la cola está vacía
    estaVacia() {
        return this.frente === null;
    }

    // Consultar cuántos elementos hay
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
