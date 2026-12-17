# Patitas-Motor

Motor de historial clínico para la clínica veterinaria Patitas. Cada atención
médica se guarda como un nodo que apunta a la siguiente, formando una lista
enlazada construida desde cero en JavaScript. Sobre la misma base de nodos se
construye también la cola de turnos de la sala de espera.

## Estado actual

- **Mini Reto 1:** atenciones de Lola (gata de 4 años) como nodos enlazados
  manualmente, recorridas con un ciclo `while` y con el costo total del historial.
- **Mini Reto 2:** clase `ListaEnlazada` con referencias a `cabeza` y `cola`,
  inserción al inicio y al final en O(1), recorrido con callback y seis casos
  de prueba verificados con `assert`.
  - **Mini Reto 3:** `buscar`, `insertarDespuesDe` y `eliminar` en `ListaEnlazada`,
  con recorrido usando nodo anterior y actual, y pruebas de casos borde
  (lista vacía, único nodo, cabeza, cola, dato inexistente e inserción
  después de la cola).
- **Mini Reto 4 (v0.1):** clase `RegistroClinico` (un `Map` con un historial por
  mascota, usando composición con `ListaEnlazada`), reporte de historiales de
  Lola, Toby y Mía con número de atenciones, costo total y última vacunación,
  y tabla comparativa entre lista enlazada y arreglo.
- **Mini Reto 5:** clase `Cola` (FIFO) para la sala de espera, reutilizando
  `Nodo`, y comparación de rendimiento contra un arreglo con `shift()`.

## Requisitos

- Node.js
- Git


## Estructura

```
patitas-motor/
├── src/
│   ├── Nodo.js             # Clase Nodo (dato y siguiente)
│   ├── ListaEnlazada.js    # Lista con cabeza, cola y tamanio
│   ├── Cola.js             # Cola FIFO con frente, final y cantidad
│   ├── RegistroClinico.js  # Un historial (ListaEnlazada) por mascota
│   └── reporte.js          # Reporte de historiales de las mascotas
├── pruebas/
│   ├── nodos.js            # Mini Reto 1: tres atenciones enlazadas a mano
│   ├── lista.js            # Mini Reto 2: pruebas y seis casos de aceptación
│   ├── eliminar.js         # Mini Reto 3: casos borde de eliminar e insertar
│   ├── cola.js             # Mini Reto 5: turnos de la sala de espera
│   └── comparacion.js      # Cola enlazada vs arreglo con 100.000 turnos
├── bitacora.md             # Diagramas, análisis y complejidad
└── README.md
```

## Cómo ejecutarlo

Desde la carpeta raíz del proyecto:

```
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/eliminar.js
node pruebas/cola.js
node pruebas/comparacion.js
```

## Resultados esperados

**`nodos.js`:** las tres atenciones en orden cronológico (vacunación, control
de peso y limpieza dental) y el costo total del historial: $275.000.

**`lista.js`:** primero las pruebas básicas de la lista y el recorrido
`Consulta inicial → Vacunación → Control de peso → Limpieza dental`. Después
corren los seis casos de aceptación; cada uno imprime una línea con ✔ si
`cabeza`, `cola`, `tamanio` y el orden de los datos son correctos. Si algo
falla, `assert` detiene la ejecución con un error.

**`eliminar.js`:** nueve pruebas, cada una con ✔ si `cabeza`, `cola`,
`tamanio` y el orden de los datos son correctos: las seis de casos borde y tres
extra (eliminar un nodo intermedio, insertar en el medio e insertar sin
coincidencia).

**`reporte.js`:** muestra el historial de cada mascota en orden cronológico, su
número de atenciones, su costo total (Lola $275.000, Toby $265.000, Mía $280.000)
y su última vacunación o "sin registro" (Mía).

**`cola.js`:** encola cinco turnos (Lola, Toby, Mía, Max y Luna), atiende
primero a Lola y luego desencola los demás en orden de llegada. Al final la
cola queda vacía: `frente` y `final` en `null` y `desencolar()` devuelve `null`.

**`comparacion.js`:** imprime en milisegundos el tiempo de encolar y de
desencolar 100.000 turnos, con la cola enlazada y con un arreglo que usa
`shift()`. Los tiempos varían según el equipo.

## Clases y métodos

### `Nodo`

| Propiedad | Descripción |
| --- | --- |
| `dato` | La información guardada (por ejemplo, una atención) |
| `siguiente` | Referencia al siguiente nodo; empieza en `null` |

### `ListaEnlazada`

Propiedades: `cabeza`, `cola`, `tamanio`.

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `estaVacia()` | Indica si no hay nodos | O(1) |
| `agregarAlInicio(dato)` | Agrega un nodo antes de la cabeza | O(1) |
| `agregarAlFinal(dato)` | Agrega un nodo después de la cola | O(1) |
| `obtenerTamanio()` | Devuelve la cantidad de nodos | O(1) |
| `recorrer(callback)` | Ejecuta una función por cada dato | O(n) |
| `aArreglo()` | Devuelve los datos en un arreglo | O(n) |
| `buscar(condicion)` | Devuelve el primer dato que cumple la condición, o `null` | O(n) |
| `insertarDespuesDe(condicion, dato)` | Inserta después del primer nodo que cumple; `true`/`false` | O(n) |
| `eliminar(condicion)` | Elimina el primer nodo que cumple y devuelve su dato, o `null` | O(n) |

### `Cola`

Propiedades: `frente`, `final`, `cantidad`.

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `encolar(dato)` | Agrega un elemento al final de la cola | O(1) |
| `desencolar()` | Retira y devuelve el primero (`null` si está vacía) | O(1) |
| `verFrente()` | Consulta el primero sin retirarlo | O(1) |
| `estaVacia()` | Indica si la cola está vacía | O(1) |
| `tamanio()` | Devuelve la cantidad de elementos | O(1) |

### `RegistroClinico`

Propiedad: `historiales` (un `Map` con el nombre de la mascota como clave y una
`ListaEnlazada` como valor).

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `registrarAtencion(mascota, atencion)` | Crea el historial si no existe y agrega la atención al final | O(1) |
| `obtenerHistorial(mascota)` | Devuelve la lista de la mascota, o `null` | O(1) |
| `obtenerMascotas()` | Devuelve los nombres registrados | O(m), con m mascotas |

## Conceptos practicados

- Clases en JavaScript (`class`, `constructor`, `this`)
- `module.exports` y `require`
- Referencias entre objetos
- Recorrido con `while (actual !== null)`
- Referencias a `cabeza` y `cola` para insertar en tiempo constante
- Funciones como parámetros (callbacks)
- Análisis de complejidad (O(1) y O(n))
- Principio FIFO con una cola enlazada
- Medición de tiempos con `performance.now()`
- Pruebas con `assert`
- Recorrido con nodo anterior y nodo actual
- Casos borde: cabeza, cola y lista vacía
- Composición de clases (`RegistroClinico` usa `ListaEnlazada`)
- `Map` como índice de historiales
- Comparación de complejidad entre lista enlazada y arreglo


## Bitácora

Los diagramas de nodos y flechas, el análisis del enlace perdido, los dibujos
de los seis casos de inserción y de los tres casos de eliminación, la complejidad
de cada método, la tabla comparativa entre lista enlazada y arreglo y la
limitación de `buscar` están en [`bitacora.md`](bitacora.md).