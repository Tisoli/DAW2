function crearContadorAccesos(nombrePagina) {
    let name = nombrePagina;
    let count = 0;

    return {
        registrarAcceso() { count++; },
        consultarAccesos() { return count; },
        consultarPagina() { return name; },
        reiniciarAccesos() { count = 0; }
    };
}

const contadorInicio = crearContadorAccesos("Inicio");

contadorInicio.registrarAcceso();
contadorInicio.registrarAcceso();
contadorInicio.registrarAcceso();

console.log("Página:", contadorInicio.consultarPagina());
console.log("Accesos acumulados:", contadorInicio.consultarAccesos());

contadorInicio.reiniciarAccesos();
console.log("Accesos después de reiniciar:", contadorInicio.consultarAccesos());
