// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 1A

const impresora = {
    nombre: "ImpresoraA",
    precioPagina: 0.1,
    maxPagina: 100,
    trabajos: [],

    registrarTrabajo(paginas) {
        if (paginas > 0 && paginas <= this.maxPagina) {
            this.trabajos.push(paginas);
            return true;
        }
        return false;
    },

    calcularTotalPaginas() {
        let total = 0;
        for (let i = 0; i < this.trabajos.length; i++) {
            total += this.trabajos[i];
        }
        return total;
    },

    calcularCosteTotal() {
        return this.calcularTotalPaginas() * this.precioPagina;
    }
};

impresora.registrarTrabajo(50);

const registrado = impresora.registrarTrabajo(120);

if (!registrado) {
    console.log("NO ha podido registrarse: supera el máximo de " + impresora.maxPagina + " páginas.");
}
console.log(impresora.nombre);
console.log("Se imprimieron un total de:" + impresora.trabajos +" Coste: "+ impresora.calcularCosteTotal())
