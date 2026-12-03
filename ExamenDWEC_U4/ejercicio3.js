// Examen UT4 - DWEC
// Alumno/a:Sihao_Li
// Modelo:A
// Ejercicio 3

// estandar - 2euro por kilo 
// urgente - 5urro por kilo
// premium - 3euro filos independientemente del peso
// calcula 4 kilo cambia urgente cambia premium
class Patrones{
    static ins = null;
    constructor(modalidad,precio){
        if(Patrones.ins){
            return Patrones.ins;
        }
        this.modalidad = modalidad;
        this.precio = precio;
    }

}