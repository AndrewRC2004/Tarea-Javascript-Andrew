/* Escribir una función llamada
`multiplicarArreglo` que reciba un arreglo de
números y retorne la multiplicación de todos
los elementos. */

//Escribe tu respuesta aca:

function multiplicarArreglo(arreglo) {
    let total = 1; //Empezamos en 1 porque si multiplicas por 0, todo muere.
    for (let i = 0; i < arreglo.length; i++) {
        total = total * arreglo[i];
    }
    return total;
}

//Codigo de prueba
console.log("--- Ejercicio 12---");
console.log(multiplicarArreglo([4, 1, 2, 3])); //24
console.log(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8])); // 40320
console.log(multiplicarArreglo([])) // 1
