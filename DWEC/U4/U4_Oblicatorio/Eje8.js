const saludoBase = {
    nombre: "",

    saludar() {
        return `Bienvenido, ${this.nombre}`;
    }
};

const saludoFormal = Object.create(saludoBase);
saludoFormal.nombre = "Elena";
saludoFormal.saludar = function () {
    return `Buenos días, Sra. ${this.nombre}`;
};

const saludoInformal = Object.create(saludoBase);
saludoInformal.nombre = "Mario";

console.log("Saludo formal:", saludoFormal.saludar());
console.log("Saludo informal:", saludoInformal.saludar());
console.log("¿saludoInformal hereda saludar() de saludoBase?", saludoInformal.hasOwnProperty("saludar") === false);
console.log("¿saludoFormal tiene su propia implementación?", saludoFormal.hasOwnProperty("saludar"));

// El mismo método saludar() produce mensajes diferentes porque cada objeto lo resuelve en su propia cadena de prototipos: saludoFormal define una versión propia, que es la que se ejecuta, mientras que saludoInformal no la redefine y hereda la de saludoBase.
