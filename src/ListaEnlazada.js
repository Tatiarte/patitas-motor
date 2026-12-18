// Este archivo pertenece a los MINIRETOS 2 y 3 del día 1. Lo creé dentro de la carpeta src/
// para la lista enlazada que guarda el historial clínico de cada mascota.
//
// - Mini Reto 2: propiedades cabeza, cola y tamanio; agregarAlInicio y agregarAlFinal en
//   O(1) (sin ciclos), recorrer(callback), aArreglo(), estaVacia() y obtenerTamanio().
// - Mini Reto 3: buscar(condicion), insertarDespuesDe(condicion, dato) y
//   eliminar(condicion), cuidando los casos borde de cabeza, cola y lista vacía. O(n)
// - Mini Reto 11 (día 3): versiones recursivas tamanioRecursivo(), costoTotalRecursivo()
//   y buscarRecursivo(condicion), cada una con una función auxiliar que recibe un nodo;
//   imprimirAlReves(), que usa la pila de llamadas para mostrar el historial del más
//   reciente al más antiguo; y costoTotal(), la versión iterativa para comparar.
// La usan RegistroClinico (Mini Reto 4) y, a través de él, Editor y simulacion.
// Se prueba en: node pruebas/lista.js (reto 2), node pruebas/eliminar.js (reto 3) y
// node pruebas/recursiva.js (reto 11)
//
// Mis notas:
// Este archivo lo cree porque aquí registre la clase class ListaEnlazada y agregue los diferentes métodos
// Recuerda repasar nuevamente los condicionales en estos casos y el ciclo while para que comiences a aprender a construir el
// código desde cero.

const Nodo = require("./Nodo");

// this.cabeza = null: todavía no existe un primer nodo.
//this.cola = null: tampoco existe un último nodo.
//this.tamanio = 0: la lista comienza sin elementos.
class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    //construcción del método
    // 1. Creamos un nodo nuevo.
    // 2. Si la lista está vacía, cabeza y cola apuntan al nuevo nodo.
    // 3. Si ya hay nodos, el nuevo apunta a la antigua cabeza.
    // 4. Actualizamos la cabeza.
    // 5. Aumentamos el tamaño.
    // pregunta para Tati, nuevoNodo.siguiente = this.cabeza; ¿por qué ejecutar esta línea antes de actualizar this.cabeza = nuevoNodo?
    // Porque el método revisa si hay nodos para que el nuevo que se vaya a agregar apunte a la antigua cabeza
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    // Esto es un método
    // this.cola.siguiente = nuevoNodo; --> conecta el último nodo actual con el nuevo
    //this.cola = nuevoNodo; --> actualiza la referencia cola para que apunte al nuevo último nodo
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    // Esto también es un método
    // Obtener tamanio
    obtenerTamanio() {
        return this.tamanio;
    }


    // Método recorrer(callback): callback es una función que le entregamos a otro método para que este la ejecute cuando
    // corresponda, en este caso quiero que recorrer() visite cada nodo y ejecute una función sobre su dato
    // Qué hace cada instrucción?
    // 1. let actual = this.cabeza: comenzamos desde el primer nodo.
    // 2. while (actual !== null): seguimos mientras exista un nodo.
    // 3. callback(actual.dato): ejecutamos la función que nos entregaron, usando el dato del nodo actual.
    /// 4. actual = actual.siguiente: avanzamos al siguiente nodo.
    // Tati, fijate que usamos actual y no modificamos this.cabeza. Así conservamos la referencia al primer nodo.

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // La idea de este método es que me arroje un arreglo: [
    //  "Consulta inicial",
    //  "Vacunación",
    //  "Control de peso",
    //  "Limpieza dental"
    //  ]
    // Para entender este método: Aquí estamos reutilizando recorrer().- Creamos un arreglo vacío. - Recorremos cada nodo.
    //- Por cada dato, usamos push() para agregarlo al arreglo.- Finalmente, devolvemos el arreglo.
    aArreglo() {
        const arreglo = [];

        this.recorrer((dato) => {
            arreglo.push(dato);
        });

        return arreglo;
    }


    //Mini Reto 3 

    // buscar(condicion): condicion es una función que recibe un dato y devuelve true o false.
    // Recorremos la lista y devolvemos el primer dato que cumpla; si ninguno cumple, null.
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }


    // insertarDespuesDe(condicion, dato): inserta un nodo nuevo después del primer nodo que cumpla la condición.
    // Devuelve true si insertó y false si no encontró ningún nodo que cumpla.
    // OJO con el orden: primero el nuevo apunta al siguiente del actual y SOLO después el actual
    // apunta al nuevo. Si lo hacemos al revés, perdemos el resto de la cadena.
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
        }

        if (actual === null) {
            return false; // lista vacía o ningún nodo cumple
        }

        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        // Si el nodo encontrado era la cola, el nuevo pasa a ser la cola
        if (actual === this.cola) {
            this.cola = nuevoNodo;
        }

        this.tamanio++;
        return true;
    }

    // eliminar(condicion): elimina el primer nodo que cumpla la condición y devuelve su dato.
    // Si no existe ninguno (o la lista está vacía), no modifica nada y devuelve null.
    // Usamos dos referencias: "anterior" (el nodo previo) y "actual" (el nodo candidato).
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }

        if (actual === null) {
            return null; // lista vacía o ningún nodo cumple
        }

        if (anterior === null) {
            // Eliminar la cabeza
            this.cabeza = actual.siguiente;
        } else {
            // Eliminar un nodo intermedio o la cola
            anterior.siguiente = actual.siguiente;
        }

        // Si eliminamos la cola, la nueva cola es el anterior (o null si quedó vacía)
        if (actual === this.cola) {
            this.cola = anterior;
        }

        this.tamanio--;
        return actual.dato;
    }

    // ---------------------------------------------------------------------------
    // Mini Reto 11 (día 3): "El historial recursivo"
    //
    // Idea del líder técnico: una lista enlazada también es recursiva, porque es un nodo
    // seguido de otra lista más pequeña (la que empieza en nodo.siguiente).
    // Cada método público llama a una función auxiliar que recibe un nodo:
    // - Caso base: nodo === null (llegamos al final de la lista).
    // - Reducción: llamar a la auxiliar con nodo.siguiente (una lista un nodo más corta).
    // - Combinación: juntar el dato del nodo actual con lo que devolvió esa llamada.
    // Cada llamada queda esperando en la pila de llamadas hasta que la siguiente regresa,
    // así que la memoria es O(n): con listas muy largas aparece
    // "RangeError: Maximum call stack size exceeded" (ver la bitácora del Mini Reto 11).

    // Versión iterativa del costo total, para comparar con costoTotalRecursivo().
    // Tiempo O(n), memoria O(1). Supone que cada dato es una atención con costo.
    costoTotal() {
        let total = 0;

        this.recorrer((atencion) => {
            total += atencion.costo;
        });

        return total;
    }

    // Cuenta los nodos recorriéndolos de forma recursiva (no usa this.tamanio).
    // Tiempo O(n), memoria O(n) por la pila de llamadas.
    tamanioRecursivo() {
        return this.contarDesde(this.cabeza);
    }

    // Auxiliar: cuántos nodos hay desde "nodo" hasta el final.
    contarDesde(nodo) {
        if (nodo === null) {
            return 0; // caso base: una lista vacía tiene 0 nodos
        }

        return 1 + this.contarDesde(nodo.siguiente); // este nodo + el resto
    }

    // Suma el costo de todas las atenciones de forma recursiva.
    // Tiempo O(n), memoria O(n).
    costoTotalRecursivo() {
        return this.sumarCostosDesde(this.cabeza);
    }

    // Auxiliar: suma de los costos desde "nodo" hasta el final.
    sumarCostosDesde(nodo) {
        if (nodo === null) {
            return 0; // caso base: no hay atenciones que sumar
        }

        return nodo.dato.costo + this.sumarCostosDesde(nodo.siguiente);
    }

    // Devuelve el primer dato que cumple la condición, o null. Igual que buscar(), pero
    // recursivo. Tiempo O(n), memoria O(n) en el peor caso (O(k) si lo encuentra en el
    // nodo k, porque deja de llamar en cuanto lo encuentra).
    buscarRecursivo(condicion) {
        return this.buscarDesde(this.cabeza, condicion);
    }

    // Auxiliar: busca desde "nodo" hasta el final.
    buscarDesde(nodo, condicion) {
        if (nodo === null) {
            return null; // caso base: llegamos al final sin encontrarlo
        }

        if (condicion(nodo.dato)) {
            return nodo.dato; // segundo caso base: lo encontramos, no seguimos
        }

        return this.buscarDesde(nodo.siguiente, condicion);
    }

    // Muestra el historial del más reciente al más antiguo SIN arreglos ni pilas explícitas.
    // El truco está en el orden: primero se llama con el siguiente y DESPUÉS se muestra el
    // dato actual. Así ningún nodo se muestra hasta que todos los que vienen después ya se
    // mostraron. La pila de llamadas guarda los nodos pendientes y los "devuelve" en orden
    // inverso (LIFO), igual que haría una Pila.
    // mostrar es opcional: por defecto usa console.log, y en las pruebas se le puede pasar
    // otra función (por ejemplo, para formatear o para guardar lo que se mostró).
    // Tiempo O(n), memoria O(n).
    imprimirAlReves(mostrar = console.log) {
        this.imprimirAlRevesDesde(this.cabeza, mostrar);
    }

    // Auxiliar: muestra al revés desde "nodo" hasta el final.
    imprimirAlRevesDesde(nodo, mostrar) {
        if (nodo === null) {
            return; // caso base: no hay nada que mostrar
        }

        this.imprimirAlRevesDesde(nodo.siguiente, mostrar); // primero el resto de la lista
        mostrar(nodo.dato);                                 // después este nodo
    }

}
module.exports = ListaEnlazada;
