/* 14 Escribir una función llamada `sumarArreglo`
que reciba tres argumentos: un arreglo de números,
la posición inicial y la posición final.
La función debe retornar la suma de todos los
números dentro del rango (la posición inicial y
la posición final, incluyéndolas).
**Nota:** puedes asumir que la posición inicial va
a ser menor o igual a la posición final, y que
están dentro de los límites del arreglo. */

//Escribe tu respuesta aca:

function sumarArreglo(arreglo, posInicial, posFinal) {
    let suma = 0;
    //OJO: El ciclo empieza en posInicial y termina en posFinal (Incluso)
    //No empieza en 0 ni termina al final del arreglo

    for (let i = posInicial; i <= posFinal; i++) {
        suma = suma + arreglo[i];
    }
    return suma;
}

//Codigo de prueba
console.log("--- Ejercicio 14---");
console.log(sumarArreglo([1, 2, 3], 1, 2)); // 5
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3, 6)); // 22
console.log(sumarArreglo([7, 8, 9], 0, 0)) // 0

