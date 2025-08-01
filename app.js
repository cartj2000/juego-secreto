//variables
/*

//tarea 1

alert("¡Bienvenida y bienvenido a nuestro sitio web!");
let nombreVendedor="Lua";
let edadVendedor=25;
let numeroDeVentas=50;
let saldoDisponible=1000;
alert("¡Error! Completa todos los campos");
let mensajeDeError="¡Error! Completa todos los campos";
alert(mensajeDeError);
let nombre=prompt("nombre de usuario:");
let edad=prompt("¿Cuál es tu edad?");

if(edad >= 18){
    alert("¡Puedes obtener tu licencia de conducir!");
} 

let diaSemana = prompt("¿Qué día de la semana es hoy?");

if(diaSemana=="Sabado"||diaSemana=="Domingo"){
    alert("¡Buen fin de semana!");
}
else{
    alert("¡Buena semana!");

let numeroPositivoONegativo = prompt("Indica un número positivo o negativo");
if(numeroPositivoONegativo >= 0){
    alert("El número es positivo");
  }
else{
    alert("El número es negativo");
}

let puntuacion = prompt("¿Cuál es tu puntuación?");

if(puntuacion >= 100){
    alert("¡Felicidades, has ganado!");
    }
else{
    alert("Intentalo nuevamente para ganar.");
    }

let saldo = prompt("¿Cuál es tu saldo?");
alert(`el saldo de tu cuenta es ${saldo}`);

let nombreNuevo = prompt ("Cual es tu nombre ?");
alert(`Bienvenido ${nombreNuevo}`);

*/


/* 

//tarea 2

let contarProgresivo = 1;
while(contarProgresivo <= 10){
    alert(`Contador: ${contarProgresivo}`);
    contarProgresivo++;
}



let contarRegresivo = 10;
while(contarRegresivo >= 0){
    alert(`Contador: ${contarRegresivo}`);
    contarRegresivo--;
}


// regresivo
let numeroAbajo = prompt ("cual es tu número?");
let contadorAbajo = numeroAbajo;
let contadorModificado = 0;
while(contadorAbajo >= 0){
    alert(`Contador: ${contadorModificado}`);
//    console.log(contadorModificado);
    contadorAbajo-= 1;
    contadorModificado+= 1;
}


// progresivo
let numeroArriba = prompt ("cual es tu número?");
let contadorArriba = 0;
while(contadorArriba <= numeroArriba){
    alert(`Contador: ${contadorArriba}`);
//    console.log(contadorArriba);
    contadorArriba+= 1;
}

*/

/*

//tarea 3

let mensajeBienvenida = "¡Bienvenida y bienvenido a nuestro sitio web!";
console.log(mensajeBienvenida);

let nombreBienvenida = "Carlos";
console.log("Hola, " + nombreBienvenida);

alert("Hola, " + nombreBienvenida);

let lenguajeProgramacion = prompt("¿Cuál es el lenguaje de programación que más te gusta?");
console.log(lenguajeProgramacion);

let valor1 = 15;
let valor2 = 10;
let resultadoSuma = valor1 + valor2;
console.log("La suma de " + valor1 + " y " + valor2 + " es igual a " + resultadoSuma);

let resultadoResta = valor1 - valor2;
console.log("La resta de " + valor1 + " y " + valor2 + " es igual a " + resultadoResta);

let edadUsuario = prompt("¿Cuál es tu edad?");
if (edadUsuario >= 18) {
    console.log("eres mayor de edad");
} else {
    console.log("eres menor de edad");
}    

let positivoONegativo = prompt("Indica un número positivo o negativo");
if (positivoONegativo > 0) {
    alert("El número es positivo");
} else if (positivoONegativo < 0) {
    alert("El número es negativo");
} else {
    alert("El número es cero");
}

contadorNumeros = 1;
while (contadorNumeros <= 10) {
    console.log(`Contador: ${contadorNumeros}`);
    contadorNumeros++;
}   

let nota = prompt("¿Cuál es tu nota?");
if (nota >= 7) {
    console.log("Aprobado");
} else {
    console.log("Reprobado");
}

let aleatorioPuro = Math.random();
console.log("Número aleatorio puro: " + aleatorioPuro);


let aleatorio1a10 = Math.floor(Math.random() * 10) + 1;
console.log("Número aleatorio entre 1 y 10: " + aleatorio1a10);

let aleatorio1a100 = Math.floor(Math.random() * 100) + 1;
console.log("Número aleatorio entre 1 y 100: " + aleatorio1a100);

*/


// Juego de adivinanza de números   

let numeroUsuario = 0;
let intentos = 1;
let palabraVeces = "vez";
let maximosIntentos = 3;


let maximoRango = prompt("¿Cuántos números quieres adivinar?");
cotaRango = maximoRango*10;
aleatorioPrimero = ((Math.random()*cotaRango)/10);
let numeroSecreto = Math.floor(aleatorioPrimero)+1;
console.log(maximoRango);
console.log(numeroSecreto);


while(numeroUsuario != numeroSecreto)
{
    numeroUsuario = parseInt(prompt (`me indicas un número entre 1 y ${maximoRango} por favor`));
    console.log(numeroUsuario);
    
    // Este código realiza
    // la comparación
        if(numeroUsuario == numeroSecreto){
//        alert(`acertaste, el número es ${numeroSecreto}. Lo hiciste en ${intentos} ${palabraVeces}`);
        alert(`acertaste, el número es ${numeroSecreto}. Lo hiciste en ${intentos} ${intentos == 1 ? "vez" : "veces"}`);
    } else{
        if(numeroUsuario > numeroSecreto){
            alert("el número es menor al que has indicado");
        }
        else{
            alert("el número es mayor al que has indicado");
        }
// incrementamos el número de intentos
        intentos += 1;
        palabraVeces = "veces";
        if (intentos > maximosIntentos){
            alert(`llegaste al número máximo de ${maximosIntentos} intentos`);
            break;
        }
        alert(`intentos: ${intentos}`);
    }
}



