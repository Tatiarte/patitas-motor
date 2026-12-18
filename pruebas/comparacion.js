// Este archivo pertenece al MINIRETO 5 del día 2 ("La sala de espera"). Lo creé dentro de
// la carpeta pruebas/ para comparar mi Cola enlazada con un arreglo que usa push y shift.
//
// Qué hace: crea 100.000 turnos y mide con console.time / console.timeEnd cuánto tarda
// encolarlos y desencolarlos con cada implementación.
// Resultado esperado: encolar tarda parecido en ambas (las dos son O(1)), pero desencolar
// con shift() es cientos de veces más lento, porque cada shift() mueve todos los
// elementos (O(n) por operación, O(n²) en total). Los números y el análisis están en la
// bitácora. Los tiempos cambian un poco en cada ejecución.
// Para ejecutarlo: node pruebas/comparacion.js
const Cola = require("../src/estructuras/Cola");

const cantidad = 100000;

// Crear los 100.000 turnos
const turnos = Array.from({ length: cantidad }, (_, i) => ({
    mascota: `Mascota ${i + 1}`,
    tutor: `Tutor ${i + 1}`,
    horaLlegada: "08:00",
    motivo: "Consulta general"
}));

// PRUEBA CON COLA ENLAZADA
const cola = new Cola();

console.time("Cola enlazada - Encolar");

for (const turno of turnos) {
    cola.encolar(turno);
}

console.timeEnd("Cola enlazada - Encolar");

console.time("Cola enlazada - Desencolar");

while (!cola.estaVacia()) {
    cola.desencolar();
}

console.timeEnd("Cola enlazada - Desencolar");


// PRUEBA CON ARREGLO
const arreglo = [];

console.time("Arreglo - Encolar");

for (const turno of turnos) {
    arreglo.push(turno);
}

console.timeEnd("Arreglo - Encolar");

console.time("Arreglo - Desencolar");

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("Arreglo - Desencolar");
