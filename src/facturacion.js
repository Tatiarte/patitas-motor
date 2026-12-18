// Este archivo pertenece al MINIRETO 10 del día 3 ("Rutas y paquetes"). Lo creé dentro
// de la carpeta src/ para las funciones recursivas que necesita el software de facturación.
//
// Contexto: no basta con saber el precio de "Gata"; facturación necesita saber dónde está
// cada servicio (Cirugías › Esterilización › Gata). Además la clínica vende paquetes: un
// paquete completo de una categoría incluye todos sus servicios y subcategorías, con un
// 10 % de descuento sobre el total.
//
// Todas las funciones reciben una categoría con la forma del catálogo del Mini Reto 9
// (nombre, servicios y subcategorias), así que sirven para el catálogo completo o para
// cualquier rama, a cualquier profundidad.
//
// - buscarServicio(categoria, nombre): devuelve el servicio ({ nombre, precio }) o null.
//   Usa retorno temprano: en cuanto lo encuentra deja de recorrer. O(n) en el peor caso.
// - rutaDeServicio(categoria, nombre): devuelve un arreglo con la ruta completa, por
//   ejemplo ["Patitas", "Cirugías", "Esterilización", "Gata"], o null si no existe.
//   También se detiene en cuanto encuentra el servicio. O(n · p), con p la profundidad,
//   por las copias de la ruta al volver de cada nivel.
// - precioPaquete(categoria): suma recursivamente todos los servicios (con la función
//   auxiliar sumarServicios) y aplica el 10 % de descuento UNA sola vez, al final. O(n)
// - serviciosEnRango(categoria, min, max): devuelve todos los servicios con precio entre
//   min y max (ambos incluidos), en cualquier nivel. O(n)
//
// n es la cantidad de categorías y servicios: cada uno se visita como máximo una vez.
// Ninguna función modifica el catálogo.
//
// Para probarlo: node pruebas/facturacion.js

const DESCUENTO_PAQUETE = 0.10;

// Caso base implícito: si la categoría no tiene el servicio y no tiene subcategorías,
// el for...of no se ejecuta y se devuelve null.
// Reducción: buscar en cada subcategoría.
// Combinación: devolver el primer resultado que no sea null (sin revisar las demás ramas).
function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio; // retorno temprano: lo encontramos en esta categoría
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado; // retorno temprano: no seguimos con las otras ramas
        }
    }

    return null;
}

// Igual que buscarServicio, pero en vez del servicio devuelve el camino hasta él.
// Caso base: el servicio está en esta categoría → [nombre de la categoría, nombre del servicio].
// Reducción: pedirle la ruta a cada subcategoría.
// Combinación: si una subcategoría devuelve una ruta, se le antepone el nombre de esta
// categoría. Así la ruta se arma de adentro hacia afuera mientras las llamadas regresan.
function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

// Función auxiliar recursiva: solo suma precios, NO aplica descuentos.
// Caso base implícito: sin subcategorías devuelve la suma de sus propios servicios.
// Reducción: sumar cada subcategoría. Combinación: sumar todo.
function sumarServicios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
}

// Función principal: NO es recursiva. Llama una vez a la auxiliar y aplica el descuento
// una sola vez, al final. Si el descuento estuviera dentro de sumarServicios se aplicaría
// en cada nivel (ver la bitácora del Mini Reto 10).
// Math.round evita decimales raros de la multiplicación con 0.9.
function precioPaquete(categoria) {
    const total = sumarServicios(categoria);
    return Math.round(total * (1 - DESCUENTO_PAQUETE));
}

// Caso base implícito: sin subcategorías devuelve los servicios propios que están en el rango.
// Reducción: pedirle a cada subcategoría sus servicios en rango.
// Combinación: juntar en un solo arreglo los propios y los de todas las subcategorías.
// Aquí no hay retorno temprano: hay que revisar todo el catálogo para no dejar ninguno.
function serviciosEnRango(categoria, min, max) {
    const resultado = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultado.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        resultado.push(...serviciosEnRango(subcategoria, min, max));
    }

    return resultado;
}

module.exports = {
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
};
