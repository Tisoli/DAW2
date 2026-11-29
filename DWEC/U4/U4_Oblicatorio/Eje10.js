class OperacionPago {
    constructor(cantidad) {
        if (new.target === OperacionPago) {
            throw new Error("Error");
        }
        this.cantidad = cantidad;
    }

    procesar() {
        throw new Error("Error");
    }
}

class PagoTarjeta extends OperacionPago {
    constructor(cantidad) {
        super(cantidad);
    }

    procesar() {
        return `Pago con tarjeta: ${this.cantidad} €`;
    }
}

const pagoTarjeta = new PagoTarjeta(35);

console.log(pagoTarjeta.procesar());

// const operacionInvalida = new OperacionPago(10);
// Al ejecutar esa instrucción se lanzaría un Error, porque el constructor comprueba
// que la instancia no se esté creando directamente desde OperacionPago y aborta la
// creación del objeto. Además, su método procesar() tampoco está implementado.
