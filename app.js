let intentos = 0;
const minimo = 1;
const maximo = 10;
let numeroSecreto = 0;
let listaSeleccionados = [];

function asignarTextoAElemento(elemento, texto){
    document.querySelector(elemento).innerHTML = texto;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if(numeroUsuario === numeroSecreto){
        asignarTextoAElemento('p', `¡Acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else { // El usuario no acertó
        asignarTextoAElemento('p', `El número secreto es ${(numeroUsuario < numeroSecreto) ? 'mayor' : 'menor'}.`);
        intentos++;
        limpiarCaja();
    }
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}

function generarNaturalSecreto() { // Número natural entre el valor mínimo y el máximo
    let numeroGenerado = Math.floor(Math.random()*maximo)+minimo;
    if(listaSeleccionados.length === maximo){
        asignarTextoAElemento('p', 'Ya se sortearon todos los números posibles.');
    }else{
        if(listaSeleccionados.includes(numeroGenerado)){
            return generarNaturalSecreto();
        }else{
            listaSeleccionados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function estadoInicial(){
    asignarTextoAElemento('h1', 'Juego del número secreto.');
    asignarTextoAElemento('p', `Seleccione un número del ${minimo} al ${maximo}.`);
    numeroSecreto = generarNaturalSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    limpiarCaja();
    mensajesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

estadoInicial();