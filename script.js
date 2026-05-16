let pantalla = document.getElementById('pantalla');

let caseCalculadora = document.getElementById('case');


caseCalculadora.addEventListener('click', escribirEnPantalla);





function escribirEnPantalla(e){
    let boton = e.target; // boton

    switch(boton.value){
        case "1":
            pantalla.placeholder = boton.value
        break;
        case "2":
        break;
    }
}


function sumar(a,b){

}

function multiplicar(a,b){

}

function dividir(a,b){

}

function restar(){

}

function borrar(){

}