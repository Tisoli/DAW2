const recompensaBase = {
    compras: 0,

    calcularRecompensa() {
        throw new Error("Error");
    }
};

const recompensaBronce = Object.create(recompensaBase);
recompensaBronce.compras = 200;
recompensaBronce.calcularRecompensa = function () {
    return Math.round(this.compras * 0.05 * 100) / 100;
};

const recompensaOro = Object.create(recompensaBase);
recompensaOro.compras = 200;
recompensaOro.calcularRecompensa = function () {
    return Math.round(this.compras * 0.1 * 100) / 100;
};

const recompensaSinDefinir = Object.create(recompensaBase);
recompensaSinDefinir.compras = 200;

console.log("Compras:", recompensaBronce.compras, "€ | Recompensa bronce (5 %):", recompensaBronce.calcularRecompensa(), "€");
console.log("Compras:", recompensaOro.compras, "€ | Recompensa oro (10 %):", recompensaOro.calcularRecompensa(), "€");
console.log("¿Ambas recompensas comparten prototipo?", Object.getPrototypeOf(recompensaBronce) === Object.getPrototypeOf(recompensaOro));

// recompensaSinDefinir.calcularRecompensa();
// Al ejecutar esa llamada se lanzaría un Error, porque recompensaSinDefinir no aporta una implementación propia y hereda de recompensaBase el método abstracto, que lanza la excepción.
