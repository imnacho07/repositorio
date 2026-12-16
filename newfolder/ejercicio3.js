let pan = ['🥐'];
let pansito = pan;
let palabra = "nicangri";


pansito.push('🥖');
console.log(pansito);
console.log(pan);
console.log(palabra.length);
console.log(palabra[0]+palabra[1]);
//si esta dentro del string
console.log(palabra.includes("ni"));
console.log(palabra.includes("JO"));
//donde esta en la palabra, osea la posicion
console.log(palabra.indexOf("ni"));
console.log(palabra.indexOf("JO"));

//con que empieza y termina
console.log(palabra.startsWith("n"));
console.log(palabra.endsWith("JO"));

const persona = {
    nombre:"femboy",
    edad:19,
    saludar: function(){
        console.log("olaa soi " + this.nombre + "y tengo " + this.edad);
    },
    direcion: {
        ciudad:"nacimiento",
        pais:"chile"
    }
}
persona.saludar();