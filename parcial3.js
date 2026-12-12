
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcularInteres(montoPrestamo) {

    let interes = 0;

    if (montoPrestamo <= 500) {
        interes = montoPrestamo * 0.05;
    } else if (montoPrestamo <= 1500) {
        interes = montoPrestamo * 0.08;
    } else {
        interes = montoPrestamo * 0.12;
    }

    return interes;
}

function gestionarPagos(deudaTotal, cuotaMensual) {

    let saldoPendiente = deudaTotal;
    let numeroMes = 0;

    console.log("\n===== DETALLE DE PAGOS =====");

    while (saldoPendiente > 0) {

        numeroMes++;

        let pagoMensual = 0;

        if (saldoPendiente < cuotaMensual) {
            pagoMensual = saldoPendiente;
        } else {
            pagoMensual = cuotaMensual;
        }

        saldoPendiente = saldoPendiente - pagoMensual;

        if (saldoPendiente < 0) {
            saldoPendiente = 0;
        }

        console.log("\nMes: " + numeroMes);
        console.log("Monto pagado: $" + pagoMensual.toFixed(2));
        console.log("Saldo pendiente: $" + saldoPendiente.toFixed(2));
    }

    return numeroMes;
}

rl.question("Ingrese el nombre del cliente: ", function(nombreCliente) {

    rl.question("Ingrese el monto del prestamo: $", function(entradaPrestamo) {

        let montoPrestamo = parseFloat(entradaPrestamo);

        if (isNaN(montoPrestamo) || montoPrestamo <= 0) {

            console.log("Error: El monto debe ser un numero mayor que cero.");
            rl.close();

        } else {

            rl.question("Ingrese la cuota mensual: $", function(entradaCuota) {

                let cuotaMensual = parseFloat(entradaCuota);

                if (isNaN(cuotaMensual) || cuotaMensual <= 0) {

                    console.log("Error: La cuota debe ser un numero mayor que cero.");
                    rl.close();

                } else {

                    let interesAplicado = calcularInteres(montoPrestamo);
                    let deudaTotal = montoPrestamo + interesAplicado;

                    let mesesNecesarios = gestionarPagos(deudaTotal, cuotaMensual);

                    console.log("\n===== REPORTE FINAL =====");
                    console.log("Cliente: " + nombreCliente);
                    console.log("Monto original: $" + montoPrestamo.toFixed(2));
                    console.log("Interes aplicado: $" + interesAplicado.toFixed(2));
                    console.log("Monto total de la deuda: $" + deudaTotal.toFixed(2));
                    console.log("Meses necesarios: " + mesesNecesarios);
                    console.log("Saldo pendiente final: $0.00");

                    rl.close();
                }
            });
        }
    });
});
