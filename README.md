# Patitas-Motor

Motor de historial clínico para la clínica veterinaria Patitas. Cada atención
médica se guarda como un nodo que apunta a la siguiente, formando una lista
enlazada construida desde cero en JavaScript.

## Estado actual: Mini Reto 1

Se representan las atenciones de Lola (gata de 4 años) como nodos enlazados
manualmente, se recorren con un ciclo `while` y se calcula el costo total del
historial.

## Requisitos

- Node.js
- Git

## Estructura

```
patitas-motor/
├── src/
│   └── Nodo.js        # Clase Nodo (dato y siguiente)
├── pruebas/
│   └── nodos.js       # Tres atenciones enlazadas y recorridas
├── bitacora.md        # Diagramas y explicaciones
└── README.md
```

## Cómo ejecutarlo

```
node pruebas/nodos.js
```

Resultado esperado: las tres atenciones en orden cronológico (vacunación,
control de peso y limpieza dental) y el costo total del historial: $275.000.

## Conceptos practicados

- Clases en JavaScript (`class`, `constructor`, `this`)
- `module.exports` y `require`
- Referencias entre objetos
- Recorrido con `while (actual !== null)`