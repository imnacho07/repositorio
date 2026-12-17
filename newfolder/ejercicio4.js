 function saludosdelay(callback, num){

    for(let i = 1;i<=num;i++){
        setTimeout(function() {
        callback();
     },i*2000); 
     console.log(i*2000);
    }
    

}
function saludar(){
    console.log("hola");
}
//saludosdelay(saludar,5);





//promesas, se ejecuta un  codigo, asumiento que la promesa
//  se cumplio
//y al final se verifica si esta se cumplio o no
function mipromesa(){

    return new Promise((resolve, reject) => {
    setTimeout(()=>{
        const exito = true;
        if(exito){
            resolve("La tarea se cumplio");
        }else{
            reject("EROR");
        }

    },2000);
});
}
//mipromesa
 //   .then((mensaje)=>{
   //     console.log(mensaje);
    //})
    //.catch((error)=>{
   //     console.log(error);
   // })

    //


//async await
//son el corazon del codigo asincronico
//Async es una palabra que declara a una funcion como asincronica., cuando una funcion se declafa con
//async
//Await; es una palabra clave que se usa DENTRO de async para pausar la ejecucion hasta que se resuelva
//la promesa

function espera1segundo(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve("completado papi!!");
        },1000);
    });
}

async function ejecutar() {
    console.log("inicio la ejecucion ");
    const resultado = await mipromesa();
    console.log(resultado);
    console.log("acabo la operacion");
}
ejecutar();