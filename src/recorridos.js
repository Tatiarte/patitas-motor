// Este archivo pertenece al MINIRETO 9 del día 3. Lo creé dentro de la carpeta src/
// para guardar las tres funciones recursivas que recorren el catálogo.
//
// En las tres, el caso base es implícito: una categoría sin subcategorías hace que el
// for...of no se ejecute y la función termina sin más llamadas.
// Ninguna usa ciclos anidados de profundidad fija: la recursión recorre cualquier nivel.
//
// - contarServicios(categoria): cuenta los servicios de la categoría y de todas sus
//   subcategorías.
// - listarCatalogo(categoria, nivel): imprime el catálogo con sangría según el nivel.
// - profundidad(categoria): devuelve cuántos niveles tiene. La categoría raíz cuenta
//   como el nivel 1.

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    console.log(" ".repeat(nivel * 2) + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(
            " ".repeat((nivel + 1) * 2) +
            `- ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let maxSubcategorias = 0;

    for (const subcategoria of categoria.subcategorias) {
        maxSubcategorias = Math.max(maxSubcategorias, profundidad(subcategoria));
    }

    return 1 + maxSubcategorias;
}

module.exports = { contarServicios, listarCatalogo, profundidad };