# Patitas-Motor

Motor de historial clínico para la clínica veterinaria Patitas. Cada atención
médica se guarda como un nodo que apunta a la siguiente, formando una lista
enlazada construida desde cero en JavaScript. Sobre la misma base de nodos se
construyen también la cola de turnos de la sala de espera, la recepción con
prioridad para urgencias y la pila que permite deshacer y rehacer cambios en
los historiales. El catálogo de servicios, anidado en categorías y
subcategorías, se recorre con funciones recursivas.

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
  `Nodo`, y comparación de rendimiento contra un arreglo con `push` y `shift()`
  usando 100.000 turnos.
- **Mini Reto 6:** clase `Recepcion` con dos colas (urgencias y generales) y
  simulación de la mañana del sábado con un solo consultorio, que calcula el
  orden de atención, la espera de cada mascota y los promedios por tipo.
- **Mini Reto 7:** clase `Pila` (LIFO) construida con nodos y clase `Editor`,
  que envuelve al `RegistroClinico` y permite deshacer y rehacer usando dos
  pilas de acciones reversibles.
- **Mini Reto 8 (v0.2):** simulación completa de la mañana del sábado que integra
  `Recepcion`, `Editor`, `RegistroClinico` y `ListaEnlazada`: cada atención
  terminada queda en el historial de su mascota, un error de registro se corrige
  con deshacer, y llamar al siguiente con la sala vacía muestra un aviso sin fallar.
- **Mini Reto 9:** catálogo de servicios anidado (categorías con servicios y
  subcategorías) y tres funciones recursivas que lo recorren a cualquier
  profundidad: `contarServicios`, `listarCatalogo` y `profundidad`.
- **Mini Reto 10:** funciones recursivas para facturación: `buscarServicio` (con
  retorno temprano), `rutaDeServicio` (por ejemplo, Patitas › Cirugías ›
  Esterilización › Gata), `precioPaquete` (suma recursiva y 10 % de descuento
  aplicado una sola vez) y `serviciosEnRango`.
- **Mini Reto 11:** versiones recursivas de la lista enlazada (`tamanioRecursivo`,
  `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves`), comparadas con sus
  versiones iterativas, y prueba con 100.000 atenciones que muestra el desbordamiento
  de la pila de llamadas (`RangeError`).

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
│   ├── Pila.js             # Pila LIFO con tope y cantidad
│   ├── RegistroClinico.js  # Un historial (ListaEnlazada) por mascota
│   ├── Editor.js           # Deshacer y rehacer sobre el RegistroClinico
│   ├── reporte.js          # Reporte de historiales de las mascotas
│   ├── Recepcion.js        # Dos colas: urgencias y generales
│   ├── simulacion.js       # Simulación integrada de la mañana del sábado
│   ├── catalogo.js         # Catálogo de servicios (categorías anidadas)
│   ├── recorridos.js       # Funciones recursivas sobre el catálogo
│   └── facturacion.js      # Búsqueda, rutas, paquetes y rangos de precio
├── pruebas/
│   ├── nodos.js            # Mini Reto 1: tres atenciones enlazadas a mano
│   ├── lista.js            # Mini Reto 2: pruebas y seis casos de aceptación
│   ├── eliminar.js         # Mini Reto 3: casos borde de eliminar e insertar
│   ├── cola.js             # Mini Reto 5: turnos de la sala de espera
│   ├── comparacion.js      # Cola enlazada vs arreglo con 100.000 turnos
│   ├── editor.js           # Mini Reto 7: secuencia de deshacer y rehacer
│   ├── catalogo.js         # Mini Reto 9: funciones recursivas sobre el catálogo
│   ├── facturacion.js      # Mini Reto 10: búsquedas, rutas y paquetes
│   └── recursiva.js        # Mini Reto 11: lista recursiva vs. iterativa y 100.000 nodos
├── bitacora.md             # Diagramas, análisis y complejidad
└── README.md
```

## Cómo ejecutarlo

Desde la carpeta raíz del proyecto:

```
node src/reporte.js
node src/simulacion.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/eliminar.js
node pruebas/cola.js
node pruebas/comparacion.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/facturacion.js
node pruebas/recursiva.js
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
cola queda vacía (`frente` y `final` en `null`, `desencolar()` devuelve `null`)
y un `assert` verifica el orden FIFO e imprime
`✔ Orden FIFO correcto y cola vacía en estado válido`.

**`comparacion.js`:** imprime con `console.time` y en milisegundos el tiempo de encolar y de
desencolar 100.000 turnos, con la cola enlazada y con un arreglo que usa
`push` y `shift()`. Los tiempos varían según el equipo, pero al desencolar el
arreglo resulta mucho más lento (en una corrida: 1,13 ms contra 707,44 ms).

**`simulacion.js`:** simula la mañana del sábado completa. Muestra el error
simulado (la atención de Luna registrada en el historial de Toby) y su corrección
con deshacer, el reporte de atención (llegada, atención y espera de cada mascota,
en el orden Toby, Luna, Kira, Rocky, Max, Simón y Nala), las esperas promedio
(urgencias 8,33 min, mostrada como 8.3; generales 58,75 min, mostrada como 58.8)
y el historial actualizado de cada mascota, con una atención cada una. Al final
llama al siguiente con la sala vacía, muestra un aviso y verifica con `assert`
que las siete atenciones quedaron en los historiales correctos.

**`editor.js`:** ejecuta la secuencia agregar A, agregar B, eliminar A,
deshacer, deshacer, rehacer, agregar C y rehacer. Después de cada paso imprime
el historial y el estado de las dos pilas (tope primero). El último rehacer no
cambia nada, porque agregar C vació la pila de rehacer. Al final, un `assert`
comprueba que deshacer y rehacer con las pilas vacías no producen errores e
imprime `✔ El último rehacer no hizo nada y deshacer/rehacer en vacío no fallan`.

**`catalogo.js` (en `pruebas/`):** imprime el catálogo con sangría según el nivel
de profundidad, junto con el número de servicios (9) y la profundidad (3). Luego
agrega la subcategoría "Oftalmología" dentro de "Especializada", vuelve a imprimir
y muestra 10 servicios y profundidad 4. Las tres funciones se actualizan sin
cambiar su código, y los `assert` lo verifican.

**`facturacion.js` (en `pruebas/`):** prueba cada función de facturación con un
servicio del primer nivel, uno del nivel más profundo y uno que no existe. Muestra
la ruta de "Gata" (`Patitas › Cirugías › Esterilización › Gata`), `null` para
"Peluquería", el precio del paquete de Cirugías ($702.000), los cinco servicios entre
$80.000 y $150.000 y, con un "catálogo espía", que `buscarServicio` deja de recorrer
en cuanto encuentra el servicio. Al final compara el precio correcto de cada paquete
con una versión incorrecta que aplica el descuento en cada llamada recursiva.

**`recursiva.js`:** con los historiales de Lola, Toby y Mía muestra que cada versión
recursiva da lo mismo que la iterativa (tamaño, costo total y última vacunación) e
imprime cada historial al revés. Después prueba la lista vacía y crea una lista con
100.000 atenciones: las versiones iterativas funcionan, pero `tamanioRecursivo()`,
`costoTotalRecursivo()` y `buscarRecursivo()` del último dato muestran
`RangeError: Maximum call stack size exceeded`. Al final calcula hasta cuántos nodos
aguanta la recursión en el equipo (en el mío, unos 9.374).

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
| `costoTotal()` | Suma el costo de todas las atenciones (iterativo) | O(n) |
| `tamanioRecursivo()` | Cuenta los nodos de forma recursiva | O(n), memoria O(n) |
| `costoTotalRecursivo()` | Suma los costos de forma recursiva | O(n), memoria O(n) |
| `buscarRecursivo(condicion)` | Igual que `buscar`, pero recursivo | O(n), memoria O(n) |
| `imprimirAlReves(mostrar)` | Muestra los datos del último al primero, sin arreglos ni pilas | O(n), memoria O(n) |

Los métodos recursivos (Mini Reto 11) usan funciones auxiliares que reciben un nodo
(`contarDesde`, `sumarCostosDesde`, `buscarDesde` e `imprimirAlRevesDesde`). En el motor
quedan como oficiales las versiones iterativas de tamaño, costo y búsqueda, porque las
recursivas se desbordan con listas muy largas; ver la bitácora del Mini Reto 11.

### `Cola`

Propiedades: `frente`, `final`, `cantidad`.

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `encolar(dato)` | Agrega un elemento al final de la cola | O(1) |
| `desencolar()` | Retira y devuelve el primero (`null` si está vacía) | O(1) |
| `verFrente()` | Consulta el primero sin retirarlo | O(1) |
| `estaVacia()` | Indica si la cola está vacía | O(1) |
| `tamanio()` | Devuelve la cantidad de elementos | O(1) |

### `Pila`

Propiedades: `tope`, `cantidad`. Está construida con nodos.

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `apilar(dato)` | Agrega un elemento en el tope | O(1) |
| `desapilar()` | Retira y devuelve el tope (`null` si está vacía) | O(1) |
| `verTope()` | Consulta el tope sin retirarlo | O(1) |
| `estaVacia()` | Indica si la pila está vacía | O(1) |
| `tamanio()` | Devuelve la cantidad de elementos | O(1) |
| `vaciar()` | Deja la pila vacía | O(1) |
| `aArreglo()` | Devuelve los datos del tope a la base (para pruebas y trazas) | O(n) |

### `RegistroClinico`

Propiedad: `historiales` (un `Map` con el nombre de la mascota como clave y una
`ListaEnlazada` como valor).

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `registrarAtencion(mascota, atencion)` | Crea el historial si no existe y agrega la atención al final | O(1) |
| `obtenerHistorial(mascota)` | Devuelve la lista de la mascota, o `null` | O(1) |
| `obtenerMascotas()` | Devuelve los nombres registrados | O(m), con m mascotas |

### `Recepcion`

Propiedades: `urgencias` y `generales` (dos instancias de `Cola`).

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `registrarLlegada(turno)` | Encola el turno en urgencias o generales según su tipo | O(1) |
| `llamarSiguiente()` | Atiende primero las urgencias y luego las generales; `null` si no hay nadie | O(1) |
| `hayEsperando()` | Indica si hay alguien en cualquiera de las dos colas | O(1) |

### `Editor`

Propiedades: `registro` (un `RegistroClinico`), `pilaDeshacer` y `pilaRehacer`
(dos instancias de `Pila`). Cada acción se guarda como un objeto con
`descripcion`, `revertir()` y `aplicar()`.

| Método | Qué hace | Complejidad |
| --- | --- | --- |
| `agregar(mascota, atencion)` | Registra la atención, apila la acción y vacía la pila de rehacer | O(1) |
| `eliminar(mascota, condicion)` | Elimina la primera atención que cumple y apila la acción; `null` si no hay nada que eliminar | O(n) |
| `deshacer()` | Revierte la última acción y la pasa a la pila de rehacer; `false` si no hay nada | O(n) en el peor caso |
| `rehacer()` | Vuelve a aplicar la última acción deshecha; `false` si no hay nada | O(n) en el peor caso |

`deshacer` y `rehacer` dependen de la acción que revierten: deshacer un
agregar o rehacer un eliminar usan `ListaEnlazada.eliminar`, que es O(n).

### Catálogo y funciones recursivas

`src/catalogo.js` exporta el catálogo. Cada categoría tiene `nombre`, `servicios`
(con nombre y precio) y `subcategorias` (una lista de categorías con la misma
forma). `src/recorridos.js` exporta tres funciones recursivas; en las tres el caso
base es implícito: una categoría sin subcategorías no hace más llamadas.

| Función | Qué hace | Complejidad |
| --- | --- | --- |
| `contarServicios(categoria)` | Cuenta los servicios de la categoría y de todas sus subcategorías | O(n) |
| `listarCatalogo(categoria, nivel)` | Imprime el catálogo con sangría según el nivel y el precio de cada servicio | O(n) |
| `profundidad(categoria)` | Devuelve cuántos niveles tiene el catálogo (la raíz es el nivel 1) | O(c), con c categorías |

`n` es la cantidad de categorías y servicios del catálogo: cada uno se visita una sola vez.

### Facturación (`src/facturacion.js`)

| Función | Qué hace | Complejidad |
| --- | --- | --- |
| `buscarServicio(categoria, nombre)` | Devuelve el servicio (`{ nombre, precio }`) o `null`; se detiene en cuanto lo encuentra | O(n) en el peor caso |
| `rutaDeServicio(categoria, nombre)` | Devuelve la ruta completa como arreglo, o `null` | O(n · p), con p la profundidad |
| `sumarServicios(categoria)` | Auxiliar recursiva: suma todos los precios, sin descuento | O(n) |
| `precioPaquete(categoria)` | Suma con `sumarServicios` y aplica el 10 % de descuento una sola vez | O(n) |
| `serviciosEnRango(categoria, min, max)` | Devuelve los servicios con precio entre `min` y `max` (incluidos), en cualquier nivel | O(n) |

## Conceptos practicados

- Clases en JavaScript (`class`, `constructor`, `this`)
- `module.exports` y `require`
- Referencias entre objetos
- Recorrido con `while (actual !== null)`
- Referencias a `cabeza` y `cola` para insertar en tiempo constante
- Funciones como parámetros (callbacks)
- Análisis de complejidad (O(1) y O(n))
- Principio FIFO con una cola enlazada
- Medición de tiempos con `console.time` y `console.timeEnd`
- Pruebas con `assert`
- Recorrido con nodo anterior y nodo actual
- Casos borde: cabeza, cola y lista vacía
- Composición de clases (`RegistroClinico` usa `ListaEnlazada`, `Recepcion` usa `Cola`, `Editor` usa `RegistroClinico` y `Pila`)
- `Map` como índice de historiales
- Comparación de complejidad entre lista enlazada y arreglo
- Cola con prioridad usando dos colas
- Simulación por eventos con horas expresadas en minutos
- Acumuladores para calcular promedios
- Verificar un programa contra un cálculo manual
- Principio LIFO con una pila enlazada
- Patrón de acciones reversibles con dos pilas (deshacer y rehacer)
- Funciones guardadas dentro de objetos (`revertir` y `aplicar`)
- Integración de colas, pilas y listas enlazadas en una sola simulación
- Corrección de errores con deshacer sobre datos reales
- Validación de casos borde (sala vacía) sin que el programa falle
- Recursión sobre objetos anidados: caso base, reducción y combinación
- `for...of` combinado con llamadas recursivas
- Traza de la pila de llamadas
- Sangría con `" ".repeat()`
- Recursión con retorno temprano
- Construcción de rutas con arreglos mientras las llamadas regresan
- Separar una función recursiva auxiliar de la función principal
- Casos borde en recursión: elemento inexistente y categoría vacía
- Recursión sobre nodos (caso base: nodo `null`)
- Pila de llamadas y `RangeError: Maximum call stack size exceeded`
- Complejidad espacial de la recursión (memoria O(n) en la pila)

## Bitácora

Los diagramas de nodos y flechas, el análisis del enlace perdido, los dibujos
de los seis casos de inserción y de los tres casos de eliminación, la complejidad
de cada método, la tabla comparativa entre lista enlazada y arreglo y la
limitación de `buscar` están en [`bitacora.md`](bitacora.md). También están el
diagrama de la cola, la medición con 100.000 turnos, la complejidad de la cola
frente al arreglo, el cálculo manual de la mañana del sábado comparado con el
resultado de la simulación, la traza de las dos pilas del deshacer y rehacer
paso a paso, la tabla de las estructuras del motor (principio, uso en Patitas y
complejidad) y la corrección del error de registro con deshacer. Del catálogo
están el diseño de cada función recursiva (caso base, reducción y combinación) y
la traza de la pila de llamadas de `contarServicios` sobre "Cirugías". De la
facturación están el diseño de cada función, sus complejidades y la explicación, con
números, del error de aplicar el descuento en cada llamada recursiva. Del historial
recursivo están el diseño de cada método, por qué `imprimirAlReves` no necesita una
pila explícita, el desbordamiento con 100.000 nodos, la tabla de tiempo y memoria de
cada versión y la decisión de qué versión queda como oficial.