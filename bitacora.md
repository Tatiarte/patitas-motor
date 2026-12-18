# Proyecto Patitas-Motor

## Mini Reto 1

Estado inicial de la lista:

```
 cabeza
   |
   v
┌──────────────┐      ┌─────────────────┐      ┌──────────────────┐
│  Vacunación  │ ---> │ Control de peso │ ---> │ Limpieza dental  │ ---> null
│   $85.000    │      │    $40.000      │      │    $150.000      │
└──────────────┘      └─────────────────┘      └──────────────────┘
```

```js
const cabeza = vacunacion;
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;
```

#### Enlace perdido a propósito

Rompemos la conexión entre nodos:

```js
vacunacion.siguiente = null;
```

Nos queda lo siguiente:

```
 cabeza
   |
   v
┌──────────────┐      ┌─────────────────┐      ┌──────────────────┐
│  Vacunación  │      │ Control de peso │ ---> │ Limpieza dental  │
│   $85.000    │      │    $40.000      │      │    $150.000      │
└──────────────┘      └─────────────────┘      └──────────────────┘
       |
      null
```

**¿Qué pasa con el recorrido?**
`cabeza` sigue apuntando a Vacunación, porque nunca la cambiamos. Lo que cambió fue
que Vacunación ya no apunta a Control de peso: su propiedad `siguiente` ahora es null.
Por eso el ciclo while inicia en Vacunación, imprime ese nodo, avanza con
`actual = actual.siguiente`, encuentra null y termina. El recorrido solo
alcanza a ver 1 de los 3 nodos.

**¿Por qué pasa?**
Un recorrido solo puede llegar a los nodos que están conectados en cadena desde
la cabeza. Control de peso y Limpieza dental siguen conectados entre sí, pero ya
no hay ningún camino desde `cabeza` hasta ellos, así que quedan desconectados.

**¿Se pierden de la memoria?**
En este caso no, porque en nodos.js todavía tenemos las variables `controlPeso` y
`limpiezaDental` que los referencian. Pero si la única forma de llegar a ellos
fuera la cadena desde `cabeza`, quedarían inalcanzables y JavaScript los
eliminaría de la memoria.

**Conexión con el problema de Patitas:**
Es lo que dijo la directora médica: "si alguien saca una hoja, ya no sabemos qué
pasó después". Al perder un enlace, las atenciones siguientes no se borran de
inmediato, pero el historial ya no puede llegar a ellas.

## Mini Reto 2

```
cabeza                         cola
  |                              |
  v                              v
  A  ---->  B  ---->  C  ---->  D  ----> null
```


#### Qué referencias cambian en cada caso

**Agregar al inicio** (`nuevo.siguiente = cabeza; cabeza = nuevo`)

```
Caso 1: lista vacía
Antes:    cabeza → null      cola → null
Después:  cabeza → [A] → null
          cola   → [A]                 (ambas cambian)

Caso 2: un nodo
Antes:    cabeza → [A] → null   cola → [A]
Después:  cabeza → [B] → [A] → null
          cola   → [A]                 (cola NO cambia)

Caso 3: varios nodos
Antes:    cabeza → [A] → [B] → [C] → null   cola → [C]
Después:  cabeza → [D] → [A] → [B] → [C] → null
          cola   → [C]                 (cola NO cambia)
```

**Agregar al final** (`cola.siguiente = nuevo; cola = nuevo`)

```
Caso 4: lista vacía
Antes:    cabeza → null      cola → null
Después:  cabeza → [A] → null
          cola   → [A]                 (ambas cambian)

Caso 5: un nodo
Antes:    cabeza → [A] → null   cola → [A]
Después:  cabeza → [A] → [B] → null
          cola   → [B]                 (cabeza NO cambia)

Caso 6: varios nodos
Antes:    cabeza → [A] → [B] → [C] → null   cola → [C]
Después:  cabeza → [A] → [B] → [C] → [D] → null
          cola   → [D]                 (cabeza NO cambia)
```

#### Seis casos explorados

| Caso | Cabeza | Cola | Tamaño |
| --- | --- | --- | --- |
| Inicio, lista vacía, agregar A | A | A | 1 |
| Inicio, un nodo A, agregar B | B | A | 2 |
| Inicio, A → B → C, agregar D | D | C | 4 |
| Final, lista vacía, agregar A | A | A | 1 |
| Final, un nodo A, agregar B | A | B | 2 |
| Final, A → B → C, agregar D | A | D | 4 |

#### Resultados luego del análisis
1. Lista vacía: cabeza y cola comienzan en null. Al agregar el primer nodo, ambas referencias apuntan al mismo nodo.
2. Inserción al inicio: el nuevo nodo apunta a la antigua cabeza y luego cabeza se actualiza. La cola no cambia, excepto cuando la lista estaba vacía.
3. Inserción al final: la antigua cola conecta su propiedad siguiente con el nuevo nodo y luego cola se actualiza. La cabeza no cambia, excepto cuando la lista estaba vacía.

#### Complejidad algorítmica

- agregarAlInicio(): O(1), porque no recorre la lista.
- agregarAlFinal(): O(1), porque tenemos una referencia directa a la cola.

| Método | Complejidad | ¿Por qué? |
| --- | --- | --- |
| estaVacia() | $O(1)$ | Consulta directamente cabeza. |
| agregarAlInicio() | $O(1)$ | Actualiza referencias sin recorrer nodos. |
| agregarAlFinal() | $O(1)$ | Utiliza cola para acceder directamente al último nodo. |
| obtenerTamanio() | $O(1)$ | Devuelve una variable. |
| recorrer() | $O(n)$ | Visita todos los nodos. |
| aArreglo() | $O(n)$ | Recorre todos los nodos y agrega sus datos al arreglo. |


## Mini Reto 3

### Dibujos previos: los tres casos de eliminación

Lista de ejemplo: A → B → C → D

**Eliminar la cabeza** (`eliminar(A)`)

```
Antes:    cabeza → [A] → [B] → [C] → [D] → null      cola → [D]
          anterior = null, actual = A

Después:  cabeza → [B] → [C] → [D] → null            cola → [D]
          (cabeza = actual.siguiente; la cola NO cambia)
          A queda suelto: ya nadie lo apunta
```

**Eliminar un nodo intermedio** (`eliminar(B)`)

```
Antes:    cabeza → [A] → [B] → [C] → [D] → null      cola → [D]
          anterior = A, actual = B

Después:  cabeza → [A] ------> [C] → [D] → null      cola → [D]
          (anterior.siguiente = actual.siguiente; cabeza y cola NO cambian)
```

**Eliminar la cola** (`eliminar(D)`)

```
Antes:    cabeza → [A] → [B] → [C] → [D] → null      cola → [D]
          anterior = C, actual = D

Después:  cabeza → [A] → [B] → [C] → null            cola → [C]
          (anterior.siguiente = null; cola = anterior)
```

**Casos especiales**

```
Único nodo:   cabeza → [A] → null    cola → [A]
  Después:    cabeza → null          cola → null     (ambas cambian)

Lista vacía o dato que no existe: no se modifica nada y se devuelve null.
```

### Complejidad

| Método | Complejidad | ¿Por qué? |
| --- | --- | --- |
| buscar() | $O(n)$ | En el peor caso recorre todos los nodos. |
| insertarDespuesDe() | $O(n)$ | Buscar el nodo cuesta O(n); la inserción en sí es O(1). |
| eliminar() | $O(n)$ | Buscar el nodo cuesta O(n); desenlazarlo es O(1). |

`n` es la cantidad de nodos de la lista.

### ¿Por qué eliminar la cola requiere recorrer la lista?

En una lista simplemente enlazada cada nodo solo conoce al siguiente, no al
anterior. Para eliminar la cola hay que hacer que el penúltimo nodo apunte a
`null` y que `cola` pase a ser ese penúltimo. Pero la referencia `cola` nos da
el último nodo, no el penúltimo, y no hay forma de retroceder desde él. La única
manera de encontrar el penúltimo es empezar en `cabeza` y avanzar hasta el nodo
cuyo `siguiente` sea la cola, lo que cuesta O(n). Por eso agregar al final es
O(1) pero eliminar el final es O(n). Con una lista doblemente enlazada (cada
nodo con referencia al anterior) se resolvería en O(1).

## Mini Reto 4

#### Lista enlazada vs. arreglo

| Operación | Lista enlazada (con cabeza y cola) | Arreglo | ¿Por qué? |
| --- | --- | --- | --- |
| Agregar al final | $O(1)$ | $O(1)$ amortizado (`push`) | La lista usa `cola`; el arreglo agrega en la última posición. |
| Agregar al inicio | $O(1)$ | $O(n)$ (`unshift`) | La lista solo cambia `cabeza`; el arreglo desplaza todos los elementos. |
| Acceder a la atención número k | $O(n)$ | $O(1)$ | La lista debe avanzar k nodos; el arreglo accede por índice. |
| Buscar | $O(n)$ | $O(n)$ | Ambos pueden recorrer todos los elementos. |
| Eliminar la primera | $O(1)$ | $O(n)$ (`shift`) | La lista mueve `cabeza` al siguiente; el arreglo desplaza todo una posición. |

`n` es la cantidad de elementos. Ninguna estructura gana en todo: la lista enlazada
es mejor para insertar y eliminar en los extremos, y el arreglo para acceder por posición.
Nuestro `eliminar(condicion)` es $O(n)$ en general porque debe buscar el nodo, pero si el nodo
buscado es la cabeza termina de inmediato.

#### Limitación: `buscar` devuelve el primero, no el último

`buscar(condicion)` devuelve el **primer** dato que cumple la condición. En el reporte
lo usamos para la última vacunación, y con los datos actuales funciona porque cada
mascota tiene a lo sumo una vacunación.

Si una mascota tuviera dos, `buscar` devolvería la más antigua, no la última.
Para ese caso hay dos opciones:

- Recorrer toda la lista con `recorrer()` y quedarse con la última coincidencia.
- Agregar un método `buscarUltimo(condicion)`. Sería $O(n)$, igual que `buscar`,
  porque en una lista simplemente enlazada no se puede empezar desde la cola.

Lo dejo anotado como mejora para una versión futura.

## Notas de estudio: pilas y colas

Las pilas y las colas son estructuras lineales, como la lista enlazada, pero con
reglas estrictas sobre cómo entran y salen los elementos.

#### Pila (LIFO)

El último en entrar es el primero en salir, como una pila de platos: el último que
pongo es el primero que retiro. Sus operaciones son:

1. `push(x)`: inserta un elemento en la parte superior. Si hago push de 10, 20 y 30,
   el 30 queda arriba.
2. `pop()`: elimina el elemento de arriba (el 30 en el ejemplo).
3. `peek()`: consulta el elemento de arriba sin eliminarlo.

Las tres son O(1), es decir, de tiempo constante. Las pilas se usan en la evaluación
de expresiones matemáticas, los algoritmos de retroceso (*backtracking*), el
historial del navegador, la pila de llamadas de funciones y el deshacer y rehacer de
los editores.

#### Cola (FIFO)

El primero en entrar es el primero en salir, como la fila de un banco: la primera
persona de la fila es la primera en ser atendida. Sus operaciones son:

1. `enqueue(x)`: inserta un elemento al final de la cola.
2. `dequeue()`: elimina el primero, el más antiguo.
3. `front()`: consulta el primero sin sacarlo.

También son O(1), y por eso las colas son tan eficientes.

Hay tres tipos de colas:

- **Cola simple:** sigue estrictamente el principio FIFO.
- **Cola circular:** el último elemento se conecta con el inicio para aprovechar mejor la memoria.
- **Cola de prioridad:** los elementos no se procesan por orden de llegada, sino por su prioridad.

#### Pila vs. cola

| Estructura | Principio | Insertar | Eliminar | Uso común |
| --- | --- | --- | --- | --- |
| Pila | LIFO | `push` | `pop` | Backtracking |
| Cola | FIFO | `enqueue` | `dequeue` | Gestión de procesos |

## Mini Reto 5

#### Estado de la cola

Encolamos a Lola, Toby y Mía:

```
frente                          final
  |                               |
  v                               v
[Lola] ---> [Toby] ---> [Mía] ---> null
```

Desencolamos una vez (sale Lola, `frente` avanza al siguiente nodo):

```
frente           final
  |                |
  v                v
[Toby] ---> [Mía] ---> null
```

Lola ya no está en la cola: `frente.siguiente` pasó a ser el nuevo `frente`.
`final` no cambia, salvo cuando la cola queda vacía: entonces `frente` y `final`
vuelven a `null`.

#### Medición con 100.000 turnos

| Implementación | Encolar (ms) | Desencolar (ms) |
| --- | --- | --- |
| Cola enlazada | 6,35 | 1,13 |
| Arreglo (`push` y `shift`) | 1,88 | 707,44 |

Medido con `console.time` y `console.timeEnd` en mi equipo; los tiempos varían entre ejecuciones.

**Análisis:** desencolar 100.000 turnos fue unas 600 veces más lento con el
arreglo que con la cola enlazada. Eso coincide con la complejidad: `shift()` es
$O(n)$ porque mueve todos los elementos, así que vaciar el arreglo completo
cuesta $O(n^2)$, mientras que `desencolar()` en la cola enlazada es $O(1)$ y
vaciarla cuesta $O(n)$.

Al encolar, el arreglo fue un poco más rápido: `push` solo escribe en la
última posición, mientras que la cola crea un `Nodo` por cada turno. Ambas
operaciones son $O(1)$, la diferencia es solo un factor constante.

#### Complejidad

| Operación | Cola enlazada | Arreglo |
| --- | --- | --- |
| Encolar | $O(1)$ | $O(1)$ amortizado (`push`) |
| Desencolar | $O(1)$ | $O(n)$ (`shift`) |
| Ver el frente | $O(1)$ | $O(1)$ (`arreglo[0]`) |
| Está vacía | $O(1)$ | $O(1)$ (`length === 0`) |
| Tamaño | $O(1)$ | $O(1)$ (`length`) |
| Atender n turnos | $O(n)$ | $O(n^2)$ |

#### ¿Por qué cambia el desencolar?

En la cola enlazada, desencolar solo hace `frente = frente.siguiente`: no
importa cuántos turnos haya, siempre son los mismos pasos. En el arreglo,
`shift()` quita el primer elemento y todos los demás se corren una posición
a la izquierda, así que el trabajo crece con el tamaño del arreglo. Atender
100.000 turnos con `shift()` repite ese desplazamiento 100.000 veces, y por eso
es $O(n^2)$ en total, mientras que con la cola enlazada es $O(n)$.

#### Verificación del orden FIFO

`pruebas/cola.js` encola cinco turnos (Lola, Toby, Mía, Max y Luna) y comprueba
con `assert` que salen exactamente en ese orden. Al final `frente` y `final`
son `null` y `desencolar()` en una cola vacía devuelve `null` sin errores.


## Mini Reto 6

#### Política de atención

Las urgencias se atienden antes que cualquier consulta general. Dentro de cada tipo
se respeta el orden de llegada. Hay un solo consultorio y cada atención dura 20 minutos.

**Regla para los empates:** quien llega justo cuando el consultorio se libera ya
cuenta como esperando. Por eso Simón (8:20) ya estaba esperando a las 8:20 y Rocky
(9:00) ya estaba esperando a las 9:00.

#### Cálculo manual

| Orden | Consultorio libre | Esperando (urgencias / generales) | Atiende | Inicio | Espera (min) |
| --- | --- | --- | --- | --- | --- |
| 1 | 8:00 | Ninguna / Toby | Toby | 8:00 | 0 |
| 2 | 8:20 | Luna / Max, Simón | Luna | 8:20 | 10 |
| 3 | 8:40 | Kira / Max, Simón, Nala | Kira | 8:40 | 15 |
| 4 | 9:00 | Rocky / Max, Simón, Nala | Rocky | 9:00 | 0 |
| 5 | 9:20 | Ninguna / Max, Simón, Nala | Max | 9:20 | 75 |
| 6 | 9:40 | Ninguna / Simón, Nala | Simón | 9:40 | 80 |
| 7 | 10:00 | Ninguna / Nala | Nala | 10:00 | 80 |

Orden de atención: Toby, Luna, Kira, Rocky, Max, Simón, Nala.

**Cálculo de las esperas** (inicio − llegada, en minutos desde las 00:00):

- Toby: 480 − 480 = 0
- Luna: 500 − 490 = 10
- Kira: 520 − 505 = 15
- Rocky: 540 − 540 = 0
- Max: 560 − 485 = 75
- Simón: 580 − 500 = 80
- Nala: 600 − 520 = 80

| Tipo | Mascotas | Suma de esperas | Promedio |
| --- | --- | --- | --- |
| Urgencias | Luna, Kira, Rocky | 25 | 8,33 min |
| Generales | Toby, Max, Simón, Nala | 235 | 58,75 min |

#### Resultado del programa

```
Orden | Mascota | Tipo | Llegada | Atención | Espera (min)
1 | Toby | General | 8:00 | 8:00 | 0
2 | Luna | Urgencia | 8:10 | 8:20 | 10
3 | Kira | Urgencia | 8:25 | 8:40 | 15
4 | Rocky | Urgencia | 9:00 | 9:00 | 0
5 | Max | General | 8:05 | 9:20 | 75
6 | Simón | General | 8:20 | 9:40 | 80
7 | Nala | General | 8:40 | 10:00 | 80

Espera promedio urgencias: 8.3 min
Espera promedio generales: 58.8 min
```

#### Comparación

El resultado del programa **coincide con el cálculo manual** en las siete mascotas:

- El orden de atención es el mismo: Toby, Luna, Kira, Rocky, Max, Simón, Nala.
- Las horas de atención y los minutos de espera son idénticos (0, 10, 15, 0, 75, 80, 80).
- Los promedios coinciden: urgencias 8,33 min (el programa muestra 8.3) y generales
  58,75 min (el programa muestra 58.8). La diferencia es solo el redondeo, porque el
  programa usa `toFixed(1)`.

Los criterios se cumplen:

- Ninguna mascota se atendió antes de su hora de llegada.
- Ninguna consulta general se atendió mientras había una urgencia esperando. Max, Simón
  y Nala esperaron hasta que Luna, Kira y Rocky fueron atendidos.
- Dentro de cada tipo se respetó el orden de llegada.

Al coincidir ambos resultados no hubo errores que documentar (síntoma, hipótesis y
corrección).

## Mini Reto 7

#### Pila con nodos o con arreglo

Construí `Pila` con nodos: reutiliza `Nodo` igual que `Cola`, y `apilar` y
`desapilar` son O(1) siempre, sin redimensionar. Un arreglo con `push` y `pop`
también serviría, pero `push` es O(1) solo amortizado.

#### Complejidad de la pila

| Operación | Complejidad | ¿Por qué? |
| --- | --- | --- |
| apilar() | $O(1)$ | El nuevo nodo apunta al tope y el tope se actualiza. |
| desapilar() | $O(1)$ | El tope avanza al siguiente nodo. |
| verTope() | $O(1)$ | Consulta el tope. |
| estaVacia() | $O(1)$ | Compara el tope con null. |
| tamanio() | $O(1)$ | Devuelve una variable. |
| vaciar() | $O(1)$ | Pone el tope en null y la cantidad en 0. |

#### Cómo funciona el deshacer y rehacer

El `Editor` usa dos pilas: `pilaDeshacer` y `pilaRehacer`. Cada acción (agregar o
eliminar) se guarda como un objeto que sabe cómo revertirse (`revertir`) y cómo
volver a aplicarse (`aplicar`).

- **Agregar o eliminar:** se ejecuta la operación, la acción se apila en deshacer y
  la pila rehacer se vacía.
- **Deshacer:** la acción del tope de deshacer sale, se revierte y se apila en rehacer.
- **Rehacer:** la acción del tope de rehacer sale, se vuelve a aplicar y se apila en deshacer.

La pila rehacer se vacía con cualquier acción nueva porque el futuro que se había
deshecho ya no existe: si después de deshacer hago algo distinto, rehacer lo anterior
dejaría el historial inconsistente.

#### Traza de la secuencia

Secuencia: agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C, rehacer.

| Paso | Acción | Historial | Pila deshacer (tope → base) | Pila rehacer (tope → base) |
| --- | --- | --- | --- | --- |
| 1 | agregar A | [A] | [agregar A] | [] |
| 2 | agregar B | [A, B] | [agregar B, agregar A] | [] |
| 3 | eliminar A | [B] | [eliminar A, agregar B, agregar A] | [] |
| 4 | deshacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 5 | deshacer | [A] | [agregar A] | [agregar B, eliminar A] |
| 6 | rehacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 7 | agregar C | [A, B, C] | [agregar C, agregar B, agregar A] | [] |
| 8 | rehacer | [A, B, C] | [agregar C, agregar B, agregar A] | [] |


**Observaciones:**

1. **Paso 4:** al deshacer "eliminar A", A vuelve al historial en su posición original, antes de B.
2. **Paso 5:** al deshacer "agregar B", B desaparece del historial y la acción pasa a la pila rehacer.
3. **Paso 7:** al agregar C, la pila rehacer se vacía. Se pierde "eliminar A" y ya no se puede recuperar.
4. **Paso 8:** como la pila rehacer está vacía, rehacer no hace nada y el estado no cambia.

#### Resultado del programa

```
1. agregar A
   Historial: [ 'A' ]
   Pila deshacer (tope primero): [ 'agregar A' ]
   Pila rehacer  (tope primero): []
2. agregar B
   Historial: [ 'A', 'B' ]
   Pila deshacer (tope primero): [ 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): []
3. eliminar A
   Historial: [ 'B' ]
   Pila deshacer (tope primero): [ 'eliminar A', 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): []
4. deshacer
   Historial: [ 'A', 'B' ]
   Pila deshacer (tope primero): [ 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): [ 'eliminar A' ]
5. deshacer
   Historial: [ 'A' ]
   Pila deshacer (tope primero): [ 'agregar A' ]
   Pila rehacer  (tope primero): [ 'agregar B', 'eliminar A' ]
6. rehacer
   Historial: [ 'A', 'B' ]
   Pila deshacer (tope primero): [ 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): [ 'eliminar A' ]
7. agregar C
   Historial: [ 'A', 'B', 'C' ]
   Pila deshacer (tope primero): [ 'agregar C', 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): []
8. rehacer
   Historial: [ 'A', 'B', 'C' ]
   Pila deshacer (tope primero): [ 'agregar C', 'agregar B', 'agregar A' ]
   Pila rehacer  (tope primero): []

✔ El último rehacer no hizo nada y deshacer/rehacer en vacío no fallan
```

#### Comparación

El resultado del programa **coincide con la traza manual** en los ocho pasos: el
historial, la pila deshacer y la pila rehacer son iguales en cada uno.

Los criterios se cumplen:

- **Deshacer revierte exactamente la última acción y rehacer la vuelve a aplicar.**
  En el paso 4, deshacer "eliminar A" devolvió A a su posición original (antes de B).
  En el paso 6, rehacer volvió a aplicar "agregar B".
- **Después de una acción nueva, rehacer no tiene efecto.** En el paso 7, agregar C
  vació la pila rehacer (se perdió "eliminar A"), y en el paso 8 rehacer no cambió nada.
- **Deshacer o rehacer con la pila vacía no produce errores.** Se comprobó con un
  `Editor` nuevo: ambos devuelven `false` sin lanzar excepciones.
- **Todas las operaciones de `Pila` son O(1).**

Al coincidir ambos resultados no hubo errores que documentar (síntoma, hipótesis y
corrección).

## Mini Reto 8

#### Integración (v0.2)

`simulacion.js` conecta todas las estructuras: `Recepcion` (dos `Cola`) decide a quién
atender, `Editor` (dos `Pila`) registra cada atención terminada en el `RegistroClinico`,
y cada historial es una `ListaEnlazada`. El orden y las esperas son los mismos del
Mini Reto 6, cuyo cálculo manual ya está en la bitácora.

#### Corrección del error con deshacer

La atención de Luna se registra por equivocación en el historial de Toby:

| Paso | Acción | Historial de Toby | Historial de Luna | Pila deshacer (tope → base) | Pila rehacer |
| --- | --- | --- | --- | --- | --- |
| 1 | agregar atención de Toby (correcta) | [Toby] | (no existe) | [agregar Toby] | [] |
| 2 | agregar atención de Luna en Toby (error) | [Toby, Luna] | (no existe) | [agregar Luna, agregar Toby] | [] |
| 3 | detectar el error y deshacer | [Toby] | (no existe) | [agregar Toby] | [agregar Luna] |
| 4 | agregar atención de Luna (correcta) | [Toby] | [Luna] | [agregar Luna, agregar Toby] | [] |

En el paso 4 la pila rehacer se vacía: la acción equivocada ya no se puede rehacer.

#### Validación de sala vacía

`llamarConSeguridad()` llama a `recepcion.llamarSiguiente()`. Si devuelve `null`, muestra
"la sala está vacía" y no lanza ningún error. Se prueba al final de la mañana, cuando
ya no queda nadie.

#### Resultado del programa

```
Error detectado: la atención de Luna quedó en el historial de Toby. Se corrige con deshacer.

Reporte de atención
Orden | Mascota | Tipo | Llegada | Atención | Espera (min)
1 | Toby | General | 8:00 | 8:00 | 0
2 | Luna | Urgencia | 8:10 | 8:20 | 10
3 | Kira | Urgencia | 8:25 | 8:40 | 15
4 | Rocky | Urgencia | 9:00 | 9:00 | 0
5 | Max | General | 8:05 | 9:20 | 75
6 | Simón | General | 8:20 | 9:40 | 80
7 | Nala | General | 8:40 | 10:00 | 80

Espera promedio urgencias: 8.3 min
Espera promedio generales: 58.8 min

Historial actualizado de las mascotas atendidas

Toby: 1 atención(es)
  8:00-8:20 | Control de vacunas | General | espera 0 min

Luna: 1 atención(es)
  8:20-8:40 | Intoxicación | Urgencia | espera 10 min

Kira: 1 atención(es)
  8:40-9:00 | Herida en pata | Urgencia | espera 15 min

Rocky: 1 atención(es)
  9:00-9:20 | Dificultad para respirar | Urgencia | espera 0 min

Max: 1 atención(es)
  9:20-9:40 | Revisión de piel | General | espera 75 min

Simón: 1 atención(es)
  9:40-10:00 | Corte de uñas | General | espera 80 min

Nala: 1 atención(es)
  10:00-10:20 | Desparasitación | General | espera 80 min

Llamando al siguiente con la sala vacía:
Aviso: la sala está vacía, no hay nadie para llamar.

✔ Las siete atenciones quedaron en los historiales correctos y la sala vacía no falla
```

#### Comparación

El resultado del programa **coincide con el cálculo manual del Mini Reto 6**: el orden
de atención (Toby, Luna, Kira, Rocky, Max, Simón, Nala), las esperas (0, 10, 15, 0, 75,
80, 80) y los promedios (urgencias 8,33 min, mostrado como 8.3; generales 58,75 min,
mostrado como 58.8). La diferencia en los promedios es solo el redondeo de `toFixed(1)`.

Los criterios se cumplen:

- **La mañana completa se ejecuta sin errores.**
- **Las siete atenciones quedaron en los historiales correctos.** El error simulado
  (la atención de Luna en el historial de Toby) fue detectado y corregido con
  `deshacer()`. Después, Toby quedó con una atención y Luna con la suya.
- **Llamar al siguiente con la sala vacía no produce errores.** El sistema muestra un
  aviso y devuelve `null`.

Al coincidir todos los resultados no hubo errores que documentar (síntoma, hipótesis y
corrección).

#### Estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| --- | --- | --- | --- |
| `Nodo` | Pieza base | Guarda un dato y la referencia al siguiente | Crear un nodo: $O(1)$ |
| `ListaEnlazada` | Secuencial | Historial de atenciones de cada mascota | `agregarAlInicio` y `agregarAlFinal`: $O(1)$; `buscar`, `insertarDespuesDe`, `eliminar`, `recorrer`: $O(n)$ |
| `Cola` | FIFO | Sala de espera (una cola por tipo de turno) | `encolar`, `desencolar`, `verFrente`: $O(1)$ |
| `Pila` | LIFO | Acciones para deshacer y rehacer | `apilar`, `desapilar`, `verTope`: $O(1)$ |
| `RegistroClinico` | Índice (`Map`) de listas | Un historial por mascota | `registrarAtencion`, `obtenerHistorial`: $O(1)$ |
| `Recepcion` | Dos colas con prioridad | Urgencias antes que consultas generales | `registrarLlegada`, `llamarSiguiente`: $O(1)$ |
| `Editor` | Dos pilas de acciones reversibles | Corregir errores de la recepcionista | `agregar`: $O(1)$; `eliminar`, `deshacer`, `rehacer`: $O(n)$ en el peor caso |

`n` es la cantidad de nodos de la lista. En `Editor`, deshacer un agregar y rehacer un
eliminar usan `ListaEnlazada.eliminar`, que debe buscar el nodo.

## Mini Reto 9

#### Catálogo

El catálogo está en `src/catalogo.js` y cada categoría tiene la misma forma: `nombre`,
`servicios` (con nombre y precio) y `subcategorias` (una lista de categorías con esa
misma forma). Las funciones recursivas están en `src/recorridos.js` y se prueban con
`pruebas/catalogo.js`.

#### Diseño de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
| --- | --- | --- | --- |
| `contarServicios` | Si no tiene subcategorías, cuenta únicamente sus propios servicios. | Llama a la misma función para cada subcategoría. | Suma los servicios propios y los resultados de las subcategorías. |
| `listarCatalogo` | Si no tiene subcategorías, imprime su nombre y sus servicios y termina. | Llama a la misma función para cada subcategoría, aumentando el nivel en 1. | Imprime primero el nombre y los servicios de la categoría, y después recorre sus subcategorías. |
| `profundidad` | Si no tiene subcategorías, devuelve 1. | Llama a la misma función para cada subcategoría. | Se queda con la mayor profundidad encontrada y le suma 1. |

#### Traza de la pila de llamadas: `contarServicios(Cirugías)`

Datos de partida:

- **Cirugías:** 0 servicios propios; subcategorías Esterilización y Limpieza dental.
- **Esterilización:** 2 servicios (Gata y Perra); sin subcategorías.
- **Limpieza dental:** 1 servicio (Con anestesia); sin subcategorías.

| Paso | Evento | Pila (tope primero) | Total en curso |
| --- | --- | --- | --- |
| 1 | Entra `contarServicios(Cirugías)`. Cuenta 0 servicios propios. | [Cirugías] | Cirugías = 0 |
| 2 | Cirugías llama a `contarServicios(Esterilización)`. | [Esterilización, Cirugías] | Cirugías = 0 |
| 3 | Esterilización cuenta sus 2 servicios (Gata y Perra); no tiene subcategorías. | [Esterilización, Cirugías] | Esterilización = 2 |
| 4 | Esterilización termina y devuelve 2; Cirugías lo suma. | [Cirugías] | Cirugías = 2 |
| 5 | Cirugías llama a `contarServicios(Limpieza dental)`. | [Limpieza dental, Cirugías] | Cirugías = 2 |
| 6 | Limpieza dental cuenta su 1 servicio (Con anestesia); no tiene subcategorías. | [Limpieza dental, Cirugías] | Limpieza dental = 1 |
| 7 | Limpieza dental termina y devuelve 1; Cirugías lo suma. | [Cirugías] | Cirugías = 3 |
| 8 | Cirugías termina y devuelve el resultado final. | [] | 3 |

**Resultados de la traza:**

- Servicios propios de Cirugías: 0.
- Servicios de Esterilización: 2.
- Servicios de Limpieza dental: 1.
- Total de servicios de Cirugías: 3.
- Altura máxima de la pila: 2 llamadas simultáneas.

**Nota:** la columna "Total en curso" muestra lo que lleva contabilizado la llamada que
está en el tope en ese momento. Mientras una subcategoría se ejecuta, Cirugías conserva
su total parcial (0 o 2) hasta recibir su resultado.

La pila crece cuando una categoría llama a una subcategoría y se achica cuando esa
llamada devuelve su valor, igual que la pila de deshacer del Mini Reto 7.

#### Resultado del programa

```
=== Catálogo original ===
Patitas
  Consultas
    - Consulta general: $60.000
    - Consulta a domicilio: $90.000
    Especializada
      - Dermatología: $110.000
      - Cardiología: $130.000
  Cirugías
    Esterilización
      - Gata: $280.000
      - Perra: $350.000
    Limpieza dental
      - Con anestesia: $150.000
  Vacunas
    - Rabia: $45.000
    - Triple felina: $85.000

Servicios: 9
Profundidad: 3

=== Después de agregar Oftalmología ===
Patitas
  Consultas
    - Consulta general: $60.000
    - Consulta a domicilio: $90.000
    Especializada
      - Dermatología: $110.000
      - Cardiología: $130.000
      Oftalmología
        - Examen de ojos: $95.000
  Cirugías
    Esterilización
      - Gata: $280.000
      - Perra: $350.000
    Limpieza dental
      - Con anestesia: $150.000
  Vacunas
    - Rabia: $45.000
    - Triple felina: $85.000

Servicios: 10
Profundidad: 4

✔ Las tres funciones se actualizaron sin cambiar su código
```

#### Comparación

El resultado del programa **coincide con los criterios del reto**:

| Medida | Catálogo original | Con Oftalmología |
| --- | --- | --- |
| Servicios (`contarServicios`) | 9 | 10 |
| Profundidad (`profundidad`) | 3 | 4 |

- **`contarServicios`:** devuelve 9 con el catálogo original y 10 después de agregar
  el examen de ojos, que es un servicio nuevo.
- **`profundidad`:** pasa de 3 a 4 porque Oftalmología queda dentro de Especializada,
  que a su vez está dentro de Consultas. La rama más larga ganó un nivel.
- **`listarCatalogo`:** muestra la jerarquía completa con la sangría correcta
  (2 espacios por nivel). Oftalmología aparece al nivel 3 y su servicio un nivel más
  adentro.
- **Sin cambiar el código:** las tres funciones se actualizaron solas, porque la
  recursión recorre cualquier profundidad y no depende de cuántos niveles haya.
- **Sin ciclos anidados de profundidad fija:** cada función tiene un solo `for...of`
  que se llama a sí misma sobre las subcategorías.

Al coincidir todos los resultados no hubo errores que documentar (síntoma, hipótesis y
corrección).

## Mini Reto 10

#### Funciones de facturación

Las cuatro funciones están en `src/facturacion.js` y se prueban con
`pruebas/facturacion.js`. Todas reciben una categoría con la forma del catálogo del
Mini Reto 9, así que sirven para el catálogo completo o para cualquier rama.

#### Diseño de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
| --- | --- | --- | --- |
| `buscarServicio` | Si el servicio está en la categoría, lo devuelve. Si no está y no hay subcategorías, devuelve `null`. | Busca en cada subcategoría. | Devuelve el primer resultado distinto de `null` y **no sigue** con las demás ramas (retorno temprano). |
| `rutaDeServicio` | Si el servicio está en la categoría, devuelve `[categoría, servicio]`. Si no está y no hay subcategorías, devuelve `null`. | Pide la ruta a cada subcategoría. | Si una subcategoría devuelve una ruta, le antepone el nombre de la categoría actual. La ruta se arma de adentro hacia afuera mientras las llamadas regresan. |
| `sumarServicios` (auxiliar) | Sin subcategorías, devuelve la suma de sus propios servicios. | Suma cada subcategoría. | Suma los servicios propios y los totales de las subcategorías. **No aplica descuento.** |
| `precioPaquete` (principal) | No es recursiva. | Llama una sola vez a `sumarServicios`. | Aplica el 10 % de descuento una sola vez, al final. |
| `serviciosEnRango` | Sin subcategorías, devuelve sus servicios con precio entre `min` y `max`. | Pide los servicios en rango a cada subcategoría. | Junta en un solo arreglo los propios y los de todas las subcategorías. Aquí no hay retorno temprano: hay que revisar todo. |

#### Complejidad

| Función | Complejidad | ¿Por qué? |
| --- | --- | --- |
| `buscarServicio` | $O(n)$ en el peor caso | Si el servicio no existe o es el último, visita todo; si lo encuentra antes, para. |
| `rutaDeServicio` | $O(n \cdot p)$ | Visita como máximo todo el catálogo y, al volver, copia la ruta en cada uno de los `p` niveles. |
| `precioPaquete` | $O(n)$ | `sumarServicios` visita cada categoría y servicio una vez; el descuento es O(1). |
| `serviciosEnRango` | $O(n)$ | Siempre visita todo el catálogo. |

`n` es la cantidad de categorías y servicios, y `p` es la profundidad del catálogo.

#### ¿Cómo sé que `buscarServicio` se detiene al encontrar?

En la prueba uso un "catálogo espía": una copia que anota el nombre de cada categoría
cuyos servicios se leen. Al buscar "Dermatología" solo se visitan Patitas, Consultas y
Especializada; Cirugías y Vacunas no se tocan. Al buscar "Peluquería", que no existe,
se visitan las 7 categorías.

#### El error más común: aplicar el descuento en cada llamada recursiva

Si el `* 0.9` se pone dentro de la función recursiva, cada nivel vuelve a descontar
el 10 % sobre un valor que ya venía descontado. Con "Cirugías":

| Llamada | Cálculo incorrecto | Resultado |
| --- | --- | --- |
| Esterilización | (280.000 + 350.000) × 0,9 | 567.000 |
| Limpieza dental | 150.000 × 0,9 | 135.000 |
| Cirugías | (0 + 567.000 + 135.000) × 0,9 | **631.800** |

El resultado correcto es 780.000 × 0,9 = **702.000**. La versión incorrecta cobra
**70.200 menos**: en la práctica aplica un 19 % de descuento (0,9 × 0,9 = 0,81), no un 10 %.

**¿Por qué es incorrecto?** El descuento es una regla del paquete, no de cada
subcategoría. Cada servicio debería descontarse una sola vez, pero con el error se
descuenta una vez por cada nivel que lo contiene: Gata recibe dos descuentos dentro de
Cirugías. Cuanto más profundo está un servicio, más descuento recibe:

| Paquete | Correcto | Incorrecto | Diferencia |
| --- | --- | --- | --- |
| Vacunas (1 nivel) | 117.000 | 117.000 | 0 |
| Consultas (2 niveles) | 351.000 | 329.400 | 21.600 |
| Cirugías (2 niveles) | 702.000 | 631.800 | 70.200 |
| Catálogo completo (3 niveles) | 1.170.000 | 970.380 | 199.620 |

Con Vacunas el error no se nota porque hay una sola llamada, y por eso es fácil que
pase desapercibido si solo se prueba con una categoría sin subcategorías.

**La solución** es separar las responsabilidades: `sumarServicios` (recursiva) solo
suma, y `precioPaquete` (no recursiva) aplica el descuento una vez sobre el total.

#### Resultado del programa

```
=== 1. buscarServicio ===
Primer nivel  (Consulta general): { nombre: 'Consulta general', precio: 60000 }
Más profundo  (Gata): { nombre: 'Gata', precio: 280000 }
No existe     (Peluquería): null
Categorías visitadas para encontrar Dermatología: [ 'Patitas', 'Consultas', 'Especializada' ]
Categorías visitadas buscando Peluquería: 7
✔ buscarServicio encuentra, devuelve null si no existe y se detiene al encontrar

=== 2. rutaDeServicio ===
Primer nivel  (Consulta general): Patitas › Consultas › Consulta general
Más profundo  (Gata): Patitas › Cirugías › Esterilización › Gata
No existe     (Peluquería): null
✔ rutaDeServicio devuelve la ruta completa o null

=== 3. precioPaquete (10 % de descuento una sola vez) ===
Vacunas: suma $130.000 → paquete $117.000
Esterilización: suma $630.000 → paquete $567.000
Cirugías: suma $780.000 → paquete $702.000
Patitas: suma $1.300.000 → paquete $1.170.000
Sin servicios: suma $0 → paquete $0
✔ precioPaquete de Cirugías es $702.000 (780.000 con 10 % de descuento)

=== 4. serviciosEnRango ===
Primer nivel  (40.000–50.000): [ 'Rabia' ]
Más profundo  (250.000–400.000): [ 'Gata', 'Perra' ]
Sin resultados (1–1.000): []
Criterio      (80.000–150.000): [
  'Consulta a domicilio',
  'Dermatología',
  'Cardiología',
  'Con anestesia',
  'Triple felina'
]
✔ serviciosEnRango(catalogo, 80000, 150000) devuelve los cinco servicios correctos

=== 5. El error del descuento repetido ===
Vacunas: correcto $117.000 | incorrecto $117.000 | diferencia $0
Cirugías: correcto $702.000 | incorrecto $631.800 | diferencia $70.200
Consultas: correcto $351.000 | incorrecto $329.400 | diferencia $21.600
Patitas: correcto $1.170.000 | incorrecto $970.380 | diferencia $199.620
✔ Con subcategorías, la versión incorrecta cobra de menos
```

#### Comparación

El resultado del programa **coincide con los criterios del reto**:

- **`rutaDeServicio`:** con "Gata" devuelve `["Patitas", "Cirugías", "Esterilización", "Gata"]`
  y con "Peluquería" devuelve `null`.
- **`precioPaquete`:** "Cirugías" da $702.000 (780.000 con 10 % de descuento).
- **`buscarServicio`:** deja de recorrer en cuanto encuentra el servicio (lo comprueba
  el catálogo espía).
- **`serviciosEnRango(catalogo, 80000, 150000)`:** devuelve los cinco servicios correctos:
  Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.
- **Tres casos por función:** cada una se probó con un servicio (o categoría) del primer
  nivel, uno del nivel más profundo y uno que no existe (o una categoría vacía).
- **El error del descuento repetido** quedó explicado con números.

Al coincidir todos los resultados no hubo errores que documentar (síntoma, hipótesis y
corrección).

## Mini Reto 11

#### Una lista enlazada también es recursiva

Una lista es un nodo seguido de otra lista más pequeña (la que empieza en
`nodo.siguiente`), o la lista vacía (`null`). Con esa idea agregué a `ListaEnlazada`
cuatro métodos recursivos. Cada uno llama a una función auxiliar que recibe un nodo:

| Método | Auxiliar | Caso base | Reducción | Combinación |
| --- | --- | --- | --- | --- |
| `tamanioRecursivo()` | `contarDesde(nodo)` | `nodo === null` → 0 | `contarDesde(nodo.siguiente)` | 1 + lo que devuelve |
| `costoTotalRecursivo()` | `sumarCostosDesde(nodo)` | `nodo === null` → 0 | `sumarCostosDesde(nodo.siguiente)` | `nodo.dato.costo` + lo que devuelve |
| `buscarRecursivo(condicion)` | `buscarDesde(nodo, condicion)` | `nodo === null` → `null`; o el nodo cumple → su dato | `buscarDesde(nodo.siguiente, condicion)` | Devuelve directamente lo que devuelve la llamada |
| `imprimirAlReves()` | `imprimirAlRevesDesde(nodo, mostrar)` | `nodo === null` → no hace nada | `imprimirAlRevesDesde(nodo.siguiente)` | Después de que regresa, muestra el dato actual |

También agregué `costoTotal()`, la versión iterativa del costo, para poder comparar.
Las pruebas están en `pruebas/recursiva.js`.

#### ¿Por qué `imprimirAlReves` no necesita arreglos ni pilas?

Porque la pila de llamadas hace ese trabajo. En `imprimirAlRevesDesde` el orden es:
**primero** se llama con el siguiente nodo y **después** se muestra el dato actual. Con
el historial de Lola:

```
imprimirAlRevesDesde(Vacunación)            ← espera
  imprimirAlRevesDesde(Control de peso)     ← espera
    imprimirAlRevesDesde(Limpieza dental)   ← espera
      imprimirAlRevesDesde(null)            → caso base, regresa
    muestra Limpieza dental                 (la última en entrar es la primera en salir)
  muestra Control de peso
muestra Vacunación
```

Cada llamada queda "pausada" en la pila con su nodo guardado, y las llamadas se
resuelven en orden LIFO: la última que entró (Limpieza dental) es la primera que
termina y muestra su dato. Es exactamente lo que haría una `Pila` del Mini Reto 7, solo
que la pila la administra JavaScript y no se ve en el código.

#### Recursivo vs. iterativo con Lola, Toby y Mía

| Mascota | Tamaño (iterativo / recursivo) | Costo total (iterativo / recursivo) | Vacunación (iterativo / recursivo) |
| --- | --- | --- | --- |
| Lola | 3 / 3 | $275.000 / $275.000 | 02/02 / 02/02 |
| Toby | 3 / 3 | $265.000 / $265.000 | 05/04 / 05/04 |
| Mía | 2 / 2 | $280.000 / $280.000 | sin registro / sin registro |

`imprimirAlReves` mostró los tres historiales en orden inverso, y coincide con
`aArreglo()` invertido. Con una lista vacía, las cuatro funciones llegan al caso base
de inmediato (0, 0, `null` y nada impreso).

#### Lista con 100.000 atenciones: desbordamiento de pila

| Operación | Resultado |
| --- | --- |
| `obtenerTamanio()` (iterativo) | 100.000 |
| `costoTotal()` (iterativo) | $100.000.000 |
| `tamanioRecursivo()` | ❌ `RangeError: Maximum call stack size exceeded` |
| `costoTotalRecursivo()` | ❌ `RangeError: Maximum call stack size exceeded` |
| `buscarRecursivo()` de la atención 1 | La encuentra (una sola llamada) |
| `buscarRecursivo()` de la atención 100.000 | ❌ `RangeError: Maximum call stack size exceeded` |
| `buscar()` (iterativo) de la atención 100.000 | La encuentra |

**¿Qué pasó?** Cada llamada recursiva ocupa un espacio (un *marco*) en la pila de
llamadas, y ese espacio no se libera hasta que la llamada termina. `contarDesde` no
puede terminar en el primer nodo hasta saber cuántos hay después, así que para 100.000
nodos necesita 100.000 llamadas abiertas al mismo tiempo. La pila de llamadas de Node.js
tiene un tamaño fijo y bastante pequeño: en mi equipo aguantó **unos 9.374 nodos**.
Pasado ese límite, Node lanza `RangeError: Maximum call stack size exceeded`.

**Relación con la memoria:** la versión recursiva usa memoria $O(n)$ en la pila (una
llamada por nodo), mientras que la iterativa usa $O(1)$: solo la variable `actual`, que
se reutiliza en cada vuelta del `while`. Las dos tardan $O(n)$, pero la recursiva tiene
un límite de tamaño que la iterativa no tiene.

`buscarRecursivo` de la atención 1 funcionó porque el dato está en el primer nodo y se
resuelve en una sola llamada: su memoria es $O(k)$, donde `k` es la posición del dato.

#### Tiempo y memoria de cada versión

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| --- | --- | --- | --- | --- |
| Tamaño | $O(1)$ con `obtenerTamanio()` (lee `tamanio`); $O(n)$ si se cuenta recorriendo | $O(1)$ | $O(n)$ | $O(n)$ |
| Costo total | $O(n)$ | $O(1)$ | $O(n)$ | $O(n)$ |
| Buscar | $O(n)$ en el peor caso | $O(1)$ | $O(n)$ en el peor caso | $O(n)$ en el peor caso ($O(k)$ si está en la posición k) |
| Imprimir al revés | $O(n)$ con una `Pila` o un arreglo auxiliar | $O(n)$ en el *heap* | $O(n)$ | $O(n)$ en la pila de llamadas |

#### Decisión: qué versión queda como oficial en el motor

| Operación | Versión oficial | Justificación |
| --- | --- | --- |
| Tamaño | **Iterativa** (`obtenerTamanio()`) | Es $O(1)$ porque la lista ya lleva la cuenta en `tamanio`. Contar recorriendo es más lento y la versión recursiva además se desborda. |
| Costo total | **Iterativa** (`costoTotal()`) | Mismo tiempo $O(n)$ pero memoria $O(1)$ y sin límite de tamaño. |
| Buscar | **Iterativa** (`buscar()`) | Mismo resultado y mismo tiempo, sin riesgo de desbordar la pila cuando el dato está lejos o no existe. |
| Imprimir al revés | **Recursiva** (`imprimirAlReves()`), con un límite conocido | El historial de una mascota tiene decenas de atenciones, muy lejos del límite de ~9.000, y el código recursivo es el más corto y claro. Cualquier versión necesita memoria $O(n)$ para invertir una lista simple. Si algún día hubiera que invertir listas enormes, usaría la `Pila` del Mini Reto 7, que guarda los nodos en el *heap* y no tiene ese límite. |

**Conclusión:** la recursión es natural para estructuras con forma de árbol, como el
catálogo de los Mini Retos 9 y 10, donde la profundidad es pequeña (3 o 4 niveles). En
una lista, la "profundidad" de la recursión es igual a su longitud, así que con muchos
datos se desborda. Por eso en el motor las operaciones de la lista quedan iterativas, y
las recursivas se conservan como ejercicio y para comparar.

#### Resultado del programa

```
=== 1. Recursivo vs. iterativo con los historiales reales ===

Lola
  Tamaño:       iterativo 3 | recursivo 3
  Costo total:  iterativo $275.000 | recursivo $275.000
  Vacunación:   iterativo 02/02 | recursivo 02/02
  Historial al revés (más reciente primero):
    20/05 | Limpieza dental | Dra. Ríos | $150.000
    15/03 | Control de peso | Dr. Gómez | $40.000
    02/02 | Vacunación anual | Dra. Ríos | $85.000

Toby
  Tamaño:       iterativo 3 | recursivo 3
  Costo total:  iterativo $265.000 | recursivo $265.000
  Vacunación:   iterativo 05/04 | recursivo 05/04
  Historial al revés (más reciente primero):
    05/04 | Vacunación anual | Dra. Ríos | $85.000
    12/01 | Radiografía de pata | Dr. Gómez | $120.000
    10/01 | Consulta por cojera | Dr. Gómez | $60.000

Mía
  Tamaño:       iterativo 2 | recursivo 2
  Costo total:  iterativo $280.000 | recursivo $280.000
  Vacunación:   iterativo sin registro | recursivo sin registro
  Historial al revés (más reciente primero):
    25/02 | Control posquirúrgico | Dra. Ríos | $0
    18/02 | Esterilización | Dra. Ríos | $280.000

✔ Las versiones recursivas dan los mismos resultados que las iterativas

=== 2. Casos borde: lista vacía ===
tamanioRecursivo: 0
costoTotalRecursivo: 0
buscarRecursivo: null
imprimirAlReves mostró: 0 atenciones
✔ Con la lista vacía el caso base responde de inmediato

=== 3. Lista con 100.000 atenciones ===
obtenerTamanio() (iterativo): 100.000
costoTotal() (iterativo): $100.000.000
tamanioRecursivo(): ❌ RangeError: Maximum call stack size exceeded
costoTotalRecursivo(): ❌ RangeError: Maximum call stack size exceeded
buscarRecursivo() de la atención 1: Atención 1
buscarRecursivo() de la atención 100.000: ❌ RangeError: Maximum call stack size exceeded
buscar() iterativo de la atención 100.000: Atención 100000
✔ Las versiones iterativas funcionan; las recursivas desbordan la pila

=== 4. ¿Hasta cuántos nodos aguanta la recursión en este equipo? ===
Límite aproximado: unos 9.374 nodos (varía según el equipo y la versión de Node)
✔ Prueba del Mini Reto 11 terminada
```

Al coincidir los resultados de las versiones recursivas e iterativas no hubo errores que
documentar (síntoma, hipótesis y corrección). El desbordamiento con 100.000 nodos no es
un error del código, sino el límite esperado de la recursión que este reto pedía
comprobar.

## Mini Reto 12 · Patitas v1.0

La demo de lanzamiento conecta el catálogo, la recepción de la mañana, una corrección con deshacer y rehacer, los historiales finales y la búsqueda con precio de paquete. Usa datos de ejemplo.

| Mini Reto | Qué se construyó y por qué |
|---:|---|
| 1 | Enlazar atenciones con nodos para seguir el historial en orden. |
| 2 | Guardar cabeza y cola para insertar al inicio o al final sin recorrer la lista. |
| 3 | Usar los enlaces anterior y siguiente para buscar, insertar y eliminar, incluso con una lista vacía. |
| 4 | Asociar cada mascota con su lista en un Map para acceder a cada historial por nombre. |
| 5 | Usar una cola enlazada para mantener el orden de llegada sin desplazar elementos. |
| 6 | Separar generales y urgencias en dos colas: primero urgencias y, dentro de cada grupo, por llegada. |
| 7 | Guardar las acciones en dos pilas para deshacer y rehacer en orden inverso. |
| 8 | Integrar recepción, editor e historiales en la simulación del sábado, incluida la sala vacía. |
| 9 | Recorrer el catálogo de forma recursiva porque cada subcategoría tiene la misma estructura. |
| 10 | Detener la búsqueda al encontrar el servicio, devolver su ruta y aplicar una sola vez el descuento al paquete. |
| 11 | Comparar la recursión y la iteración; conservar los recorridos iterativos para historiales largos. |
| 12 | Reunir las cinco secciones en una demo, organizar los módulos y agregar pruebas normales y de borde. |

La carpeta descargada no trae el historial de Git. El commit de lanzamiento y la verificación desde un clon se deben ejecutar en el repositorio original para conservar los commits anteriores.
