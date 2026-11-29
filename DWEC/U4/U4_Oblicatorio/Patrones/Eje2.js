class Noti{
    static #solo = null;
    #notificaciones = [];

    constructor() {
        if (Noti.#solo != null) {
            return Noti.#solo;
        }
        Noti.#solo = this;
    }
    static getsolo() {
        if (Noti.#solo === null) {
            new Noti();
        }
        return Noti.#solo;
    }

    addNoti(datos){
        this.#notificaciones.push(datos);
    }
    getNoti(){
        return[...this.#notificaciones];
    }
    getNotiLong(){
        return[this.#notificaciones.length];
    }
    eliminarNoti(){
        this.#notificaciones=[];
    }
}

const noti1 = new Noti();
const noti2 = new Noti();

noti1.addNoti("hello");
noti2.addNoti("hellllo");
noti2.addNoti("heeeeello");

console.log(noti2.getNoti());
console.log(noti2.getNotiLong());

noti2.eliminarNoti();

console.log(noti1.getNoti());
console.log(noti1.getNotiLong());

console.log(noti1 === noti2);
