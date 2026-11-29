const recursoMuseo = {
    consultarUbicacion() {
        return "Sala principal";
    }
};

const obraDigital = Object.create(recursoMuseo);

obraDigital.titulo = "Paisaje interactivo";
obraDigital.formato = "Animación";
obraDigital.mostrarFormato = function () {
    return this.formato;
};

console.log("Título:", obraDigital.titulo);
console.log("Formato:", obraDigital.mostrarFormato());
console.log("Ubicación:", obraDigital.consultarUbicacion());
console.log("¿recursoMuseo es el prototipo de obraDigital?", Object.getPrototypeOf(obraDigital) === recursoMuseo);
