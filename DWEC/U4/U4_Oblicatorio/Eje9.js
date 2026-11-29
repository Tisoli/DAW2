class SensorHumedad {
    constructor(porcentaje) {
        this.porcentaje = porcentaje;
    }

    obtenerLectura() {
        return `Humedad: ${this.porcentaje}%`;
    }
}

class SensorLuz {
    constructor(lux) {
        this.lux = lux;
    }

    obtenerLectura() {
        return `Luz: ${this.lux} lux`;
    }
}

function mostrarLectura(sensor) {
    console.log(sensor.obtenerLectura());
}

const sensorHumedad = new SensorHumedad(65);
const sensorLuz = new SensorLuz(400);

mostrarLectura(sensorHumedad);
mostrarLectura(sensorLuz);
console.log("¿Comparten prototipo?", Object.getPrototypeOf(sensorHumedad) === Object.getPrototypeOf(sensorLuz));
