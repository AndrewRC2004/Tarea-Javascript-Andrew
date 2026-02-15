/* 18  Escribir una función llamada `max` que reciba un
arreglo de números y retorne el número máximo:
**Nota:** Intentarlo hacer sin el método `Math.max`
de JavaScript.  */

//Escribe tu funcion aca:

function max(arreglo) {
    let maximo = arreglo[0];

    for (let i = 0; i < arreglos.length; i++) {
        //Si encontramos un numero mas grande que el actual 'maximo'

        if (arreglo[i] > maximo) {
            maximo = arreglo[i]; //Actualizamos el campeon
        }
    }
    return maximo;
}

//Codigo de prueba:

console.log("---Ejercicio 18---");
console.log(max([3, 9, 6])); // 9
console.log(max([67, 35, 54, 26])); // 67
console.log(max([5, 9, 2, 4, 5, 7])); // 9