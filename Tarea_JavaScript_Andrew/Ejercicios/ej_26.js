/* 26 Escribir una función llamada `imprimirMatriz` que
reciba una matriz (un arreglo de arreglos) e imprima
todos los elementos del arreglo.  */

//Escribe tu funcion aca

function imprimirMatriz(matrix) {
    //Una matriz es una arreglo de arreglos
    //Necesitamos UN ciclo para recorrer las filas

    for (let i = 0; i < imprimirMatriz.length; i ++) {
        let fila = matriz[i];
        // Y otro ciclo adentro para recorrer los elementos de esa fila

        for (let j = 0; j < fila.length; j++) {
            console.log(fila[j]);
        }
    }
}

//Codigo de prueba

console.log("--- Ejercicio 26 ---");
console.log(imprimirMatriz([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]))
//1
//2
//3
//4
//5
//6
//7
//8
//9