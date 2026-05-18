let pantalla = document.getElementById('pantalla');

let caseCalculadora = document.getElementById('case');


caseCalculadora.addEventListener('click', escribirEnPantalla);

let operacionesString = [] // guarda lo que se escribe en la pantalla como un array
let currentResult = 0; // el rusltado actual

let currentNumbers = [] 
let a=0.0
let b=0.0
let operacion =""


function escribirEnPantalla(e){
    let boton = e.target; // boton

    switch(boton.value){
        case "1":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')
        break;
        case "2":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break; 
        case "3":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "4":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        case "5":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "6":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "7":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "8":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "9":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')

        break;
        case "0":
            operacionesString.push(boton.value)
            pantalla.value = operacionesString.join('')
        break;
        case "+":
            a=parseFloat(pantalla.value)
            pantalla.value = []
            operacionesString=[]
            operacion="+"
        break;
        case "-":
            a=parseFloat(pantalla.value)
            pantalla.value = []
            operacionesString=[]
            operacion="-"
        break;
        case "/":
            a=parseFloat(pantalla.value)
            pantalla.value = []
            operacionesString=[]
            operacion="/"
        break;
        case "*":
            a=parseFloat(pantalla.value)
            pantalla.value = []
            operacionesString=[]
            operacion="*"
        break;
        case "=":
        b=parseFloat(operacionesString)
        pantalla.value=[]
        switch(operacion){
            case "+":
                pantalla.value=sumar(a,b)
                break;
            case "-":
                pantalla.value=restar(a,b)
                break;
            case "/":
                pantalla.value=dividir(a,b)
                break;
            case "*":
                pantalla.value=multiplicar(a,b)
            break;
        }
        break;
        case "AC":
            operacionesString = []
            pantalla.value = operacionesString.join('')
        break;
    }
}


function sumar(a,b){
    return a + b;
}

function multiplicar(a,b){
    return a*b
}

function dividir(a,b){
    return a/b
}

function restar(a,b){
    return a-b
}

