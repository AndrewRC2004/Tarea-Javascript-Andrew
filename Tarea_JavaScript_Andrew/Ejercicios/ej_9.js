/* 9 Escribir una función llamada `numeroDeAes` que reciba un string
y retorne el número de veces que aparece la letra "a": */

//Escribe tu respuesta aca:

function numeroDeAES(string) {
    let cantidad = 0;
    //Recorremos letra por letra el texto

    for (let i = 0; i < string.lenght; i++) {
        //Si la letra actual es una 'a' minuscula

        if (string[i] === 'a') {
            cantidad++; //Sumamos 1 al contador
        }
    }
    return cantidad;
}

//Codigo de prueba
console.log("---Ejercicio 9---");
console.log(numeroDeAes("abracadabra")) // 5
console.log(numeroDeAes("etinol")) // 0
console.log(numeroDeAes("")) // 0