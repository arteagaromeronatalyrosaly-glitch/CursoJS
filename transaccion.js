const LIMITE_REINTENTOS = 3;
let saldoCuenta = 100;
const MENSAJE_EXITO = "Transacción finalizada.";

function procesarTransaccion() {
    let intento = 0;

    do {
        console.log("Conectando...");
        intento++;
        let montoInvalido = "50" - "veinte";
        saldoCuenta= saldoCuenta + montoInvalido;
        
        if (isNaN(saldoCuenta)) {
            console.log("Error crítico en el saldo.");
            return;
        }
    } while (intento < LIMITE_REINTENTOS);
        switch (true) {
            case (saldoCuenta > 0):
                console.log("Rendimiento regular.");
                break;
            case (saldoCuenta <= 0):
                console.log("Cuenta en números rojos.");
                break;
            default: 
                console.log("El estado del saldo no es válido.");
        }
}
procesarTransaccion();
console.log(MENSAJE_EXITO);
