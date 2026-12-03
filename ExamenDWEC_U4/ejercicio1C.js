// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 1C

function crearImpresora(nombre, precioPagina, maxPagina) {
    this.nombre = nombre;
    this.precioPagina = precioPagina;
    this.maxPagina = maxPagina;
    this.trabajos = [];

    registrarTrabajo = function (paginas) {
        if (paginas > 0) {
            this.trabajos.push(paginas);
            return true;
        }
        return false;
    }

    calcularTotalPaginas = function () {
        let total = 0;
        for (let i = 0; i < this.trabajos.length; i++) {
            total += this.trabajos[i];
        }
        return total;
    }
    calcularCosteTotal = function () {
        return this.calcularTotalPaginas() * this.precioPagina;

    }
}


const fabrica = new crearImpresora("Impresora_C",0.15,150);
registrarTrabajo(50);
registrarTrabajo(120);
if (!registrado) {
    console.log("NO ha podido registrarse: supera el maximo de " + fabrica.maxPagina + " paginas.");
}
console.log(fabrica.nombre);

console.log("Se imprimieron un total de:" + fabrica.trabajos +" Coste: "+ impresora.calcularCosteTotal());