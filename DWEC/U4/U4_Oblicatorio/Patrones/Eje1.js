class Gestor {
    static #solo = null;
    #idoma = "espanio";
    #tema = "claro";
    #tamanio = 16;
    constructor() {
        if (Gestor.#solo != null) {
            return Gestor.#solo;
        }
        Gestor.#solo = this;
    }
    static getsolo() {
        if (Gestor.#solo === null) {
            new Gestor();
        }
        return Gestor.#solo;
    }
    getIdioma(){
        return this.#idoma;
    }
    getTema(){
        return this.#tema;
    }
    getTamanio(){
        return this.#tamanio;
    }
    setIdioma(idioma){
        this.#idoma = idioma;
    }
    setTema(tema){
        this.#tema=tema;
    }
    setTamario(tamanio){
        this.#tamanio=tamanio;
    }
}
const juan = new Gestor();
const dani = new Gestor();

console.log(juan.getIdioma());
console.log(juan.getTema());
console.log(juan.getTamanio());

juan.setIdioma("china");
juan.setTema("black");
juan.setTamario(20);

console.log(dani.getIdioma());
console.log(dani.getTema());
console.log(dani.getTamanio());

console.log(juan === dani);

console.log(Gestor.getsolo() === juan);