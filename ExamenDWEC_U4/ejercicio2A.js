// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 2A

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

const a = new Entrada();
console.log(a.obtenerPrecio());
console.log(a.establecerPrecio(300));
console.log(a.obtenerPrecio());
console.log(a.precio);

