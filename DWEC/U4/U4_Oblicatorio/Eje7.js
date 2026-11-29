class Aparato {
    constructor(horas) {
        this.horas = horas;
    }

    calcularConsumo() {
        return this.horas * 0.1;
    }
}

class Calefactor extends Aparato {
    constructor(horas, potencia) {
        super(horas);
        this.potencia = potencia;
    }

    calcularConsumo() {
        return this.horas * this.potencia;
    }
}

const aparato = new Aparato(4);
const calefactor = new Calefactor(4, 1.5);

console.log("Consumo del aparato general:", aparato.calcularConsumo(), "kWh");
console.log("Consumo del calefactor:", calefactor.calcularConsumo(), "kWh");
console.log("¿Ambos son Aparato?", aparato instanceof Aparato, calefactor instanceof Aparato);
