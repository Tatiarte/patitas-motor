// Este archivo pertenece al MINI RETO 4 del día 1. Lo creé dentro de la carpeta src/ para generar el reporte de historiales de la clínica.
//Qué hace:
// 1. Carga en un RegistroClinico las 8 atenciones digitalizadas de Lola, Toby y Mía.
// 2. Por cada mascota recorre su historial con recorrer() y muestra cada atención.
// 3. Muestra el número de atenciones (obtenerTamanio) y el costo total.
// 4. Muestra la última vacunación usando buscar(), sin índices; si no hay, "sin registro".

const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos digitalizados
const atenciones = [
    ["Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 }],
    ["Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }],
    ["Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 }],
    ["Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 }],
    ["Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 }],
    ["Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }]
];

atenciones.forEach(([mascota, atencion]) => {
    registro.registrarAtencion(mascota, atencion);
});

function formatearCosto(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

// Reporte: historial, número de atenciones, costo total y última vacunación
registro.obtenerMascotas().forEach((mascota) => {
    const historial = registro.obtenerHistorial(mascota);

    console.log(`\n=== ${mascota} ===`);

    let total = 0;
    historial.recorrer((atencion) => {
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearCosto(atencion.costo)}`
        );
        total += atencion.costo;
    });

    const vacunacion = historial.buscar((atencion) => atencion.motivo.includes("Vacunación"));

    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${formatearCosto(total)}`);
    console.log(`Última vacunación: ${vacunacion ? vacunacion.fecha : "sin registro"}`);
});