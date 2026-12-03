// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 1B

class Impresora {
    constructor(nombre, precioPagina, maxPagina) {
        this.nombre = nombre;
        this.precioPagina = precioPagina;
        this.maxPagina = maxPagina;
        this.trabajos = [];
    }

    registrarTrabajo(paginas) {
        if (paginas > 0 && paginas <= this.maxPagina) {
            this.trabajos.push(paginas);
            return true;
        }
        return false;
    }

    calcularTotalPaginas() {
        let total = 0;
        for (let i = 0; i < this.trabajos.length; i++) {
            total += this.trabajos[i];
        }
        return total;
    }

    calcularCosteTotal() {
        return this.calcularTotalPaginas() * this.precioPagina;
    }
}

const impresora = new Impresora("Impresora_B",0.2,80);
impresora.registrarTrabajo(50);

const registrado = impresora.registrarTrabajo(120);
if (!registrado) {
    console.log("NO ha podido registrarse: supera el maximo de " + impresora.maxPagina + " paginas.");
}
console.log(impresora.nombre);

console.log("Se imprimieron un total de:" + impresora.trabajos +" Coste: "+ impresora.calcularCosteTotal())