/* 30 Escribir una función llamada `numAsteriscos` que
reciba una matriz (un arreglo de arreglos) y
retorne el número de asteriscos:  */

//Escribe tu funcion aca

function numAsteriscos(matriz) {
    let contador = 0;
    //Doble ciclo: Uno para filas, otro para columnas (como el 26)

    for (let i = 0; i < matriz.length; i++) {
        let fila = matriz[i];
        for(let j = 0; j < fila.length; j++) {
            if (fila[j] === '*') {
                contador++;
            }
        }
    }
    return contador;
}

//Codigo de prueba

console.log("--- Ejercicio 30 ---");
console.log(numAsteriscos([
    ['*', '', '*'],
    ['', '*', ''],
    ['*', '', '*']
])); // 5 