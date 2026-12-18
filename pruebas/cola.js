// Este archivo pertenece al MINIRETO 5 del día 2 ("La sala de espera"). Lo creé dentro de
// la carpeta pruebas/ para probar la clase Cola con cinco turnos de la clínica.
//
// Cada turno tiene mascota, tutor, horaLlegada y motivo. Qué hace:
// 1. Encola cinco turnos (Lola, Toby, Mía, Max y Luna) y consulta tamaño y frente.
// 2. Desencola todos y comprueba con assert que salen en el mismo orden en que llegaron (FIFO).
// 3. Verifica que al quedar vacía frente y final son null y que desencolar una cola
//    vacía devuelve null sin errores.
// Para ejecutarlo: node pruebas/cola.js
const assert = require("node:assert");
const Cola = require("../src/estructuras/Cola");

const cola = new Cola();

// Cinco turnos de la clínica
const turnos = [
    { mascota: "Lola", tutor: "Ana",    horaLlegada: "08:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:10", motivo: "Consulta por cojera" },
    { mascota: "Mía",  tutor: "Laura",  horaLlegada: "08:15", motivo: "Control posquirúrgico" },
    { mascota: "Max",  tutor: "Pedro",  horaLlegada: "08:20", motivo: "Control general" },
    { mascota: "Luna", tutor: "Sofía",  horaLlegada: "08:25", motivo: "Vacunación" }
];

// Agregar los cinco turnos
turnos.forEach((turno) => {
    cola.encolar(turno);
});

console.log("¿Está vacía?", cola.estaVacia());
console.log("Cantidad de turnos:", cola.tamanio());
console.log("Siguiente mascota:", cola.verFrente().mascota);

// Atender al siguiente paciente
const atendido = cola.desencolar();

console.log("Mascota atendida:", atendido.mascota);
console.log("Ahora sigue:", cola.verFrente().mascota);
console.log("Turnos restantes:", cola.tamanio());

// Desencolar los turnos restantes y guardar el orden en que salen
console.log("Turnos pendientes:");

const ordenReal = [];

while (!cola.estaVacia()) {
    const turno = cola.desencolar();
    ordenReal.push(turno.mascota);
    console.log(turno.mascota, "-", turno.motivo);
}

// Comprobar que quedó vacía
console.log("¿Está vacía?", cola.estaVacia());
console.log("Frente:", cola.frente);
console.log("Final:", cola.final);
console.log("Desencolar vacía:", cola.desencolar());

// Verificaciones automáticas
assert.strictEqual(atendido.mascota, "Lola");
assert.deepStrictEqual(ordenReal, ["Toby", "Mía", "Max", "Luna"]);
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.desencolar(), null);

console.log("✔ Orden FIFO correcto y cola vacía en estado válido");
