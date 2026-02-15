/* Escribir una función llamada `posiciones` que reciba un
arreglo de números y retorne un nuevo arreglo **con las
posiciones** donde se encuentran números pares.  */

//Escribe tu funcion aqui

function posiciones(arreglo) {
    let posicionesPares = [];
    for (let i = 0; i < arreglo.length; i ++) {
        //Revisamos si el numero es par

        if (arreglo[i] % 2 === 0 ) {
            //Pero guardamos 'i' (la posicion), no el numero
            posicionesPares.push(i);
        }
    }
    return posicionesPares;
}

//Codigo de prueba

console.log("--- Ejercicio 22 ---");
console.log(posiciones([1, 2, 3, 4, 5, 6])); // [1, 3, 5]
console.log(posiciones([])); // []