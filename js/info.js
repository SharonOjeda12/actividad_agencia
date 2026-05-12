// ─── DECLARACIÓN DE VARIABLES ─────────────────────────────

let cliente;
let opcion;
let servicio;
let detalle;
let valor;
let asesor;
let totalVentas;
let cantidad;
let continuar;
let resumen;

// ─── VARIABLES INICIALES ──────────────────────────────────

totalVentas = 0;
cantidad = 1;
resumen = "";

// ─── REGISTRO DE VENTAS ───────────────────────────────────

do {

  cliente = prompt("Ingrese el nombre del cliente:");

  opcion = prompt(
    "Seleccione un servicio:\n" +
    "1 → Tiquetes aéreos\n" +
    "2 → Hospedaje en hoteles\n" +
    "3 → Alquiler de vehículos\n" +
    "4 → Pasadías turísticos"
  );

  servicio = "";
  detalle = "";
  valor = 0;
  asesor = "";

  // ─── SWITCH PRINCIPAL ──────────────────────────────────

  switch (opcion) {

    // TIQUETES
    case "1":

      servicio = "Tiquetes aéreos";
      asesor = "Stefanny";

      opcion = prompt(
        "Seleccione destino:\n" +
        "1 → Europa\n" +
        "2 → Asia\n" +
        "3 → África"
      );

      switch (opcion) {

        case "1":
          detalle = "Europa";
          valor = 500000;
          break;

        case "2":
          detalle = "Asia";
          valor = 1500000;
          break;

        case "3":
          detalle = "África";
          valor = 2000000;
          break;

        default:
          detalle = "Destino inválido";
      }

      break;

    // HOSPEDAJE
    case "2":

      servicio = "Hospedaje en hoteles";
      asesor = "Samuel";

      let noches = parseInt(
        prompt("¿Cuántas noches desea hospedarse?")
      );

      detalle = noches + " noches";
      valor = noches * 100000;

      break;

    // VEHÍCULOS
    case "3":

      servicio = "Alquiler de vehículos";
      asesor = "Sharon";

      opcion = prompt(
        "Seleccione vehículo:\n" +
        "1 → Moto\n" +
        "2 → Carro\n" +
        "3 → Camioneta"
      );

      switch (opcion) {

        case "1":
          detalle = "Moto";
          valor = 20000;
          break;

        case "2":
          detalle = "Carro";
          valor = 30000;
          break;

        case "3":
          detalle = "Camioneta";
          valor = 40000;
          break;

        default:
          detalle = "Vehículo inválido";
      }

      break;

    // PASADÍAS
    case "4":

      servicio = "Pasadías turísticos";
      asesor = "Santiago";

      opcion = prompt(
        "Seleccione destino:\n" +
        "1 → Playa\n" +
        "2 → Montañas\n" +
        "3 → Desierto"
      );

      switch (opcion) {

        case "1":
          detalle = "Playa";
          valor = 40000;
          break;

        case "2":
          detalle = "Montañas";
          valor = 50000;
          break;

        case "3":
          detalle = "Desierto";
          valor = 60000;
          break;

        default:
          detalle = "Destino inválido";
      }

      break;

    default:

      servicio = "Servicio inválido";
  }

  // ─── IF ────────────────────────────────────────────────

  if (valor > 0) {

    totalVentas += valor;

    resumen +=
      "<p><span class='label'>Venta " + cantidad + ":</span><br>" +
      "Cliente: " + cliente + "<br>" +
      "Servicio: " + servicio + "<br>" +
      "Detalle: " + detalle + "<br>" +
      "Asesor: " + asesor + "<br>" +
      "Valor: $" + valor.toLocaleString("es-CO") +
      "</p>";

    cantidad++;

  } else {

    alert("No se registró la venta.");
  }

  continuar = prompt("¿Desea registrar otra venta? (si/no)");

} while (continuar !== null &&
         continuar.toLowerCase() === "si");

// ─── RESULTADOS ──────────────────────────────────────────

document.write("<h1>TravelWorld Experience</h1>");

document.write("<div class='card'>");

document.write(resumen);

document.write("<hr>");

document.write(
  "<p><span class='label'>Total ventas:</span> $" +
  totalVentas.toLocaleString("es-CO") +
  "</p>"
);

document.write(
  "<p><span class='label'>Cantidad de ventas:</span> " +
  (cantidad - 1) +
  "</p>"
);

document.write("</div>");