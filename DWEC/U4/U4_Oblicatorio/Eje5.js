class GeneradorEtiquetas {
    crearEtiqueta() {
        const numeroArgumentos = arguments.length;

        if (numeroArgumentos < 1 || numeroArgumentos > 3) {
            throw new Error("Error");
        }

        const [nombre, categoria, codigo] = arguments;

        if (numeroArgumentos === 1) {
            return `Producto: ${nombre}`;
        }

        if (numeroArgumentos === 2) {
            return `${categoria} - ${nombre}`;
        }

        return `${categoria} - ${nombre} [${codigo}]`;
    }
}

const generador = new GeneradorEtiquetas();

console.log(generador.crearEtiqueta("Cuaderno"));
console.log(generador.crearEtiqueta("Cuaderno", "Papelería"));
console.log(generador.crearEtiqueta("Cuaderno", "Papelería", 125));
