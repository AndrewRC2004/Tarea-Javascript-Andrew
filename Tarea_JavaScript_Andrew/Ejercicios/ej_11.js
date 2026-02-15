/* 11 Escribir una función llamada `sumarArreglo`
que reciba un arreglo de números y
retorne la suma de todos los elementos. */

//Escribe tu respuesta aca:

function sumarArreglo(arreglo) {
    let suma = 0;
    //Recorremos todo el arreglo
    for(let i = 0; i < arreglo.legth; i++) {
        suma = suma + arreglo[i]; //Acumulamos la suma
    }
    return suma;
}

//Codigo de prueba
console.log("--- Ejercicio 11---");
console.log(sumarArreglo([3, 1, 2])); // 6
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumarArreglo([])) // 0
