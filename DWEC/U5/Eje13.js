const producto = 53;
const porCaja = 12;

const completas = Math.floor(producto / porCaja);
const necesarias = Math.ceil(producto / porCaja);
const sobrantes = producto % porCaja;

console.log("completas =", completas);
console.log("necesarias =", necesarias);
console.log("sobrantes =", sobrantes);
