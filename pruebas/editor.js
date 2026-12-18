// Este archivo pertenece al MINIRETO 7 del día 2. Lo creé dentro de la carpeta pruebas/
// para probar el Editor con la secuencia: agregar A, agregar B, eliminar A, deshacer,
// deshacer, rehacer, agregar C, rehacer. Imprime el historial y el estado de las
// dos pilas (tope primero) después de cada paso.
// Para ejecutarlo: node pruebas/editor.js

const assert = require("node:assert");
const Editor = require("../src/dominio/Editor");

const editor = new Editor();
const MASCOTA = "Lola";

const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

function historial() {
    const lista = editor.registro.obtenerHistorial(MASCOTA);
    return lista ? lista.aArreglo().map((a) => a.motivo) : [];
}

function pila(p) {
    return p.aArreglo().map((a) => a.descripcion);
}

function mostrar(numero, nombre) {
    console.log(`${numero}. ${nombre}`);
    console.log("   Historial:", historial());
    console.log("   Pila deshacer (tope primero):", pila(editor.pilaDeshacer));
    console.log("   Pila rehacer  (tope primero):", pila(editor.pilaRehacer));
}

const pasos = [
    ["agregar A", () => editor.agregar(MASCOTA, A)],
    ["agregar B", () => editor.agregar(MASCOTA, B)],
    ["eliminar A", () => editor.eliminar(MASCOTA, (d) => d === A)],
    ["deshacer", () => editor.deshacer()],
    ["deshacer", () => editor.deshacer()],
    ["rehacer", () => editor.rehacer()],
    ["agregar C", () => editor.agregar(MASCOTA, C)]
];

pasos.forEach(([nombre, accion], i) => {
    accion();
    mostrar(i + 1, nombre);
});

// Paso 8: el último rehacer no debe hacer nada
const antes = JSON.stringify([historial(), pila(editor.pilaDeshacer), pila(editor.pilaRehacer)]);
const resultado = editor.rehacer();
mostrar(8, "rehacer");
const despues = JSON.stringify([historial(), pila(editor.pilaDeshacer), pila(editor.pilaRehacer)]);

assert.strictEqual(resultado, false);
assert.strictEqual(antes, despues);
assert.strictEqual(editor.pilaRehacer.estaVacia(), true);

// Deshacer y rehacer con las pilas vacías no producen errores
const vacio = new Editor();
assert.strictEqual(vacio.deshacer(), false);
assert.strictEqual(vacio.rehacer(), false);

console.log("\n✔ El último rehacer no hizo nada y deshacer/rehacer en vacío no fallan");