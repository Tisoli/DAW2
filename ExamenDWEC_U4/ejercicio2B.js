// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 2B

class Entrada{
    #percio = 20;
    establecerPrecio(valor){
        if (valor > 0){
            this.#percio = valor;
        }
    }
    obtenerPrecio(){
        return this.#percio;
    }
}

const entradaVIP = Object.create(Entrada.prototype);

entradaVIP.recargo = 50;

entradaVIP.calcularPrecio = function(){
    return this.obtenerPrecio() + (this.obtenerPrecio() * this.recargo / 100);
};

console.log(entradaVIP.obtenerPrecio());    
console.log(entradaVIP.calcularPrecio());  
entradaVIP.establecerPrecio(40);
console.log(entradaVIP.calcularPrecio());    
