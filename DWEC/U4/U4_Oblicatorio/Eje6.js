class CalculadoraNotas {
    calcularMedia(...calificaciones) {
        if (calificaciones.length < 1 || calificaciones.length > 3) {
            throw new Error("Error");
        }

        if (calificaciones.length === 1) {
            return calificaciones[0];
        }

        const suma = calificaciones.reduce((total, calificacion) => total + calificacion, 0);
        return Math.round((suma / calificaciones.length) * 100) / 100;
    }
}

const calculadoraNotas = new CalculadoraNotas();

console.log(calculadoraNotas.calcularMedia(7));
console.log(calculadoraNotas.calcularMedia(6, 8));
console.log(calculadoraNotas.calcularMedia(5, 7, 9));
