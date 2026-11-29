class Descuento {
    calcularDescuento(importe) {
        throw new Error("call hijo");
    }
}

class Habitual extends Descuento {
    calcularDescuento(importe) {
        return importe * 0.05;
    }
}

class Premium extends Descuento {
    calcularDescuento(importe) {
        return importe * 0.15;
    }
}

class Nuevo extends Descuento {
    calcularDescuento(importe) {
        return importe * 0.1;
    }
}

class SinDescuento extends Descuento {
    calcularDescuento(importe) {
        return 0;
    }
}

class Vip extends Descuento {
    calcularDescuento(importe) {
        return importe * 0.25;
    }
}

class CalculadoraImporte {
    #estrategia;

    constructor(estrategia) {
        this.cambiarEstrategia(estrategia);
    }

    cambiarEstrategia(estrategia) {
        this.#estrategia = estrategia;
    }

    consultarEstrategia() {
        return this.#estrategia;
    }

    calcularDescuento(importe) {
        return Math.round(
            this.#estrategia.calcularDescuento(importe) * 100
        ) / 100;
    }

    calcularImporteFinal(importe) {
        return Math.round(
            (importe - this.calcularDescuento(importe)) * 100
        ) / 100;
    }
}
const importeCompra = 200;

const calculadora = new CalculadoraImporte(new Habitual());
console.log(calculadora.calcularImporteFinal(importeCompra));

calculadora.cambiarEstrategia(new Premium());
console.log(calculadora.calcularImporteFinal(importeCompra));

calculadora.cambiarEstrategia(new Nuevo());
console.log(calculadora.calcularImporteFinal(importeCompra));

calculadora.cambiarEstrategia(new SinDescuento());
console.log(calculadora.calcularImporteFinal(importeCompra));

calculadora.cambiarEstrategia(new Vip());
console.log(calculadora.calcularImporteFinal(importeCompra));
