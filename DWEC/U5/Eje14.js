function dameAleatorio(a,b){
    if(a < b){
        return Math.floor(Math.random()*(b-a+1))+a;
    }else if ( a > b){
        return Math.floor(Math.random()*(a-b+1))+b;
    }else{
        return false;
    }
}

console.log(dameAleatorio(1,10))


const now = new Date();
console.log(now);

const mes = new Date().getMonth();
console.log(mes+1);
const semana = new Date().getDay();
console.log(semana+1);
const anio = new Date().getFullYear();
console.log(anio);



function dameDiaSemana(num){
    let semana = ['Domingo','Lunes','Martes','Miercoles','Jueves','Viernes','Sabado'];
    if((num >=0) && (num <=6)){
        return semana[num];
    }else
        return false;
}
const ahora = new Date();
console.log(ahora.getDay())+ " "+ dameDiaSemana(ahora.getDay(ahora));




function countLeapYearsElapsed(startYear, yearsPassed) {
  if (!Number.isInteger(startYear) || !Number.isInteger(yearsPassed) || yearsPassed < 0) {
    return 0;
  }

  const endYear = startYear + yearsPassed;
  let count = 0;

  for (let y = startYear; y <= endYear; y++) {
    if (isLeapYear(y)) {
      count++;
    }
  }

  return count;
}

console.log(countLeapYearsElapsed(2000, 26));



function calcularTiempoDesdeNacimiento(fechaNacimiento) {
  const nacimiento = new Date(fechaNacimiento);
  const ahora = new Date();

  if (isNaN(nacimiento.getTime())) {
    throw new Error("Fecha de nacimiento no válida");
  }

  const diffMs = ahora - nacimiento; 

  const MS_POR_HORA = 1000 * 60 * 60;
  const MS_POR_DIA = MS_POR_HORA * 24;

  const totalHoras = Math.floor(diffMs / MS_POR_HORA);
  const totalDias = Math.floor(diffMs / MS_POR_DIA);

  return {
    totalDias,
    totalHoras,
  };
}
