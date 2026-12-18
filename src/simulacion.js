// Este archivo pertenece al MINIRETO 8 del día 2 (v0.2). Es la extensión de la
// simulación del Mini Reto 6: ahora integra Recepcion (dos colas), Editor (dos pilas),
// RegistroClinico y ListaEnlazada.
//
// Simulación por eventos, con las horas expresadas en minutos desde las 00:00
// (8:00 = 480). Cada atención dura 20 minutos y hay un solo consultorio.
// Regla: cuando el consultorio queda libre, primero se registran las llegadas con
// hora <= tiempo actual y luego se llama al siguiente. Si no hay nadie esperando,
// el reloj salta a la próxima llegada.
//
// Novedades del Mini Reto 8:
// 1. Cada atención terminada se registra en el historial de la mascota usando Editor.
// 2. Error simulado: la atención de Luna se registra por equivocación en el historial
//    de Toby. El programa detecta que no quedó en el historial de Luna, la corrige con
//    deshacer() y registra la atención en el lugar correcto.
// 3. Al final se muestra el reporte (orden, horas, esperas, promedios) y el historial
//    actualizado de cada mascota atendida.
// 4. Validación de seguridad: llamar al siguiente con la sala vacía muestra un mensaje
//    y no falla.
// Para ejecutarlo: node src/simulacion.js

const assert = require("node:assert");
const Recepcion = require("./dominio/Recepcion");
const Editor = require("./dominio/Editor");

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
const editor = new Editor();
const atendidos = [];

// Validación de seguridad: si la sala está vacía muestra un mensaje y devuelve null
function llamarConSeguridad() {
    const turno = recepcion.llamarSiguiente();

    if (turno === null) {
        console.log("Aviso: la sala está vacía, no hay nadie para llamar.");
        return null;
    }

    return turno;
}

// Registra la atención terminada a través del Editor.
// Error simulado: la de Luna se registra por equivocación en el historial de Toby.
function registrarEnHistorial(turno, atencion) {
    const mascotaRegistrada = turno.mascota === "Luna" ? "Toby" : turno.mascota;

    editor.agregar(mascotaRegistrada, atencion);

    // Detección: la atención debe estar en el historial de la mascota atendida
    const historial = editor.registro.obtenerHistorial(turno.mascota);
    const quedoBien = historial !== null && historial.buscar((a) => a === atencion) !== null;

    if (!quedoBien) {
        console.log(
            `Error detectado: la atención de ${turno.mascota} quedó en el historial de ${mascotaRegistrada}. Se corrige con deshacer.`
        );
        editor.deshacer();
        editor.agregar(turno.mascota, atencion);
    }
}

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

    const turno = llamarConSeguridad();

    if (turno === null) {
        break;
    }

    const inicio = tiempo;
    const espera = inicio - turno.llegada;
    tiempo += DURACION;

    atendidos.push({ ...turno, inicio, espera });

    registrarEnHistorial(turno, {
        horaInicio: aHora(inicio),
        horaFin: aHora(tiempo),
        motivo: turno.motivo,
        tipo: turno.tipo,
        esperaMin: espera
    });
}

// Reporte de atención y acumuladores para los promedios
let sumaUrgencias = 0, cantUrgencias = 0;
let sumaGenerales = 0, cantGenerales = 0;

console.log("\nReporte de atención");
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

// Historial actualizado de las mascotas atendidas
console.log("\nHistorial actualizado de las mascotas atendidas");
atendidos.forEach((a) => {
    const historial = editor.registro.obtenerHistorial(a.mascota);

    console.log(`\n${a.mascota}: ${historial.obtenerTamanio()} atención(es)`);
    historial.recorrer((x) => {
        console.log(`  ${x.horaInicio}-${x.horaFin} | ${x.motivo} | ${x.tipo} | espera ${x.esperaMin} min`);
    });
});

// Validación de seguridad: llamar al siguiente con la sala vacía
console.log("\nLlamando al siguiente con la sala vacía:");
assert.strictEqual(llamarConSeguridad(), null);

// Verificaciones automáticas
assert.strictEqual(atendidos.length, 7);

atendidos.forEach((a) => {
    const historial = editor.registro.obtenerHistorial(a.mascota);
    assert.strictEqual(historial.obtenerTamanio(), 1);
    assert.strictEqual(historial.cabeza.dato.motivo, a.motivo);
});

assert.strictEqual(editor.pilaDeshacer.tamanio(), 7);
assert.strictEqual(editor.pilaRehacer.tamanio(), 0);

console.log("\n✔ Las siete atenciones quedaron en los historiales correctos y la sala vacía no falla");