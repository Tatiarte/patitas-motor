// Este archivo pertenece al MINIRETO 9 del día 3. Lo creé dentro de la carpeta pruebas/
// para probar contarServicios, listarCatalogo y profundidad con el catálogo original
// y después de agregar la subcategoría "Oftalmología" dentro de "Especializada".
// Para ejecutarlo: node pruebas/catalogo.js

const assert = require("node:assert");
const catalogo = require("../src/dominio/catalogo");
const { contarServicios, listarCatalogo, profundidad } = require("../src/dominio/recorridos");

console.log("=== Catálogo original ===");
listarCatalogo(catalogo);
console.log("\nServicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

assert.strictEqual(contarServicios(catalogo), 9);
assert.strictEqual(profundidad(catalogo), 3);

// Se agrega una subcategoría nueva dentro de "Especializada".
// Las funciones no se tocan: se actualizan solas.
const consultas = catalogo.subcategorias[0];
const especializada = consultas.subcategorias[0];

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen de ojos", precio: 95000 }],
    subcategorias: []
});

console.log("\n=== Después de agregar Oftalmología ===");
listarCatalogo(catalogo);
console.log("\nServicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

assert.strictEqual(contarServicios(catalogo), 10);
assert.strictEqual(profundidad(catalogo), 4);

console.log("\n✔ Las tres funciones se actualizaron sin cambiar su código");