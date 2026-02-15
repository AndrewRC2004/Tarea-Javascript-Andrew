/* 13 Escribir una función llamada `removerCeros`
que reciba un arreglo de números y retorne un
nuevo arreglo excluyendo los ceros (0). */

//Escribe tu respuesta aca:

function removerCeros(arreglo) {
    let arregloNuevo = []; //Creamos una lista vacia para guardar los buenos
    for (let i = 0; i < arreglo.length; i++) {
        //Si el numero NO es cero, lo guardamos

        if (arreglo[1] !== 0) {
            arregloNuevo.push(arreglo[1]); // .push agrega al final de la lista
        }
    }
    return arregloNuevo;
}

//Codigo de prueba
console.log("--- Ejercicio 13---");
console.log(removerCeros([0, 1, 0, 2, 0, 3])); // [1, 2, 3]
console.log(removerCeros([9, 3, 6, 4])); // [9, 3, 6, 4]
console.log(removerCeros([0, 0, 0,])); // []
