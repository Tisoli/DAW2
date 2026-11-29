class ArticuloVivero {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    mostrarFicha() {
        return `${this.nombre} - ${this.precio} €`;
    }
}

class Planta extends ArticuloVivero {
    constructor(nombre, precio, necesitaSol) {
        super(nombre, precio);
        this.necesitaSol = necesitaSol;
    }

    recomendacion() {
        return this.necesitaSol ? "Colocar al sol" : "Colocar a la sombra";
    }
}

const romero = new Planta("Romero", 6, true);
const helecho = new Planta("Helecho", 4.5, false);

console.log("Ficha:", romero.mostrarFicha());
console.log("Recomendación:", romero.recomendacion());
console.log("Ficha:", helecho.mostrarFicha());
console.log("Recomendación:", helecho.recomendacion());
console.log("¿Planta conserva mostrarFicha()?", typeof romero.mostrarFicha === "function");
