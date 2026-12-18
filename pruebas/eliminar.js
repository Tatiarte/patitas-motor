// MINIRETO 3 (día 1): archivo creado en pruebas/eliminar.js
// Prueba eliminar() e insertarDespuesDe() en los casos borde y verifica
// cabeza, cola y tamanio después de cada operación.
// Ejecutar con: node pruebas/eliminar.js


const assert = require("node:assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function armar(...datos) {
    const lista = new ListaEnlazada();
    datos.forEach((d) => lista.agregarAlFinal(d));
    return lista;
}

// Verifica cabeza, cola, tamanio y que la cola termine en null
function verificar(nombre, lista, esperado) {
    assert.deepStrictEqual(lista.aArreglo(), esperado);
    assert.strictEqual(lista.obtenerTamanio(), esperado.length);

    if (esperado.length === 0) {
        assert.strictEqual(lista.cabeza, null);
        assert.strictEqual(lista.cola, null);
    } else {
        assert.strictEqual(lista.cabeza.dato, esperado[0]);
        assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
        assert.strictEqual(lista.cola.siguiente, null);
    }

    console.log(`✔ ${nombre}`, lista.aArreglo(), "| tamaño:", lista.obtenerTamanio());
}

// 1. Eliminar en lista vacía
const l1 = new ListaEnlazada();
assert.strictEqual(l1.eliminar((d) => d === "A"), null);
verificar("1 - Eliminar en lista vacía", l1, []);

// 2. Eliminar el único nodo
const l2 = armar("A");
assert.strictEqual(l2.eliminar((d) => d === "A"), "A");
verificar("2 - Eliminar el único nodo", l2, []);

// 3. Eliminar la cabeza
const l3 = armar("A", "B", "C", "D");
assert.strictEqual(l3.eliminar((d) => d === "A"), "A");
verificar("3 - Eliminar la cabeza", l3, ["B", "C", "D"]);

// 4. Eliminar la cola
const l4 = armar("A", "B", "C", "D");
assert.strictEqual(l4.eliminar((d) => d === "D"), "D");
verificar("4 - Eliminar la cola", l4, ["A", "B", "C"]);

// 5. Eliminar algo que no existe (no modifica la lista)
const l5 = armar("A", "B", "C");
assert.strictEqual(l5.eliminar((d) => d === "Z"), null);
verificar("5 - Eliminar algo que no existe", l5, ["A", "B", "C"]);

// 6. Insertar después de la cola
const l6 = armar("A", "B", "C");
assert.strictEqual(l6.insertarDespuesDe((d) => d === "C", "D"), true);
verificar("6 - Insertar después de la cola", l6, ["A", "B", "C", "D"]);

// Extras: nodo intermedio e insertar en el medio / sin coincidencia
const l7 = armar("A", "B", "C", "D");
assert.strictEqual(l7.eliminar((d) => d === "B"), "B");
verificar("Extra - Eliminar nodo intermedio", l7, ["A", "C", "D"]);

const l8 = armar("A", "C");
assert.strictEqual(l8.insertarDespuesDe((d) => d === "A", "B"), true);
verificar("Extra - Insertar en el medio", l8, ["A", "B", "C"]);

const l9 = armar("A");
assert.strictEqual(l9.insertarDespuesDe((d) => d === "Z", "B"), false);
verificar("Extra - Insertar sin coincidencia", l9, ["A"]);