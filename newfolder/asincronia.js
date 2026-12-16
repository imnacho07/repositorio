//callback
//una funcion que tiene de argumento a una funcion
//el argumento que le dare
function ejecutar2segundosdespues(callback){
    setTimeout(function() {
        callback();
     },2000); //el timeout esta en milisegundoss
}

//
function choripan(){
    console.log("hola");
}
ejecutar2segundosdespues(choripan);
ejecutar2segundosdespues(choripan);
ejecutar2segundosdespues(choripan);