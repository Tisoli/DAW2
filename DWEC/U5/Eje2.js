const archivos = ["informe.pdf", "foto.JPG", "manual.PDF", "index.html ", "logo.png", "pdf.txt"];


function damePDF(archiv){
    let nombre;
    let aux;
    for(let i = 0; i< archiv.length;i++){
        nombre = archiv[i];
        aux = nombre.toUpperCase();
        if(aux.endsWith(".PDF")){
            console.log(nombre.substring(0,nombre.indexOf(".")));
        }
    }
}

/*
archivos
  .filter(nombre => nombre.trim().toLowerCase().endsWith(".pdf"))
  .forEach(nombre => console.log(nombre));
*/
