// Este archivo pertenece al MINIRETO 2 del día 1 ("El historial clínico como lista").
// Lo creé dentro de la carpeta pruebas/ para probar la clase ListaEnlazada.
//
// Qué hace:
// 1. Pruebas básicas: estaVacia, agregarAlFinal, agregarAlInicio, obtenerTamanio,
//    recorrer(callback) y aArreglo, imprimiendo cabeza, cola y tamaño.
// 2. Los seis casos dibujados en la bitácora (agregar al inicio y al final en una lista
//    vacía, con un nodo y con varios), verificando con assert cabeza, cola, tamanio
//    y el orden de los datos. Cada caso correcto imprime una línea con ✔.
// Para ejecutarlo: node pruebas/lista.js
//
// Mis notas:
// Este archivo lo creamos porque aquí guardamos las pruebas del MINIRETO 2 del día 1 donde probamos diferentes métodos 
// tales como estaVacia, AgregarInicio y AgregarFinal, obtenerTamanio, recorrer(callback) y aArreglo.
// Pendiente: hacer resumen y probar en otros escenarios cómo implementar estos métodos a listas para que me quede bien clairitico

const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const lista = new ListaEnlazada();

console.log("¿Está vacía al crearla?", lista.estaVacia());


lista.agregarAlFinal("Vacunación");

console.log("¿Está vacía después de agregar?", lista.estaVacia());
console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Lo anterior debe imprimir true, false, Vacunación, Vacunación, 1 --> primera prueba empieza vacía, recibe un nodo al final,
// Actualiza correctamente cabeza y cola y finalmente registra que tiene un elemento.


lista.agregarAlFinal("Control de peso");
lista.agregarAlFinal("Limpieza dental");

console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// Lo anterior debe imprimir cabeza: Vacunación, cola: Limpieza dental, tamaño 3
// Tati como puedes ver cabeza sigue apuntando a Vacunación porque lo que hicimos fue agregar nodos al final


lista.agregarAlInicio("Consulta inicial");

console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());

// lo anterior es que estoy haciendo las pruebas que registre en la bitácora pero agregando nodo al inicio, debe pasar que 
// cambia la referencia del nodo al inicio pero no al final: el resultado es cabeza: consulta inicial, cola: Limpieza dental
// y tamaño: 4




console.log("Recorrido de la lista:");

lista.recorrer((dato) => {
    console.log(dato);
});


// lo anterior quiere decir que aplique recorrer(callback) como método de la clase en ListaEnlazable.js e imprimimos aquí con el console.log anterior
// debe imprimir esto: Recorrido de la lista: Consulta inicial, Vacunación, Control de peso, Limpieza dental


console.log("Lista convertida en arreglo:");
console.log(lista.aArreglo());

// lo anterior quiere decir que aplique un arreglo, como los que vimos la semana pasada: 
// Tati, observa que aquí he vuelto a utilizar recorrer() y lo usé dentro del aArreglo(), así no tengo que volver
// a escribir todo el while, es bueno hacer esto porque así reutilizo el código, esto facilita el mantenimiento entonces
// intenta usarlo siempre que puedas como buena practica.

//  [
//   'Consulta inicial',
//   'Vacunación',
//   'Control de peso',
//   'Limpieza dental'
//  ]

//AQUI EMPIEZA LA ULTIMA PARTE DEL MINIRETO 2 DEL DIA 1 - LAS 6 PRUEBAS DE ACEPTACIÓN QUE REGISTRE EN LA BITÁCORA

const assert = require("node:assert");

function verificar(nombre, lista, esperado) {
    const arreglo = lista.aArreglo();

    assert.deepStrictEqual(arreglo, esperado);
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
    assert.strictEqual(lista.obtenerTamanio(), esperado.length);

    console.log(`✔ ${nombre}`, arreglo, "| tamaño:", lista.obtenerTamanio());
}

// CASO 1: Inicio, lista vacía
const lista1 = new ListaEnlazada();
lista1.agregarAlInicio("A");
verificar("CASO 1 - Inicio, lista vacía", lista1, ["A"]);

// CASO 2: Inicio, un nodo
const lista2 = new ListaEnlazada();
lista2.agregarAlFinal("A");
lista2.agregarAlInicio("B");
verificar("CASO 2 - Inicio, un nodo", lista2, ["B", "A"]);

// CASO 3: Inicio, varios nodos
const lista3 = new ListaEnlazada();
["A", "B", "C"].forEach((d) => lista3.agregarAlFinal(d));
lista3.agregarAlInicio("D");
verificar("CASO 3 - Inicio, varios nodos", lista3, ["D", "A", "B", "C"]);

// CASO 4: Final, lista vacía
const lista4 = new ListaEnlazada();
lista4.agregarAlFinal("A");
verificar("CASO 4 - Final, lista vacía", lista4, ["A"]);

// CASO 5: Final, un nodo
const lista5 = new ListaEnlazada();
lista5.agregarAlFinal("A");
lista5.agregarAlFinal("B");
verificar("CASO 5 - Final, un nodo", lista5, ["A", "B"]);

// CASO 6: Final, varios nodos
const lista6 = new ListaEnlazada();
["A", "B", "C"].forEach((d) => lista6.agregarAlFinal(d));
lista6.agregarAlFinal("D");
verificar("CASO 6 - Final, varios nodos", lista6, ["A", "B", "C", "D"]);
