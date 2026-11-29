
class Orden {
    comparar(a, b) {
        throw new Error("Implementar comparar");
    }
}

class OrdenPorNombre extends Orden {
    comparar(a, b) {
        return a.nombre.localeCompare(b.nombre, "es");
    }
}

class OrdenPorPrecioAscendente extends Orden {
    comparar(a, b) {
        return a.precio - b.precio;
    }
}

class OrdenPorPrecioDescendente extends Orden {
    comparar(a, b) {
        return b.precio - a.precio;
    }
}

class OrdenPorValoracionDescendente extends Orden {
    comparar(a, b) {
        return b.valoracion - a.valoracion;
    }
}

class OrdenPorValoracionAscendente extends Orden {
    comparar(a, b) {
        return a.valoracion - b.valoracion;
    }
}

class CatalogoProductos {
    #productos;
    #estrategia;

    constructor(productos, estrategia) {
        this.#productos = productos;
        this.#estrategia = estrategia;
    }

    cambiarCriterio(estrategia) {
        this.#estrategia = estrategia;
    }

    consultarProductos() {
        return [...this.#productos].sort(
            (a, b) => this.#estrategia.comparar(a, b)
        );
    }
}

const productos = [
    { nombre: "Teclado", precio: 35, valoracion: 4 },
    { nombre: "Monitor", precio: 180, valoracion: 5 },
    { nombre: "Ratón", precio: 20, valoracion: 3 },
    { nombre: "Auriculares", precio: 50, valoracion: 4 },
    { nombre: "Webcam", precio: 45, valoracion: 5 }
];

const catalogo = new CatalogoProductos(productos, new OrdenPorNombre());

console.log(catalogo.consultarProductos());

catalogo.cambiarCriterio(new OrdenPorPrecioAscendente());
console.log(catalogo.consultarProductos());

catalogo.cambiarCriterio(new OrdenPorPrecioDescendente());
console.log(catalogo.consultarProductos());

catalogo.cambiarCriterio(new OrdenPorValoracionDescendente());
console.log(catalogo.consultarProductos());

catalogo.cambiarCriterio(new OrdenPorValoracionAscendente());
console.log(catalogo.consultarProductos());
