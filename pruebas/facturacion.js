// Este archivo pertenece al MINIRETO 10 del día 3 ("Rutas y paquetes"). Lo creé dentro
// de la carpeta pruebas/ para probar las funciones de src/facturacion.js con el catálogo
// original del Mini Reto 9.
//
// Qué prueba:
// 1. buscarServicio: un servicio del primer nivel, uno del nivel más profundo y uno que
//    no existe. Además comprueba con un "catálogo espía" que la búsqueda se detiene en
//    cuanto encuentra el servicio (no visita las categorías que vienen después).
// 2. rutaDeServicio: los mismos tres casos; "Gata" devuelve la ruta completa y
//    "Peluquería" devuelve null.
// 3. precioPaquete: una categoría del primer nivel (Vacunas), una del nivel más profundo
//    (Esterilización), Cirugías (debe dar 702.000) y una categoría vacía (debe dar 0).
// 4. serviciosEnRango: un rango que solo cae en el primer nivel, uno que solo cae en el
//    nivel más profundo, uno sin resultados y el rango 80.000–150.000 (cinco servicios).
// 5. El error del descuento repetido: una versión INCORRECTA, escrita aquí a propósito,
//    que aplica el 10 % en cada llamada recursiva, para comparar los números con la
//    versión correcta (el análisis está en la bitácora).
//
// Cada prueba usa assert: si algo falla, el programa se detiene con un error.
// Para ejecutarlo: node pruebas/facturacion.js

const assert = require("node:assert");
const catalogo = require("../src/dominio/catalogo");
const {
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/facturacion");

const [consultas, cirugias, vacunas] = catalogo.subcategorias;
const esterilizacion = cirugias.subcategorias[0];

const pesos = (valor) => "$" + valor.toLocaleString("es-CO");
const nombres = (servicios) => servicios.map((servicio) => servicio.nombre);

// Crea una copia del catálogo que anota en "visitadas" el nombre de cada categoría
// cuya lista de servicios se lee. Sirve para saber hasta dónde llegó la búsqueda.
function espiar(categoria, visitadas) {
    const copia = {
        nombre: categoria.nombre,
        subcategorias: categoria.subcategorias.map((sub) => espiar(sub, visitadas))
    };

    Object.defineProperty(copia, "servicios", {
        get() {
            visitadas.push(categoria.nombre);
            return categoria.servicios;
        }
    });

    return copia;
}

// ---------------------------------------------------------------------------
console.log("=== 1. buscarServicio ===");

const consultaGeneral = buscarServicio(catalogo, "Consulta general");
const gata = buscarServicio(catalogo, "Gata");
const peluqueria = buscarServicio(catalogo, "Peluquería");

console.log("Primer nivel  (Consulta general):", consultaGeneral);
console.log("Más profundo  (Gata):", gata);
console.log("No existe     (Peluquería):", peluqueria);

assert.deepStrictEqual(consultaGeneral, { nombre: "Consulta general", precio: 60000 });
assert.deepStrictEqual(gata, { nombre: "Gata", precio: 280000 });
assert.strictEqual(peluqueria, null);

// Retorno temprano: Dermatología está en Consultas › Especializada, así que la búsqueda
// no debería mirar Cirugías ni Vacunas.
const visitadas = [];
buscarServicio(espiar(catalogo, visitadas), "Dermatología");
console.log("Categorías visitadas para encontrar Dermatología:", visitadas);
assert.deepStrictEqual(visitadas, ["Patitas", "Consultas", "Especializada"]);

// Si no existe, sí tiene que recorrer todas las categorías: Patitas, Consultas,
// Especializada, Cirugías, Esterilización, Limpieza dental y Vacunas (7 en total).
const visitadasSinExito = [];
buscarServicio(espiar(catalogo, visitadasSinExito), "Peluquería");
console.log("Categorías visitadas buscando Peluquería:", visitadasSinExito.length);
assert.strictEqual(visitadasSinExito.length, 7);

console.log("✔ buscarServicio encuentra, devuelve null si no existe y se detiene al encontrar");

// ---------------------------------------------------------------------------
console.log("\n=== 2. rutaDeServicio ===");

const rutaConsulta = rutaDeServicio(catalogo, "Consulta general");
const rutaGata = rutaDeServicio(catalogo, "Gata");
const rutaPeluqueria = rutaDeServicio(catalogo, "Peluquería");

console.log("Primer nivel  (Consulta general):", rutaConsulta.join(" › "));
console.log("Más profundo  (Gata):", rutaGata.join(" › "));
console.log("No existe     (Peluquería):", rutaPeluqueria);

assert.deepStrictEqual(rutaConsulta, ["Patitas", "Consultas", "Consulta general"]);
assert.deepStrictEqual(rutaGata, ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.strictEqual(rutaPeluqueria, null);

console.log("✔ rutaDeServicio devuelve la ruta completa o null");

// ---------------------------------------------------------------------------
console.log("\n=== 3. precioPaquete (10 % de descuento una sola vez) ===");

const categoriaVacia = { nombre: "Sin servicios", servicios: [], subcategorias: [] };

const casosPaquete = [
    { categoria: vacunas, suma: 130000, paquete: 117000 },        // primer nivel
    { categoria: esterilizacion, suma: 630000, paquete: 567000 }, // nivel más profundo
    { categoria: cirugias, suma: 780000, paquete: 702000 },       // criterio del reto
    { categoria: catalogo, suma: 1300000, paquete: 1170000 },     // catálogo completo
    { categoria: categoriaVacia, suma: 0, paquete: 0 }            // caso borde
];

for (const { categoria, suma, paquete } of casosPaquete) {
    const total = sumarServicios(categoria);
    const precio = precioPaquete(categoria);

    console.log(`${categoria.nombre}: suma ${pesos(total)} → paquete ${pesos(precio)}`);

    assert.strictEqual(total, suma);
    assert.strictEqual(precio, paquete);
}

console.log("✔ precioPaquete de Cirugías es $702.000 (780.000 con 10 % de descuento)");

// ---------------------------------------------------------------------------
console.log("\n=== 4. serviciosEnRango ===");

const enRangoPrimerNivel = serviciosEnRango(catalogo, 40000, 50000);
const enRangoProfundo = serviciosEnRango(catalogo, 250000, 400000);
const enRangoVacio = serviciosEnRango(catalogo, 1, 1000);
const enRangoCriterio = serviciosEnRango(catalogo, 80000, 150000);

console.log("Primer nivel  (40.000–50.000):", nombres(enRangoPrimerNivel));
console.log("Más profundo  (250.000–400.000):", nombres(enRangoProfundo));
console.log("Sin resultados (1–1.000):", nombres(enRangoVacio));
console.log("Criterio      (80.000–150.000):", nombres(enRangoCriterio));

assert.deepStrictEqual(nombres(enRangoPrimerNivel), ["Rabia"]);
assert.deepStrictEqual(nombres(enRangoProfundo), ["Gata", "Perra"]);
assert.deepStrictEqual(enRangoVacio, []);
assert.deepStrictEqual(nombres(enRangoCriterio), [
    "Consulta a domicilio",
    "Dermatología",
    "Cardiología",
    "Con anestesia",
    "Triple felina"
]);
assert.deepStrictEqual(serviciosEnRango(categoriaVacia, 0, 1000000), []);

console.log("✔ serviciosEnRango(catalogo, 80000, 150000) devuelve los cinco servicios correctos");

// ---------------------------------------------------------------------------
console.log("\n=== 5. El error del descuento repetido ===");

// VERSIÓN INCORRECTA, a propósito: aplica el descuento dentro de la recursión, así que
// cada nivel vuelve a descontar el 10 % sobre lo que ya venía descontado.
function precioPaqueteIncorrecto(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += precioPaqueteIncorrecto(subcategoria);
    }

    return Math.round(total * 0.9); // ❌ el descuento se aplica en cada llamada
}

for (const categoria of [vacunas, cirugias, consultas, catalogo]) {
    const correcto = precioPaquete(categoria);
    const incorrecto = precioPaqueteIncorrecto(categoria);

    console.log(
        `${categoria.nombre}: correcto ${pesos(correcto)} | incorrecto ${pesos(incorrecto)}` +
        ` | diferencia ${pesos(correcto - incorrecto)}`
    );
}

// Vacunas no tiene subcategorías: ahí el error no se nota (una sola llamada).
assert.strictEqual(precioPaqueteIncorrecto(vacunas), precioPaquete(vacunas));
// Cirugías tiene dos niveles: el error ya cambia el resultado.
assert.strictEqual(precioPaqueteIncorrecto(cirugias), 631800);

console.log("✔ Con subcategorías, la versión incorrecta cobra de menos");
