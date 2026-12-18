const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const catalogo = require("./src/dominio/catalogo");
const { contarServicios, listarCatalogo } = require("./src/dominio/recorridos");
const { buscarServicio, rutaDeServicio, precioPaquete } = require("./src/dominio/facturacion");

const pesos = valor => "$" + valor.toLocaleString("es-CO");
const hora = minutos => Math.floor(minutos / 60) + ":" + String(minutos % 60).padStart(2, "0");
const titulo = texto => console.log("\n" + texto);

function simularManana(editor) {
    const recepcion = new Recepcion();
    const turnos = [
        { mascota: "Toby", tipo: "General", llegada: 480, motivo: "Control de vacunas" },
        { mascota: "Max", tipo: "General", llegada: 485, motivo: "Revisión de piel" },
        { mascota: "Luna", tipo: "Urgencia", llegada: 490, motivo: "Intoxicación" },
        { mascota: "Kira", tipo: "Urgencia", llegada: 505, motivo: "Herida en pata" },
        { mascota: "Nala", tipo: "General", llegada: 520, motivo: "Desparasitación" }
    ];
    let minuto = turnos[0].llegada;
    let siguiente = 0;
    while (siguiente < turnos.length || recepcion.hayEsperando()) {
        while (siguiente < turnos.length && turnos[siguiente].llegada <= minuto) {
            recepcion.registrarLlegada(turnos[siguiente++]);
        }
        const turno = recepcion.llamarSiguiente();
        if (!turno) {
            minuto = turnos[siguiente].llegada;
            continue;
        }
        console.log(hora(minuto) + " | " + turno.mascota + " | " + turno.tipo +
            " | Espera: " + (minuto - turno.llegada) + " min");
        editor.agregar(turno.mascota, { motivo: turno.motivo, hora: hora(minuto) });
        minuto += 20;
    }
    if (!recepcion.hayEsperando()) console.log("Sala de espera vacía.");
}

function demo(nombre = "Gata") {
    console.log("Patitas v1.0 | Demostración con datos de ejemplo");
    titulo("1. Catálogo de servicios");
    listarCatalogo(catalogo);
    console.log("Servicios disponibles:", contarServicios(catalogo));

    titulo("2. Recepción de la mañana");
    const editor = new Editor();
    simularManana(editor);

    titulo("3. Corrección con deshacer y rehacer");
    const duplicado = { motivo: "Control duplicado por error", hora: "9:40" };
    const historialToby = editor.registro.obtenerHistorial("Toby");
    const cantidadToby = () => historialToby.obtenerTamanio();
    editor.agregar("Toby", duplicado);
    console.log("Registro incorrecto: Toby queda con", cantidadToby(), "atenciones.");
    console.log("Deshacer el registro incorrecto:", editor.deshacer(), "| atenciones:", cantidadToby());
    console.log("Rehacer para comprobar la operación:", editor.rehacer(), "| atenciones:", cantidadToby());
    editor.eliminar("Toby", atencion => atencion === duplicado);
    console.log("Corrección final: duplicado eliminado. Atenciones:", cantidadToby());

    titulo("4. Historiales finales");
    for (const mascota of editor.registro.obtenerMascotas()) {
        const historial = editor.registro.obtenerHistorial(mascota);
        console.log(mascota + " (" + historial.obtenerTamanio() + "):");
        historial.recorrer(atencion => console.log("  " + atencion.hora + " | " + atencion.motivo));
    }

    titulo("5. Búsqueda, ruta y paquete");
    const servicio = buscarServicio(catalogo, nombre);
    if (!servicio) {
        console.log("Servicio no encontrado:", nombre);
        return;
    }
    const ruta = rutaDeServicio(catalogo, nombre);
    let categoria = catalogo;
    for (const parte of ruta.slice(1, -1)) {
        categoria = categoria.subcategorias.find(sub => sub.nombre === parte);
    }
    console.log(ruta.join(" > ") + " | " + pesos(servicio.precio));
    console.log("Paquete " + categoria.nombre + " (10 % de descuento): " + pesos(precioPaquete(categoria)));
}

if (require.main === module) demo(process.argv.slice(2).join(" ") || undefined);
module.exports = { demo };
