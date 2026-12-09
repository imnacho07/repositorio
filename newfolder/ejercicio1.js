//let -> variable que se cambia
//const -> constante, no se modifica
//var -> es flexible, se puede cambiar de string a int

let nombre = "nico ";
let apellido = "cangri";
let pum = 5;
let edad = 20;
const num = Infinity;

console.log(nombre + " " + apellido);

let identification = `${nombre} con numero ${pum} apellido ${apellido}`
console.log(identification);

let bandera = true;

if(bandera){console.log("cangri weco")};

let edad2 = null; //apunta a una caja vacia, null
let edad3; //no apunta a nada, queda en el aire pero esta definida
console.log(edad2);
console.log(edad3);

