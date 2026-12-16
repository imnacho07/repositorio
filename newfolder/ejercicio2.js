let estudiante = {
    nombre:"nicangri",
    edad:19,
    sexo:"falso",
    carrera:null

}
console.log(estudiante);
console.log(estudiante.sexo);
let lista = [13,22,13,47,43];
console.log(lista);

let fechaActual = new Date();
console.log(fechaActual);

function suma(a,b){
    return a+b;
}


function verestudiante(a){
    return a;
}

console.log(suma(3,2));

console.log(verestudiante(estudiante));

//Expresion regular
let expresionregular = /^[^\s@]+@[^\s@]+.[^\s@]+$/;
console.log(expresionregular.test("hola@gmail.com"));
console.log(expresionregular.test(estudiante.nombre));

for(let a of lista){ //MIRA DENTRO DE LA LISTA
    console.log(a);
} 
console.log("----------------------");
for(let a in lista){ //MIRA AFUERA DE LA LISTA, EN EL INDICE
    console.log(a);
}