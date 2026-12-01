const ancho = "120px";
const alto = "80px";
const peso = "3.456kg";

const area = parseFloat(ancho) * parseFloat(alto);
const pesoRedondeado = parseFloat(peso).toFixed(2);

console.log("area =", area , "pxº2");
console.log("peso =", pesoRedondeado, "kg");
