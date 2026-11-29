class TarjetaPuntos {
    #puntos;

    constructor(nombre, puntos) {
        this.nombre = nombre;
        this.#puntos = puntos;
    }

    consultarPuntos() {
        return this.#puntos;
    }

    sumarPuntos(cantidad) {
        if (cantidad <= 0) {
            throw new Error("La cantidad de puntos debe ser mayor que cero");
        }
        this.#puntos += cantidad;
    }

    canjearPuntos(cantidad) {
        if (cantidad <= 0) {
            throw new Error("La cantidad de puntos debe ser mayor que cero");
        }
        if (cantidad > this.#puntos) {
            throw new Error("No hay puntos suficientes para realizar el canje");
        }
        this.#puntos -= cantidad;
    }
}

const nora = new TarjetaPuntos("Nora", 40);

console.log("Titular:", nora.nombre);
console.log("Puntos iniciales:", nora.consultarPuntos());

nora.sumarPuntos(15);
console.log("Puntos después de sumar 15:", nora.consultarPuntos());

nora.canjearPuntos(20);
console.log("Puntos después de canjear 20:", nora.consultarPuntos());

// El acceso directo a un campo privado desde fuera de la clase no está permitido:
// console.log(nora.#puntos);
// El nombre #puntos solo existe dentro del cuerpo de la clase TarjetaPuntos, por lo
// que esa instrucción provocaría un error de sintaxis y el programa no se ejecutaría.
