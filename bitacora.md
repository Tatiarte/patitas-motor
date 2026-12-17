 
## Proyecto Patitas-Motor

### Mini Reto 1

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
no hay ningún camino desde `cabeza` hasta ellos, así que quedan desarticulados.

**¿Se pierden de la memoria?**
En este caso no, porque en nodos.js todavía tenemos las variables `controlPeso` y
`limpiezaDental` que los referencian. Pero si la única forma de llegar a ellos
fuera la cadena desde `cabeza`, quedarían inalcanzables y JavaScript los
eliminaría de la memoria.

**Conexión con el problema de Patitas:**
Es lo que dijo la directora médica: "si alguien saca una hoja, ya no sabemos qué
pasó después". Al perder un enlace, las atenciones siguientes no se borran de
inmediato, pero el historial ya no puede llegar a ellas.

### Mini Reto 2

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

#### Resultados luego del análisis:
1. Lista vacía: cabeza y cola comienzan en null. Al agregar el primer nodo, ambas referencias apuntan al mismo nodo.
2. Inserción al inicio: el nuevo nodo apunta a la antigua cabeza y luego cabeza se actualiza. La cola no cambia, excepto cuando la lista estaba vacía.
3. Inserción al final: la antigua cola conecta su propiedad siguiente con el nuevo nodo y luego cola se actualiza. La cabeza no cambia, excepto cuando la lista estaba vacía.

#### Complegidad algoritmica:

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


## día 2: 

Cola- Recepcion - Pila - Editor - Simulacion

Recorrido de hoy
la pila --- la cola --- tipos de cola --- pila vs cola (comparación)

Las pilas y las colas son estructuras lineales como la lista enlazada pero con reglas estrictas de cómo entran y salen los elementos:
Empezamos por la PILA, que sigue el principio LIFO: el último en entrar es el primero en salir.

Pensemos en una pila de platos, el ultimo que pongo es el primero que retiro. 

La pila tiene tres operaciones:

1. Push() inserta un elemento en la parte superior. Si hago push de 10, 20, 30, entonces 30 queda arriba
2. pop() elimina el elemento de arriba, o sea el 30 para el caso del ejemplo 
3. peek() mira el elemento superior sin eliminarlo.

Las tres son O(1) --> Tiempo constante

Las pilas están en la evaluacion de expresiones matematicas, algoritmos de retroceso, historial de navegador, en la pila de llamadas de funciones y en el deshacer y rehacer de los editores.

Cola
Sigue el principio de FIFO --> el primero en entrar es el primero en salir
como la fila en un banco, la primera de la fila es la primera en ser atendida
sus operaciones:
1. enqueue (x) Inserta un elemento al final de la cola
2. dequeue() Elimina el primero, el mas antiguo
3. front() Mira el primero sin sacarlo

Tambien son O(1) por eso las colas son tan eficientes

Tres tipos de colas:
Cola simple: sigue estrictamente el principio FIFO
Cola circular: el último elemento se conecta con el inicio para aprovechar mejor la memoria
Cola de prioridad: los elementos no se procesan por orden de llegada sino por su prioridad.

Pila es LIFO se inserta con push se elimina con pop y el uso comun con Backtracking
COLA es FIFO se inserta con enqueue se elimina con dequeue y el uso común en Gestión de procesos

A la recepción en el minireto 5 construimos la sala de espera, una clase cola con referencias al frente y al final reutilizando la clase nodo, encolar y desencolar no pueden tener ciclos y la comparas con un arreglo. Un arreglo con shift() funciona pero cada shift mueve todos los elementos, midelo con 100.000 turnos en las dos implementaciones (console.time) 

Minireto 6, urgencias primero
La recepcion tiene dos colas: urgencias y generales
Urgencias se atienden antes que cualquier consulta general pero en cualquier tipo se respeta el orden de llegada.
Se prueba con la mañana del sabado 7 mascoras 1 consultorio y 20 minutos por atención

Toby entra a las 8, a las 8:20 consultorio queda libre, estan esperando a Max que llego a las 8:05 y Luna a urgencias a las 8:10 quién sigue? sigue luna porque es una urgencia y va primero, el resto de la mañana lo calculo yo en la bitácora a mano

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