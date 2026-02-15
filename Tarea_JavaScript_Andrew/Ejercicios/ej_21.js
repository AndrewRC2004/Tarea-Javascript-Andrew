/* 21 Escribir una función llamada `pares` que reciba un
arreglo de números y retorne un nuevo arreglo con los
números pares únicamente.  */

//Escribe tu funcion aqui

function pares(arreglo) {
    let nuevosPares = []; //Lista vacia para guardar los ganadores

    for (let i = 0; i < arreglo.length; i++) {
        //El operador % 2 === 0 nos dice si es PAR

        if (arreglo[i] % 2 === 0) {
            nuevosPares.push(arreglo[i]); //Lo guardamos
        }
    }
    return nuevosPares;
}

//Codigo de prueba

console.log("--- Ejercicio 21 ---");
console.log(pares([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
console.log(pares([])); // []