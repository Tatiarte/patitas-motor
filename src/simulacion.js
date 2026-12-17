// Este archivo pertenece al MINIRETO 6 del día 2. Lo creé dentro de la carpeta src/
// para simular la mañana del sábado con un solo consultorio.
//
// Simulación por eventos, con las horas expresadas en minutos desde las 00:00
// (8:00 = 480). Cada atención dura 20 minutos.
// Regla: cuando el consultorio queda libre, primero se registran todas las llegadas
// con hora <= tiempo actual y luego se llama al siguiente. Si no hay nadie
// esperando, el reloj salta a la próxima llegada.

const Recepcion = require("./Recepcion");

const DURACION = 20;

function aMinutos(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return `${h}:${String(m).padStart(2, "0")}`;
}

const llegadas = [
    { hora: "8:00", mascota: "Toby",   tipo: "General",  motivo: "Control de vacunas" },
    { hora: "8:05", mascota: "Max",    tipo: "General",  motivo: "Revisión de piel" },
    { hora: "8:10", mascota: "Luna",   tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón",  tipo: "General",  motivo: "Corte de uñas" },
    { hora: "8:25", mascota: "Kira",   tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", mascota: "Nala",   tipo: "General",  motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky",  tipo: "Urgencia", motivo: "Dificultad para respirar" }
].map((l) => ({ ...l, llegada: aMinutos(l.hora) }));

const recepcion = new Recepcion();
const atendidos = [];

let tiempo = llegadas[0].llegada;
let siguienteLlegada = 0;

while (siguienteLlegada < llegadas.length || recepcion.hayEsperando()) {
    // Registrar todas las llegadas que ya ocurrieron
    while (siguienteLlegada < llegadas.length && llegadas[siguienteLlegada].llegada <= tiempo) {
        recepcion.registrarLlegada(llegadas[siguienteLlegada]);
        siguienteLlegada++;
    }

    // Nadie esperando: el reloj salta a la próxima llegada
    if (!recepcion.hayEsperando()) {
        tiempo = llegadas[siguienteLlegada].llegada;
        continue;
    }

    const turno = recepcion.llamarSiguiente();
    atendidos.push({ ...turno, inicio: tiempo, espera: tiempo - turno.llegada });
    tiempo += DURACION;
}

// Reporte y acumuladores para los promedios
let sumaUrgencias = 0, cantUrgencias = 0;
let sumaGenerales = 0, cantGenerales = 0;

console.log("Orden | Mascota | Tipo | Llegada | Atención | Espera (min)");
atendidos.forEach((a, i) => {
    console.log(`${i + 1} | ${a.mascota} | ${a.tipo} | ${a.hora} | ${aHora(a.inicio)} | ${a.espera}`);

    if (a.tipo === "Urgencia") {
        sumaUrgencias += a.espera;
        cantUrgencias++;
    } else {
        sumaGenerales += a.espera;
        cantGenerales++;
    }
});

console.log("\nEspera promedio urgencias:", (sumaUrgencias / cantUrgencias).toFixed(1), "min");
console.log("Espera promedio generales:", (sumaGenerales / cantGenerales).toFixed(1), "min");