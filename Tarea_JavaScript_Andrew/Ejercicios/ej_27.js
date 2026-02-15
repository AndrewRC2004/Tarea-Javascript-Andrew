/* 27 Escribir una función llamada `numerosAPalabras` que
reciba un arreglo de números (cada número en el rango
de 0 a 0) y retorne un nuevo arreglo convirtiendo cada
número a su versión en palabras. */

//Escribe tu funcion aca

function numerosAPalabras(arreglo) {
    let resultado = [];
    //Hacemos una lista de referencia para traducir rapido

    let palabras = ["cero", "uno", "dos", "tres", "cuatro", "cinco",
        "seis", "siete", "ocho", "nueve"];

    for (let i = 0; i < arreglo.length; i++) {
            let numero = arreglo[i];
            //Si el numero es 0, palabras[0].

        if (numero >= 0 && numero <= 9) {
            resultado.push(palabras[numero]);
        } else {
            resultado.push("desconocido"); //Por si las moscas
        }
    }
    return resultado;
}

//Codigo de prueba

console.log("--- Ejercicio 27 ---");
console.log(numerosAPalabras([0, 1, 2, 3, 4])); // ["cero", "uno", "dos", "tres", "cuatro"]
console.log(numerosAPalabras([5, 6, 7, 8, 9])); // ["cinco", "seis", "siete", "ocho", "nueve"]