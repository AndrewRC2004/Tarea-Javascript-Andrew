/* 23 Escribir una función llamada `duplicar` que reciba un
arreglo de números y retorne un nuevo arreglo donde cada
número esté multiplicado por dos (2).  */

//Escribe tu funcion aqui

function duplicar(arreglo) {
    let duplicados = [];
    for (let i = 0; i < arreglo.length; i++) {
        //Multiplicamos por 2 y guardamos
        duplicados.push(arreglo[i] * 2);
    }
    return duplicados;
}

//Codigo de prueba

console.log("--- Ejercicio 23 ---");
console.log(duplicar([1, 2, 3])); // [2, 4, 6]
console.log(duplicar([])); // []