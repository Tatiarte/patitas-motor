const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const Lista = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const Registro = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const Recepcion = require("../src/dominio/Recepcion");
const catalogo = require("../src/dominio/catalogo");
const { contarServicios } = require("../src/dominio/recorridos");
const { buscarServicio, rutaDeServicio, precioPaquete } = require("../src/dominio/facturacion");

const casos = [
    ["Nodo enlazado conserva dato y siguiente", () => {
        const nodo = new Nodo("A"); nodo.siguiente = new Nodo("B");
        assert.equal(nodo.dato, "A"); assert.equal(nodo.siguiente.dato, "B");
    }],
    ["Nodo nuevo permite un dato nulo y no tiene siguiente", () => {
        const nodo = new Nodo(null);
        assert.equal(nodo.dato, null); assert.equal(nodo.siguiente, null);
    }],
    ["Lista: inserción, recorrido y eliminación", () => {
        const lista = new Lista(); lista.agregarAlFinal("A"); lista.agregarAlFinal("B");
        lista.insertarDespuesDe(d => d === "A", "C");
        assert.deepEqual(lista.aArreglo(), ["A", "C", "B"]);
        assert.equal(lista.eliminar(d => d === "C"), "C");
        assert.deepEqual(lista.aArreglo(), ["A", "B"]);
    }],
    ["Lista: eliminar el único nodo restaura el estado vacío", () => {
        const lista = new Lista(); assert.equal(lista.eliminar(() => true), null);
        lista.agregarAlInicio("A"); assert.equal(lista.eliminar(() => true), "A");
        assert.equal(lista.cabeza, null); assert.equal(lista.cola, null);
        assert.equal(lista.obtenerTamanio(), 0);
    }],
    ["Cola: primero en llegar, primero en salir", () => {
        const cola = new Cola(); cola.encolar("A"); cola.encolar("B");
        assert.equal(cola.verFrente(), "A");
        assert.equal(cola.desencolar(), "A"); assert.equal(cola.desencolar(), "B");
    }],
    ["Cola: consulta y extracción vacías", () => {
        const cola = new Cola(); cola.encolar("A"); cola.desencolar();
        assert.equal(cola.verFrente(), null); assert.equal(cola.desencolar(), null);
        assert.equal(cola.frente, null); assert.equal(cola.final, null);
    }],
    ["Pila: último en entrar, primero en salir", () => {
        const pila = new Pila(); pila.apilar("A"); pila.apilar("B");
        assert.equal(pila.verTope(), "B"); assert.equal(pila.desapilar(), "B");
        assert.equal(pila.desapilar(), "A");
    }],
    ["Pila: vaciar restablece tope y tamaño", () => {
        const pila = new Pila(); pila.apilar("A"); pila.vaciar();
        assert.equal(pila.tamanio(), 0); assert.equal(pila.verTope(), null);
        assert.equal(pila.desapilar(), null);
    }],
    ["Recepción: prioridad, FIFO entre urgencias y sala vacía", () => {
        const r = new Recepcion();
        const general = { tipo: "General" }, u1 = { tipo: "Urgencia" }, u2 = { tipo: "Urgencia" };
        [general, u1, u2].forEach(turno => r.registrarLlegada(turno));
        [u1, u2, general, null].forEach(turno => assert.equal(r.llamarSiguiente(), turno));
        assert.equal(r.hayEsperando(), false);
    }],
    ["Registro: historiales separados y mascota no registrada", () => {
        const r = new Registro();
        r.registrarAtencion("Lola", { motivo: "Consulta" });
        r.registrarAtencion("Toby", { motivo: "Vacuna" });
        assert.deepEqual(r.obtenerMascotas(), ["Lola", "Toby"]);
        assert.equal(r.obtenerHistorial("Lola").obtenerTamanio(), 1);
        assert.equal(r.obtenerHistorial("Nala"), null);
    }],
    ["Editor: deshacer y rehacer, y nueva acción invalida rehacer", () => {
        const editor = new Editor();
        const a = { motivo: "Consulta" }, b = { motivo: "Vacuna" };
        assert.equal(editor.deshacer(), false);
        editor.agregar("Lola", a);
        const historia = editor.registro.obtenerHistorial("Lola");
        assert.equal(editor.deshacer(), true); assert.deepEqual(historia.aArreglo(), []);
        assert.equal(editor.rehacer(), true); assert.deepEqual(historia.aArreglo(), [a]);
        editor.deshacer(); editor.agregar("Lola", b);
        assert.equal(editor.rehacer(), false); assert.deepEqual(historia.aArreglo(), [b]);
    }],
    ["Catálogo: búsqueda, ruta, precio de paquete y servicio ausente", () => {
        assert.equal(contarServicios(catalogo), 9);
        assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
        assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
        assert.equal(precioPaquete(catalogo.subcategorias[1].subcategorias[0]), 567000);
        assert.equal(buscarServicio(catalogo, "No existe"), null);
        assert.equal(rutaDeServicio(catalogo, "No existe"), null);
    }]
];

let fallas = 0;
for (const [nombre, probar] of casos) {
    try { probar(); console.log("OK - " + nombre); }
    catch (error) { fallas++; console.error("FALLA - " + nombre + ": " + error.message); }
}
console.log((casos.length - fallas) + "/" + casos.length + " casos OK");
if (fallas) process.exitCode = 1;
