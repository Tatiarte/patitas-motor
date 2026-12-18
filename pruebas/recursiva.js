// Este archivo pertenece al MINIRETO 11 del día 3 ("El historial recursivo"). Lo creé
// dentro de la carpeta pruebas/ para comparar las versiones recursivas de ListaEnlazada
// con sus equivalentes iterativas y medir el costo de la recursión en la pila de llamadas.
//
// Qué prueba:
// 1. Con los historiales de Lola, Toby y Mía (los datos del Mini Reto 4), verifica con
//    assert que cada versión recursiva da lo mismo que la iterativa:
//    - tamanioRecursivo()      vs. obtenerTamanio()
//    - costoTotalRecursivo()   vs. costoTotal()
//    - buscarRecursivo(cond)   vs. buscar(cond)  (una vacunación y algo que no existe)
//    - imprimirAlReves()       vs. el arreglo de aArreglo() invertido
// 2. Casos borde con una lista vacía: tamaño 0, costo 0, búsqueda null y nada impreso.
// 3. Crea una lista con 100.000 atenciones generadas: las versiones iterativas funcionan,
//    pero tamanioRecursivo() y costoTotalRecursivo() lanzan
//    "RangeError: Maximum call stack size exceeded" porque necesitan 100.000 llamadas
//    abiertas al mismo tiempo en la pila (memoria O(n)).
// 4. Busca el límite aproximado de nodos que soporta la recursión en este equipo.
//
// Nota: aquí sí se usan arreglos, pero solo para verificar resultados en la prueba;
// imprimirAlReves() no usa ninguno.
// Para ejecutarlo: node pruebas/recursiva.js

const assert = require("node:assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const pesos = (valor) => "$" + valor.toLocaleString("es-CO");
const formatear = (atencion) =>
    `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${pesos(atencion.costo)}`;
const esVacunacion = (atencion) => atencion.motivo.includes("Vacunación");
const esPeluqueria = (atencion) => atencion.motivo === "Peluquería";

// Datos digitalizados del Mini Reto 4
const registro = new RegistroClinico();
const atenciones = [
    ["Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 }],
    ["Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }],
    ["Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 }],
    ["Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 }],
    ["Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 }],
    ["Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }]
];

for (const [mascota, atencion] of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

// ---------------------------------------------------------------------------
console.log("=== 1. Recursivo vs. iterativo con los historiales reales ===");

const totalesEsperados = { Lola: 275000, Toby: 265000, Mía: 280000 };

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);

    // Lo que muestra imprimirAlReves se guarda para compararlo
    const alReves = [];
    historial.imprimirAlReves((atencion) => alReves.push(atencion));

    const vacunacionIterativa = historial.buscar(esVacunacion);
    const vacunacionRecursiva = historial.buscarRecursivo(esVacunacion);

    console.log(`\n${mascota}`);
    console.log(`  Tamaño:       iterativo ${historial.obtenerTamanio()} | recursivo ${historial.tamanioRecursivo()}`);
    console.log(`  Costo total:  iterativo ${pesos(historial.costoTotal())} | recursivo ${pesos(historial.costoTotalRecursivo())}`);
    console.log(
        `  Vacunación:   iterativo ${vacunacionIterativa ? vacunacionIterativa.fecha : "sin registro"}` +
        ` | recursivo ${vacunacionRecursiva ? vacunacionRecursiva.fecha : "sin registro"}`
    );
    console.log("  Historial al revés (más reciente primero):");
    historial.imprimirAlReves((atencion) => console.log("    " + formatear(atencion)));

    assert.strictEqual(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.strictEqual(historial.costoTotalRecursivo(), historial.costoTotal());
    assert.strictEqual(historial.costoTotalRecursivo(), totalesEsperados[mascota]);
    assert.strictEqual(vacunacionRecursiva, vacunacionIterativa); // el mismo objeto
    assert.strictEqual(historial.buscarRecursivo(esPeluqueria), null);
    assert.strictEqual(historial.buscar(esPeluqueria), null);
    assert.deepStrictEqual(alReves, historial.aArreglo().reverse());
}

console.log("\n✔ Las versiones recursivas dan los mismos resultados que las iterativas");

// ---------------------------------------------------------------------------
console.log("\n=== 2. Casos borde: lista vacía ===");

const vacia = new ListaEnlazada();
let impresos = 0;
vacia.imprimirAlReves(() => impresos++);

console.log("tamanioRecursivo:", vacia.tamanioRecursivo());
console.log("costoTotalRecursivo:", vacia.costoTotalRecursivo());
console.log("buscarRecursivo:", vacia.buscarRecursivo(esVacunacion));
console.log("imprimirAlReves mostró:", impresos, "atenciones");

assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(esVacunacion), null);
assert.strictEqual(impresos, 0);

console.log("✔ Con la lista vacía el caso base responde de inmediato");

// ---------------------------------------------------------------------------
console.log("\n=== 3. Lista con 100.000 atenciones ===");

const CANTIDAD = 100000;
const grande = new ListaEnlazada();

for (let i = 1; i <= CANTIDAD; i++) {
    grande.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, veterinario: "Dra. Ríos", costo: 1000 });
}

console.log("obtenerTamanio() (iterativo):", grande.obtenerTamanio().toLocaleString("es-CO"));
console.log("costoTotal() (iterativo):", pesos(grande.costoTotal()));

// Las versiones recursivas necesitan una llamada abierta por cada nodo.
function intentar(nombre, funcion) {
    try {
        const resultado = funcion();
        console.log(`${nombre}: ${resultado}`);
        return null;
    } catch (error) {
        console.log(`${nombre}: ❌ ${error.name}: ${error.message}`);
        return error;
    }
}

const errorTamanio = intentar("tamanioRecursivo()", () => grande.tamanioRecursivo());
const errorCosto = intentar("costoTotalRecursivo()", () => grande.costoTotalRecursivo());

assert.ok(errorTamanio instanceof RangeError);
assert.ok(errorCosto instanceof RangeError);

// buscarRecursivo depende de dónde esté el dato: si está al principio, termina enseguida;
// si está al final, también se desborda.
const primera = grande.buscarRecursivo((atencion) => atencion.motivo === "Atención 1");
console.log("buscarRecursivo() de la atención 1:", primera.motivo);
const errorBuscar = intentar(
    "buscarRecursivo() de la atención 100.000",
    () => grande.buscarRecursivo((atencion) => atencion.motivo === "Atención 100000").motivo
);
assert.ok(errorBuscar instanceof RangeError);

// La versión iterativa de buscar sí llega al final sin problema.
console.log("buscar() iterativo de la atención 100.000:",
    grande.buscar((atencion) => atencion.motivo === "Atención 100000").motivo);

console.log("✔ Las versiones iterativas funcionan; las recursivas desbordan la pila");

// ---------------------------------------------------------------------------
console.log("\n=== 4. ¿Hasta cuántos nodos aguanta la recursión en este equipo? ===");

// Prueba contarDesde() empezando en distintos nodos de la lista grande: empezar en el
// nodo (100.000 − k) equivale a una lista de k nodos. Búsqueda binaria del mayor k que
// no desborda la pila.
function nodoEnPosicion(lista, posicion) {
    let actual = lista.cabeza;
    for (let i = 0; i < posicion; i++) {
        actual = actual.siguiente;
    }
    return actual;
}

function aguanta(k) {
    try {
        grande.contarDesde(nodoEnPosicion(grande, CANTIDAD - k));
        return true;
    } catch (error) {
        if (error instanceof RangeError) {
            return false;
        }
        throw error;
    }
}

let bajo = 0;
let alto = CANTIDAD;
while (bajo < alto) {
    const medio = Math.ceil((bajo + alto) / 2);
    if (aguanta(medio)) {
        bajo = medio;
    } else {
        alto = medio - 1;
    }
}

console.log(`Límite aproximado: unos ${bajo.toLocaleString("es-CO")} nodos (varía según el equipo y la versión de Node)`);
console.log("✔ Prueba del Mini Reto 11 terminada");
