// Este archivo pertenece al MINIRETO 7 del día 2. Lo creé dentro de la carpeta src/
// para implementar una pila (LIFO): el último en entrar es el primero en salir.
//
// Está construida con nodos (reutiliza Nodo). tope apunta al último nodo apilado.
// - apilar(dato): el nuevo nodo apunta al antiguo tope y luego tope se actualiza. O(1)
// - desapilar(): quita el tope y lo devuelve; null si la pila está vacía. O(1)
// - verTope(): consulta el tope sin quitarlo. O(1)
// - estaVacia() y tamanio(): O(1)
// - vaciar(): deja la pila vacía soltando todos los nodos de una vez. O(1)
// - aArreglo(): solo para pruebas y trazas; recorre la pila (O(n)).

const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this.cantidad++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;

        return dato;
    }

    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this.cantidad;
    }

    vaciar() {
        this.tope = null;
        this.cantidad = 0;
    }

    // Devuelve los datos del tope hacia la base
    aArreglo() {
        const arreglo = [];
        let actual = this.tope;

        while (actual !== null) {
            arreglo.push(actual.dato);
            actual = actual.siguiente;
        }

        return arreglo;
    }
}

module.exports = Pila;